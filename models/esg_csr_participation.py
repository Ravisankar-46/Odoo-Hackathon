from odoo import models, fields, api


class ESGCSRParticipation(models.Model):
    _name = 'esg.csr.participation'
    _description = 'CSR Participation'
    _rec_name = 'employee_id'
    _order = 'create_date DESC'

    activity_id = fields.Many2one(
        'esg.csr.activity', string='CSR Activity', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    hours_contributed = fields.Float(string='Hours Contributed')
    feedback = fields.Text()
    attended = fields.Boolean(default=True)

    _sql_constraints = [
        ('unique_participation', 'UNIQUE(activity_id, employee_id)',
         'This employee is already registered for this activity.'),
    ]
