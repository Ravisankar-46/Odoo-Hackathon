from odoo import models, fields, api
from odoo.exceptions import ValidationError


class ESGCSRParticipation(models.Model):
    _name = 'esg.csr.participation'
    _description = 'CSR Participation'
    _rec_name = 'employee_id'
    _order = 'create_date DESC'

    activity_id = fields.Many2one(
        'esg.csr.activity', string='CSR Activity', required=True, ondelete='cascade')
    employee_id = fields.Many2one(
        'hr.employee', string='Employee', required=True)
    hours_contributed = fields.Float(string='Hours Contributed')
    feedback = fields.Text()
    attended = fields.Boolean(default=True)

    _sql_constraints = [
        ('unique_participation', 'UNIQUE(activity_id, employee_id)',
         'This employee is already registered for this activity.'),
    ]

    def action_register(self):
        for rec in self:
            activity = rec.activity_id
            if activity.state not in ('draft', 'confirmed'):
                raise ValidationError('Cannot register for this activity.')
            count = self.search_count([('activity_id', '=', activity.id)])
            if activity.max_participants and count > activity.max_participants:
                raise ValidationError('Activity has reached maximum participants.')

    def action_mark_attendance(self):
        for rec in self:
            rec.attended = True

    def _award_points(self):
        for rec in self:
            if not rec.attended:
                return
            points = rec.activity_id.points_reward or 50
            self.env['esg.point.transaction'].create({
                'employee_id': rec.employee_id.id,
                'source_type': 'csr',
                'reference_id': '%s,%s' % ('esg.csr.participation', rec.id),
                'points': points,
                'remarks': 'CSR participation: %s' % rec.activity_id.name,
            })

    def _check_badge_assignment(self):
        for rec in self:
            if not rec.attended:
                return
            badges = self.env['esg.badge'].search([
                ('auto_award', '=', True),
                ('badge_type', 'in', ('csr_hero', 'other')),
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
                    'reason': 'Auto-awarded for CSR activity: %s' % rec.activity_id.name,
                    'source_reference': '%s,%s' % ('esg.csr.participation', rec.id),
                })
                self.env['esg.notification'].create_notification(
                    rec.employee_id, 'Badge Earned',
                    'You earned the "%s" badge!' % badge.name)
