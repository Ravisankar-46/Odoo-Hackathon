from odoo import models, fields, api


class ESGReward(models.Model):
    _name = 'esg.reward'
    _description = 'ESG Reward'
    _rec_name = 'name'
    _order = 'name ASC'

    active = fields.Boolean(default=True)
    name = fields.Char(required=True, translate=True)
    description = fields.Text()
    image = fields.Binary(string='Image')
    points_required = fields.Integer(required=True, default=100)
    stock_qty = fields.Integer(string='Stock Quantity', default=0, help='Set to -1 for unlimited stock.')
    reward_type = fields.Selection([
        ('gift_voucher', 'Gift Voucher'),
        ('extra_leave', 'Extra Leave'),
        ('certificate', 'Certificate'),
        ('merchandise', 'Merchandise'),
        ('other', 'Other'),
    ], required=True)
    redemption_ids = fields.One2many(
        'esg.reward.redemption', 'reward_id', string='Redemptions')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)
