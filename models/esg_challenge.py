from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGChallenge(models.Model):
    _name = 'esg.challenge'
    _description = 'ESG Challenge'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'start_date DESC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Html()
    challenge_type = fields.Selection([
        ('save_electricity', 'Save Electricity'),
        ('car_pool', 'Car Pool'),
        ('plastic_free', 'Plastic Free'),
        ('water_conservation', 'Water Conservation'),
        ('waste_segregation', 'Waste Segregation'),
        ('other', 'Other'),
    ], required=True)
    start_date = fields.Date(required=True)
    end_date = fields.Date(required=True)
    scoring_method = fields.Selection([
        ('manual', 'Manual'),
        ('automated', 'Automated'),
    ], default='manual', required=True)
    goal_value = fields.Float(string='Goal Value')
    points_reward = fields.Integer(default=100, help='Points awarded to each employee upon completion.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('active', 'Active'),
        ('completed', 'Completed'),
    ], default='draft', required=True)
    participation_ids = fields.One2many(
        'esg.challenge.participation', 'challenge_id', string='Participations')
    participation_count = fields.Integer(
        compute='_compute_participation_count', string='Participants')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    _sql_constraints = [
        ('check_dates', 'CHECK(end_date > start_date)',
         'End date must be after start date.'),
    ]

    @api.depends('participation_ids')
    def _compute_participation_count(self):
        for rec in self:
            rec.participation_count = len(rec.participation_ids)

    def action_activate(self):
        for rec in self:
            if rec.state != 'draft':
                raise ValidationError('Only draft challenges can be activated.')
            rec.state = 'active'

    def action_complete(self):
        for rec in self:
            if rec.state != 'active':
                raise ValidationError('Only active challenges can be completed.')
            rec.state = 'completed'
            for participation in rec.participation_ids:
                if not participation.completed:
                    participation.action_complete()
