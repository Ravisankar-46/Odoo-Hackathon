from odoo import models, fields, api


class ESGComplianceIssue(models.Model):
    _name = 'esg.compliance.issue'
    _description = 'Compliance Issue'
    _rec_name = 'name'
    _order = 'create_date DESC'

    name = fields.Char(required=True)
    issue_type = fields.Char()
    severity = fields.Selection([
        ('low', 'Low'),
        ('medium', 'Medium'),
        ('high', 'High'),
        ('critical', 'Critical'),
    ], required=True, default='medium')
    description = fields.Text()
    audit_id = fields.Many2one(
        'esg.audit', string='Audit', ondelete='cascade')
    assigned_to = fields.Many2one('hr.employee', string='Assigned To')
    target_date = fields.Date()
    resolved_date = fields.Date()
    state = fields.Selection([
        ('open', 'Open'),
        ('in_progress', 'In Progress'),
        ('resolved', 'Resolved'),
        ('closed', 'Closed'),
    ], default='open', required=True)
