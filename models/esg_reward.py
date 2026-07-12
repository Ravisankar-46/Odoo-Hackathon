from odoo import models, fields


class ESGReward(models.Model):
    _name = 'esg.reward'
    _description = 'ESG Reward'
    _rec_name = 'name'
    _order = 'name ASC'

    active = fields.Boolean(default=True, help='If unchecked, the reward is hidden from the redemption catalog.')
    name = fields.Char(required=True, translate=True, help='Name of the reward item as shown to employees.')
    description = fields.Text(help='Detailed description of what the reward includes and any terms or conditions.')
    image = fields.Binary(string='Image', help='Preview image displayed in the reward catalog.')
    points_required = fields.Integer(required=True, default=100, help='Number of ESG points required to redeem this reward.')
    stock_qty = fields.Integer(string='Stock Quantity', default=0, help='Number of units available. Set to -1 for unlimited stock.')
    reward_type = fields.Selection([
        ('gift_voucher', 'Gift Voucher'),
        ('extra_leave', 'Extra Leave'),
        ('certificate', 'Certificate'),
        ('merchandise', 'Merchandise'),
        ('other', 'Other'),
    ], required=True, help='Category of reward offered.')
    redemption_ids = fields.One2many(
        'esg.reward.redemption', 'reward_id', string='Redemptions',
        help='History of employees who have redeemed this reward.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this reward belongs to in a multi-company setup.')
