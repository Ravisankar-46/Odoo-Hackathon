from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGCSRActivity(models.Model):
    _name = 'esg.csr.activity'
    _description = 'CSR Activity'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'scheduled_date DESC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Html()
    activity_type = fields.Selection([
        ('tree_plantation', 'Tree Plantation'),
        ('blood_donation', 'Blood Donation'),
        ('beach_cleanup', 'Beach Cleanup'),
        ('education', 'Education Drive'),
        ('health', 'Health Camp'),
        ('other', 'Other'),
    ], required=True)
    location = fields.Char()
    scheduled_date = fields.Datetime(required=True)
    max_participants = fields.Integer(string='Max Participants')
    points_reward = fields.Integer(default=50, help='Points awarded to each employee upon completion.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ], default='draft', required=True)
    organizer_id = fields.Many2one('hr.employee', string='Organizer')
    participation_ids = fields.One2many(
        'esg.csr.participation', 'activity_id', string='Participations')
    participation_count = fields.Integer(
        compute='_compute_participation_count', string='Participants')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    @api.depends('participation_ids')
    def _compute_participation_count(self):
        for rec in self:
            rec.participation_count = len(rec.participation_ids)

    def action_confirm(self):
        for rec in self:
            if rec.state != 'draft':
                raise ValidationError('Only draft activities can be confirmed.')
            rec.state = 'confirmed'

    def action_complete(self):
        for rec in self:
            if rec.state != 'confirmed':
                raise ValidationError('Only confirmed activities can be completed.')
            rec.state = 'completed'
            for p in rec.participation_ids:
                if not p.attended:
                    continue
                p._award_points()
                p._check_badge_assignment()

    def action_cancel(self):
        for rec in self:
            if rec.state == 'completed':
                raise ValidationError('Cannot cancel a completed activity.')
            rec.state = 'cancelled'
