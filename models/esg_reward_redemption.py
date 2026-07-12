from odoo import models, fields, api


class ESGRewardRedemption(models.Model):
    _name = 'esg.reward.redemption'
    _description = 'Reward Redemption'
    _rec_name = 'employee_id'
    _order = 'redemption_date DESC'

    reward_id = fields.Many2one(
        'esg.reward', string='Reward', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    points_spent = fields.Integer(required=True)
    redemption_date = fields.Datetime(default=fields.Datetime.now)
    state = fields.Selection([
        ('draft', 'Draft'),
        ('approved', 'Approved'),
        ('delivered', 'Delivered'),
        ('cancelled', 'Cancelled'),
    ], default='draft', required=True)
    notes = fields.Text()
