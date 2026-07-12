from odoo import models, fields, api
from datetime import date


class ESGDepartmentScore(models.Model):
    _name = 'esg.department.score'
    _description = 'Department ESG Score'
    _rec_name = 'department_id'
    _order = 'score_date DESC'

    department_id = fields.Many2one(
        'hr.department', string='Department', required=True)
    score_date = fields.Date(required=True, default=fields.Date.today)
    period = fields.Selection([
        ('monthly', 'Monthly'),
        ('quarterly', 'Quarterly'),
        ('yearly', 'Yearly'),
    ], default='monthly', required=True)
    environmental_score = fields.Float(digits=(16, 2))
    social_score = fields.Float(digits=(16, 2))
    governance_score = fields.Float(digits=(16, 2))
    overall_score = fields.Float(
        digits=(16, 2), compute='_compute_overall_score', store=True)
    computed = fields.Boolean(default=True)

    _sql_constraints = [
        ('unique_score', 'UNIQUE(department_id, score_date, period)',
         'A score for this department on this date and period already exists.'),
    ]

    @api.depends('environmental_score', 'social_score', 'governance_score')
    def _compute_overall_score(self):
        for record in self:
            scores = [
                record.environmental_score or 0.0,
                record.social_score or 0.0,
                record.governance_score or 0.0,
            ]
            record.overall_score = sum(scores) / len(scores)

    @api.model
    def compute_department_score(self, department_id, period='monthly', score_date=None):
        score_date = score_date or date.today()
        dept = self.env['hr.department'].browse(department_id)
        env_score = self._compute_environmental(dept, score_date, period)
        social_score = self._compute_social(dept, score_date, period)
        gov_score = self._compute_governance(dept, score_date, period)
        existing = self.search([
            ('department_id', '=', department_id),
            ('score_date', '=', score_date),
            ('period', '=', period),
        ], limit=1)
        vals = {
            'environmental_score': env_score,
            'social_score': social_score,
            'governance_score': gov_score,
            'computed': True,
        }
        if existing:
            existing.write(vals)
            return existing
        vals.update({
            'department_id': department_id,
            'score_date': score_date,
            'period': period,
        })
        return self.create(vals)

    def _compute_environmental(self, department, score_date, period):
        domain = [('department_id', '=', department.id)]
        records = self.env['esg.carbon.record'].search(domain)
        if not records:
            return 0.0
        total_footprint = sum(records.mapped('carbon_footprint'))
        raw = max(0.0, 100.0 - (total_footprint / max(len(records), 1)))
        return round(raw, 2)

    def _compute_social(self, department, score_date, period):
        domain = [('department_id', '=', department.id), ('attended', '=', True)]
        records = self.env['esg.csr.participation'].search(domain)
        if not records:
            return 0.0
        participation_rate = len(records) / max(len(self.env['hr.employee'].search([('department_id', '=', department.id)])), 1)
        return round(min(participation_rate * 100, 100.0), 2)

    def _compute_governance(self, department, score_date, period):
        employees = self.env['hr.employee'].search([('department_id', '=', department.id)])
        if not employees:
            return 0.0
        policies = self.env['esg.policy'].search([('mandatory', '=', True)])
        if not policies:
            return 100.0
        total_required = len(employees) * len(policies)
        if total_required == 0:
            return 100.0
        total_acknowledged = self.env['esg.policy.acknowledgement'].search_count([
            ('employee_id', 'in', employees.ids),
            ('policy_id', 'in', policies.ids),
        ])
        return round((total_acknowledged / total_required) * 100, 2)
