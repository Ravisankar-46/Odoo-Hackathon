from odoo import models, fields, api


class ESGChallengeParticipation(models.Model):
    _name = 'esg.challenge.participation'
    _description = 'Challenge Participation'
    _rec_name = 'employee_id'
    _order = 'join_date DESC'

    challenge_id = fields.Many2one(
        'esg.challenge', string='Challenge', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    progress_value = fields.Float(string='Progress Value', default=0.0)
    completed = fields.Boolean(default=False)
    join_date = fields.Date(default=fields.Date.today)
    completion_date = fields.Date()

    _sql_constraints = [
        ('unique_participation', 'UNIQUE(challenge_id, employee_id)',
         'This employee is already participating in this challenge.'),
    ]
