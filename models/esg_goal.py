from odoo import models, fields


class ESGGoal(models.Model):
    _name = 'esg.goal'
    _description = 'ESG Goal'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'deadline ASC'

    active = fields.Boolean(default=True, help='If unchecked, the goal is hidden from lists and dashboards.')
    name = fields.Char(required=True, translate=True, help='Short descriptive name of the sustainability goal.')
    description = fields.Html(help='Detailed description of the goal, including scope, methodology, and expected outcomes.')
    goal_type = fields.Selection([
        ('environmental', 'Environmental'),
        ('social', 'Social'),
        ('governance', 'Governance'),
    ], required=True, string='Goal Type', help='ESG pillar this goal belongs to.')
    target_value = fields.Float(required=True, help='Numeric target to be achieved (e.g. 1000 tons CO2 reduction).')
    current_value = fields.Float(default=0.0, help='Current progress made towards the target value.')
    unit = fields.Char(help='Unit of measurement for the target (e.g. tons, hours, percentage).')
    deadline = fields.Date(help='Date by which the goal must be achieved.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('in_progress', 'In Progress'),
        ('achieved', 'Achieved'),
        ('missed', 'Missed'),
    ], default='draft', required=True, help='Current lifecycle status of the goal.')
    assigned_to = fields.Many2one('hr.employee', string='Assigned To', help='Employee responsible for achieving this goal.')
    department_id = fields.Many2one('hr.department', string='Department', help='Department that owns this goal.')
    parent_id = fields.Many2one('esg.goal', string='Parent Goal', help='Higher-level goal this goal contributes to. Enables hierarchical goal breakdown.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this goal belongs to in a multi-company setup.')
