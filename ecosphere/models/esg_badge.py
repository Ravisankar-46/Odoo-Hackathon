from odoo import models, fields, api


class ESGBadge(models.Model):
    _name = 'esg.badge'
    _description = 'ESG Badge'
    _rec_name = 'name'
    _order = 'name ASC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Text()
    image = fields.Binary(string='Image')
    badge_type = fields.Selection([
        ('green_warrior', 'Green Warrior'),
        ('esg_champion', 'ESG Champion'),
        ('csr_hero', 'CSR Hero'),
        ('carbon_saver', 'Carbon Saver'),
        ('policy_compliant', 'Policy Compliant'),
        ('other', 'Other'),
    ], required=True)
    criteria = fields.Text(string='Award Criteria')
    level = fields.Selection([
        ('bronze', 'Bronze'),
        ('silver', 'Silver'),
        ('gold', 'Gold'),
        ('platinum', 'Platinum'),
    ], default='bronze')
    auto_award = fields.Boolean(default=False)
    challenge_id = fields.Many2one(
        'esg.challenge', string='Linked Challenge')
    assignment_ids = fields.One2many(
        'esg.badge.assignment', 'badge_id', string='Assignments')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    @api.model
    def check_and_assign(self, employee, source_type, source_ref=None):
        """Check all auto-award badges and assign eligible ones."""
        assigned = self.env['esg.badge.assignment']
        badges = self.search([('auto_award', '=', True), ('active', '=', True)])
        for badge in badges:
            if badge._is_eligible(employee, source_type):
                existing = self.env['esg.badge.assignment'].search_count([
                    ('employee_id', '=', employee.id if hasattr(employee, 'id') else employee),
                    ('badge_id', '=', badge.id),
                ])
                if existing:
                    continue
                assignment = self.env['esg.badge.assignment'].create({
                    'employee_id': employee.id if hasattr(employee, 'id') else employee,
                    'badge_id': badge.id,
                    'awarded_by': self.env.user.id,
                    'reason': 'Auto-awarded for %s activity.' % source_type,
                    'source_reference': source_ref,
                })
                assigned += assignment
                self.env['esg.notification'].create_notification(
                    employee, 'Badge Earned',
                    'Congratulations! You earned the "%s" badge!' % badge.name)
        return assigned

    def _is_eligible(self, employee, source_type):
        self.ensure_one()
        if not self.auto_award:
            return False
        if self.challenge_id and source_type != 'challenge':
            return False
        if self.badge_type == 'csr_hero' and source_type != 'csr':
            return False
        if self.badge_type == 'carbon_saver' and source_type != 'carbon':
            return False
        if self.badge_type == 'policy_compliant' and source_type != 'policy':
            return False
        return True
