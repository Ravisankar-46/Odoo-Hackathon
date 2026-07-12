from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGGoal(models.Model):
    _name = 'esg.goal'
    _description = 'ESG Goal'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'deadline ASC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Html()
    goal_type = fields.Selection([
        ('environmental', 'Environmental'),
        ('social', 'Social'),
        ('governance', 'Governance'),
    ], required=True, string='Goal Type')
    target_value = fields.Float(required=True)
    current_value = fields.Float(default=0.0)
    unit = fields.Char()
    deadline = fields.Date()
    state = fields.Selection([
        ('draft', 'Draft'),
        ('in_progress', 'In Progress'),
        ('achieved', 'Achieved'),
        ('missed', 'Missed'),
    ], default='draft', required=True)
    assigned_to = fields.Many2one('hr.employee', string='Assigned To')
    department_id = fields.Many2one('hr.department', string='Department')
    parent_id = fields.Many2one('esg.goal', string='Parent Goal')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    def action_start(self):
        for rec in self:
            if rec.state != 'draft':
                raise ValidationError('Only draft goals can be started.')
            rec.state = 'in_progress'

    def action_achieved(self):
        for rec in self:
            if rec.state not in ('in_progress',):
                raise ValidationError('Only in-progress goals can be marked achieved.')
            rec.state = 'achieved'

    def action_missed(self):
        for rec in self:
            if rec.state != 'in_progress':
                raise ValidationError('Only in-progress goals can be marked missed.')
            rec.state = 'missed'
