from odoo import models, fields, api


class ESGPolicyAcknowledgement(models.Model):
    _name = 'esg.policy.acknowledgement'
    _description = 'Policy Acknowledgement'
    _rec_name = 'employee_id'
    _order = 'acknowledged_date DESC'

    policy_id = fields.Many2one(
        'esg.policy', string='Policy', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    acknowledged_date = fields.Datetime(default=fields.Datetime.now)
    expires_date = fields.Date()

    _sql_constraints = [
        ('unique_acknowledgement', 'UNIQUE(policy_id, employee_id)',
         'This employee has already acknowledged this policy.'),
    ]
