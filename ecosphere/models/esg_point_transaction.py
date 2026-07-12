from odoo import models, fields, api


class ESGPointTransaction(models.Model):
    _name = 'esg.point.transaction'
    _description = 'Point Transaction'
    _rec_name = 'employee_id'
    _order = 'transaction_date DESC'

    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    source_type = fields.Selection([
        ('challenge', 'Challenge'),
        ('csr', 'CSR'),
        ('manual', 'Manual'),
        ('reward_redemption', 'Reward Redemption'),
    ], required=True)
    reference_id = fields.Reference(
        selection=[
            ('esg.challenge.participation', 'Challenge Participation'),
            ('esg.csr.participation', 'CSR Participation'),
            ('esg.reward.redemption', 'Reward Redemption'),
        ],
        string='Source Reference')
    points = fields.Integer(required=True, help='Positive for earning, negative for redemption')
    transaction_date = fields.Datetime(default=fields.Datetime.now)
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)
    remarks = fields.Text()

    @api.model
    def create_transaction(self, employee, source_type, points, reference=None, remarks=None):
        return self.create({
            'employee_id': employee.id if hasattr(employee, 'id') else employee,
            'source_type': source_type,
            'reference_id': reference,
            'points': points,
            'remarks': remarks or '',
        })
