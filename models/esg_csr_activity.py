from odoo import models, fields


class ESGCSRActivity(models.Model):
    _name = 'esg.csr.activity'
    _description = 'CSR Activity'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'scheduled_date DESC'

    active = fields.Boolean(default=True, help='If unchecked, the CSR activity is hidden from lists and registration forms.')
    name = fields.Char(required=True, translate=True, help='Title of the CSR event or activity.')
    description = fields.Html(help='Detailed description including agenda, requirements, and instructions for participants.')
    activity_type = fields.Selection([
        ('tree_plantation', 'Tree Plantation'),
        ('blood_donation', 'Blood Donation'),
        ('beach_cleanup', 'Beach Cleanup'),
        ('education', 'Education Drive'),
        ('health', 'Health Camp'),
        ('other', 'Other'),
    ], required=True, help='Category of corporate social responsibility activity.')
    location = fields.Char(help='Physical venue or virtual meeting link for the activity.')
    scheduled_date = fields.Datetime(required=True, help='Date and time when the activity is scheduled to take place.')
    max_participants = fields.Integer(string='Max Participants', help='Maximum number of employees that can register. Leave empty for unlimited.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ], default='draft', required=True, help='Current status of the CSR activity.')
    organizer_id = fields.Many2one('hr.employee', string='Organizer', help='Employee responsible for organising and coordinating this activity.')
    participation_ids = fields.One2many(
        'esg.csr.participation', 'activity_id', string='Participations',
        help='Employees registered for or attending this CSR activity.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this CSR activity belongs to in a multi-company setup.')
