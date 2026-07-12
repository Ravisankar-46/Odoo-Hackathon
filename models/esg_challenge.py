from odoo import models, fields


class ESGChallenge(models.Model):
    _name = 'esg.challenge'
    _description = 'ESG Challenge'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'start_date DESC'

    active = fields.Boolean(default=True, help='If unchecked, the challenge is hidden and employees cannot join.')
    name = fields.Char(required=True, translate=True, help='Name of the sustainability challenge.')
    description = fields.Html(help='Rules, instructions, and detailed description of the challenge.')
    challenge_type = fields.Selection([
        ('save_electricity', 'Save Electricity'),
        ('car_pool', 'Car Pool'),
        ('plastic_free', 'Plastic Free'),
        ('water_conservation', 'Water Conservation'),
        ('waste_segregation', 'Waste Segregation'),
        ('other', 'Other'),
    ], required=True, help='Category of behavioural change the challenge promotes.')
    start_date = fields.Date(required=True, help='Date the challenge becomes active and employees can begin participating.')
    end_date = fields.Date(required=True, help='Date the challenge ends. Must be after the start date.')
    scoring_method = fields.Selection([
        ('manual', 'Manual'),
        ('automated', 'Automated'),
    ], default='manual', required=True, help='How participation progress is recorded — manually by admin or automatically via data integration.')
    goal_value = fields.Float(string='Goal Value', help='Target metric that defines successful completion of the challenge.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('active', 'Active'),
        ('completed', 'Completed'),
    ], default='draft', required=True, help='Current lifecycle status of the challenge.')
    participation_ids = fields.One2many(
        'esg.challenge.participation', 'challenge_id', string='Participations',
        help='Employees who have joined this challenge.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this challenge belongs to in a multi-company setup.')
