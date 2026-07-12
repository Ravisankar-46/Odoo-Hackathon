from odoo import models, fields, api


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
