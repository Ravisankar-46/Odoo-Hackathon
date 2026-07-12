from odoo import models, fields, api


class ESGNotification(models.Model):
    _name = 'esg.notification'
    _description = 'ESG Notification'
    _rec_name = 'subject'
    _order = 'scheduled_date DESC'

    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    notification_type = fields.Selection([
        ('email', 'Email'),
        ('in_app', 'In-App'),
        ('sms', 'SMS'),
        ('push', 'Push Notification'),
    ], required=True, default='in_app')
    subject = fields.Char(required=True)
    body = fields.Html()
    state = fields.Selection([
        ('pending', 'Pending'),
        ('sent', 'Sent'),
        ('failed', 'Failed'),
    ], default='pending', required=True)
    scheduled_date = fields.Datetime(default=fields.Datetime.now)
    sent_date = fields.Datetime()
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)

    @api.model
    def create_notification(self, employee, subject, body=None, notif_type='in_app'):
        return self.create({
            'employee_id': employee.id if hasattr(employee, 'id') else employee,
            'subject': subject,
            'body': body or subject,
            'notification_type': notif_type,
        })
