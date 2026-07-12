from odoo import models, fields


class ESGBadge(models.Model):
    _name = 'esg.badge'
    _description = 'ESG Badge'
    _rec_name = 'name'
    _order = 'name ASC'

    active = fields.Boolean(default=True, help='If unchecked, the badge cannot be awarded and is hidden from profiles.')
    name = fields.Char(required=True, translate=True, help='Display name of the badge (e.g. Green Warrior).')
    description = fields.Text(help='Description of what the badge represents and how it can be earned.')
    image = fields.Binary(string='Image', help='Badge icon displayed on employee profiles and dashboards.')
    badge_type = fields.Selection([
        ('green_warrior', 'Green Warrior'),
        ('esg_champion', 'ESG Champion'),
        ('csr_hero', 'CSR Hero'),
        ('carbon_saver', 'Carbon Saver'),
        ('policy_compliant', 'Policy Compliant'),
        ('other', 'Other'),
    ], required=True, help='Category of achievement the badge represents.')
    criteria = fields.Text(string='Award Criteria', help='Rules or conditions that must be met for an employee to earn this badge.')
    level = fields.Selection([
        ('bronze', 'Bronze'),
        ('silver', 'Silver'),
        ('gold', 'Gold'),
        ('platinum', 'Platinum'),
    ], default='bronze', help='Progression tier of the badge. Higher tiers represent greater achievement.')
    auto_award = fields.Boolean(default=False, help='If checked, the badge is awarded automatically when criteria are met without manual intervention.')
    challenge_id = fields.Many2one(
        'esg.challenge', string='Linked Challenge',
        help='Optional challenge this badge is specifically tied to. When set, the badge can only be earned through this challenge.')
    assignment_ids = fields.One2many(
        'esg.badge.assignment', 'badge_id', string='Assignments',
        help='History of employees who have been awarded this badge.')
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company,
        help='Company this badge belongs to in a multi-company setup.')
