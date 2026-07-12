from odoo import models, fields, api
from odoo.exceptions import ValidationError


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

    def action_approve(self):
        for rec in self:
            if rec.state != 'draft':
                raise ValidationError('Only draft redemptions can be approved.')
            reward = rec.reward_id
            if reward.stock_qty != -1 and reward.stock_qty <= 0:
                raise ValidationError('This reward is out of stock.')
            total_points = self.env['esg.point.transaction'].search([
                ('employee_id', '=', rec.employee_id.id),
                ('points', '>', 0),
            ]).mapped('points')
            balance = sum(total_points) if total_points else 0
            spent = self.env['esg.point.transaction'].search([
                ('employee_id', '=', rec.employee_id.id),
                ('points', '<', 0),
            ]).mapped('points')
            balance += sum(spent) if spent else 0
            if balance < rec.points_spent:
                raise ValidationError('Insufficient ESG points balance.')
            rec.state = 'approved'
            if reward.stock_qty > 0:
                reward.stock_qty -= 1
            self.env['esg.point.transaction'].create({
                'employee_id': rec.employee_id.id,
                'source_type': 'reward_redemption',
                'reference_id': '%s,%s' % ('esg.reward.redemption', rec.id),
                'points': -rec.points_spent,
                'remarks': 'Reward redeemed: %s' % reward.name,
            })

    def action_deliver(self):
        for rec in self:
            if rec.state != 'approved':
                raise ValidationError('Only approved redemptions can be delivered.')
            rec.state = 'delivered'

    def action_cancel(self):
        for rec in self:
            if rec.state in ('delivered',):
                raise ValidationError('Cannot cancel a delivered redemption.')
            rec.state = 'cancelled'
