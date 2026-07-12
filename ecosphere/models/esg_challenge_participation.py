from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGChallengeParticipation(models.Model):
    _name = 'esg.challenge.participation'
    _description = 'Challenge Participation'
    _rec_name = 'employee_id'
    _order = 'join_date DESC'

    challenge_id = fields.Many2one(
        'esg.challenge', string='Challenge', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    progress_value = fields.Float(string='Progress Value', default=0.0)
    completed = fields.Boolean(default=False)
    join_date = fields.Date(default=fields.Date.today)
    completion_date = fields.Date()

    _sql_constraints = [
        ('unique_participation', 'UNIQUE(challenge_id, employee_id)',
         'This employee is already participating in this challenge.'),
    ]

    def action_join(self):
        for rec in self:
            challenge = rec.challenge_id
            if challenge.state != 'active':
                raise ValidationError('Cannot join a challenge that is not active.')
            rec.join_date = fields.Date.today()

    def action_leave(self):
        for rec in self:
            if rec.completed:
                raise ValidationError('Cannot leave a completed challenge.')
            rec.unlink()

    def action_set_progress(self, value):
        for rec in self:
            rec.progress_value = value
            if value >= (rec.challenge_id.goal_value or 1):
                rec.action_complete()

    def action_complete(self):
        for rec in self:
            if rec.completed:
                return
            rec.write({
                'completed': True,
                'completion_date': fields.Date.today(),
            })
            rec._award_points()
            rec._check_badge_assignment()
            rec._notify_employee()

    def _award_points(self):
        for rec in self:
            points = rec.challenge_id.points_reward or 100
            self.env['esg.point.transaction'].create({
                'employee_id': rec.employee_id.id,
                'source_type': 'challenge',
                'reference_id': '%s,%s' % ('esg.challenge.participation', rec.id),
                'points': points,
                'remarks': 'Challenge completed: %s' % rec.challenge_id.name,
            })

    def _check_badge_assignment(self):
        for rec in self:
            badges = self.env['esg.badge'].search([
                ('auto_award', '=', True),
                '|',
                    ('challenge_id', '=', rec.challenge_id.id),
                    ('challenge_id', '=', False),
            ])
            for badge in badges:
                existing = self.env['esg.badge.assignment'].search_count([
                    ('employee_id', '=', rec.employee_id.id),
                    ('badge_id', '=', badge.id),
                ])
                if existing:
                    continue
                self.env['esg.badge.assignment'].create({
                    'employee_id': rec.employee_id.id,
                    'badge_id': badge.id,
                    'awarded_by': self.env.user.id,
                    'reason': 'Auto-awarded for completing challenge: %s' % rec.challenge_id.name,
                    'source_reference': '%s,%s' % ('esg.challenge.participation', rec.id),
                })
                self.env['esg.notification'].create_notification(
                    rec.employee_id, 'Badge Earned',
                    'You earned the "%s" badge!' % badge.name)

    def _notify_employee(self):
        for rec in self:
            self.env['esg.notification'].create_notification(
                rec.employee_id, 'Challenge Completed',
                'You completed the "%s" challenge!' % rec.challenge_id.name)
