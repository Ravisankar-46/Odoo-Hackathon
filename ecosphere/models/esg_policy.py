from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGPolicy(models.Model):
    _name = 'esg.policy'
    _description = 'ESG Policy'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'effective_date DESC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Html()
    policy_type = fields.Selection([
        ('esg', 'ESG Policy'),
        ('safety', 'Safety Policy'),
        ('waste', 'Waste Policy'),
        ('ethics', 'Ethics Policy'),
        ('hr', 'HR Policy'),
        ('other', 'Other'),
    ], required=True)
    document = fields.Binary(string='Document')
    document_filename = fields.Char()
    version = fields.Char(default='1.0')
    effective_date = fields.Date(required=True, default=fields.Date.today)
    mandatory = fields.Boolean(default=False)
    state = fields.Selection([
        ('draft', 'Draft'),
        ('active', 'Active'),
        ('archived', 'Archived'),
    ], default='draft', required=True)
    department_id = fields.Many2one('hr.department', string='Department')
    acknowledgement_ids = fields.One2many(
        'esg.policy.acknowledgement', 'policy_id', string='Acknowledgements')
    acknowledgement_count = fields.Integer(
        compute='_compute_acknowledgement_count', string='Acknowledgements')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    @api.depends('acknowledgement_ids')
    def _compute_acknowledgement_count(self):
        for rec in self:
            rec.acknowledgement_count = len(rec.acknowledgement_ids)

    def action_publish(self):
        for rec in self:
            if rec.state != 'draft':
                raise ValidationError('Only draft policies can be published.')
            rec.state = 'active'

    def action_archive(self):
        for rec in self:
            rec.state = 'archived'
