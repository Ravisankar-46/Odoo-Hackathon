from odoo import models, fields, api


class ESGBadgeAssignment(models.Model):
    _name = 'esg.badge.assignment'
    _description = 'Badge Assignment'
    _rec_name = 'employee_id'
    _order = 'awarded_date DESC'

    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    badge_id = fields.Many2one(
        'esg.badge', string='Badge', required=True, ondelete='cascade')
    awarded_date = fields.Datetime(default=fields.Datetime.now)
    awarded_by = fields.Many2one(
        'res.users', string='Awarded By',
        default=lambda self: self.env.user)
    reason = fields.Text()
    source_reference = fields.Reference(
        selection=[
            ('esg.challenge', 'Challenge'),
            ('esg.challenge.participation', 'Challenge Participation'),
            ('esg.csr.activity', 'CSR Activity'),
            ('esg.csr.participation', 'CSR Participation'),
        ],
        string='Source Reference')

    _sql_constraints = [
        ('unique_assignment', 'UNIQUE(employee_id, badge_id, awarded_date)',
         'This badge assignment already exists.'),
    ]
