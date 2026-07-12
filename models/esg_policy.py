from odoo import models, fields


class ESGPolicy(models.Model):
    _name = 'esg.policy'
    _description = 'ESG Policy'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'effective_date DESC'

    active = fields.Boolean(default=True, help='If unchecked, the policy is archived and hidden from acknowledgement requests.')
    name = fields.Char(required=True, translate=True, help='Title of the policy document.')
    description = fields.Html(help='Full text or summary of the policy.')
    policy_type = fields.Selection([
        ('esg', 'ESG Policy'),
        ('safety', 'Safety Policy'),
        ('waste', 'Waste Policy'),
        ('ethics', 'Ethics Policy'),
        ('hr', 'HR Policy'),
        ('other', 'Other'),
    ], required=True, help='Category of governance or compliance policy.')
    document = fields.Binary(string='Document', help='Upload the official policy document file (PDF, DOCX, etc.).')
    document_filename = fields.Char(help='Original filename of the uploaded policy document.')
    version = fields.Char(default='1.0', help='Version number to track policy revisions over time.')
    effective_date = fields.Date(required=True, default=fields.Date.today, help='Date from which the policy is considered effective and enforceable.')
    mandatory = fields.Boolean(default=False, help='If checked, employees must acknowledge this policy. Non-mandatory policies are for reference only.')
    state = fields.Selection([
        ('draft', 'Draft'),
        ('active', 'Active'),
        ('archived', 'Archived'),
    ], default='draft', required=True, help='Lifecycle status of the policy.')
    department_id = fields.Many2one('hr.department', string='Department', help='Department this policy applies to. Leave empty for company-wide policy.')
    acknowledgement_ids = fields.One2many(
        'esg.policy.acknowledgement', 'policy_id', string='Acknowledgements',
        help='Records of employees who have acknowledged this policy.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this policy belongs to in a multi-company setup.')
