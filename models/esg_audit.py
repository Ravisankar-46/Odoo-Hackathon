from odoo import models, fields, api


class ESGAudit(models.Model):
    _name = 'esg.audit'
    _description = 'ESG Audit'
    _inherit = ['mail.thread', 'mail.activity.mixin']
    _rec_name = 'name'
    _order = 'audit_date DESC'

    name = fields.Char(required=True)
    audit_type = fields.Selection([
        ('internal', 'Internal'),
        ('external', 'External'),
        ('regulatory', 'Regulatory'),
    ], required=True)
    auditor_id = fields.Many2one('hr.employee', string='Lead Auditor')
    audit_date = fields.Date(required=True, default=fields.Date.today)
    scope = fields.Text()
    overall_score = fields.Float(digits=(16, 2))
    state = fields.Selection([
        ('planned', 'Planned'),
        ('in_progress', 'In Progress'),
        ('completed', 'Completed'),
    ], default='planned', required=True)
    issue_ids = fields.One2many(
        'esg.compliance.issue', 'audit_id', string='Issues')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)
