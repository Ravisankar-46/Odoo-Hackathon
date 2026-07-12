from odoo import http
from odoo.http import request
from odoo.exceptions import AccessError, ValidationError
import json


def _ensure_employee():
    user = request.env.user
    employee = request.env['hr.employee'].sudo().search([('user_id', '=', user.id)], limit=1)
    return employee or user


def _json_response(data=None, status=200):
    return request.make_json_response(data or {}, status=status)


def _error_response(msg, status=400):
    return _json_response({'error': msg}, status=status)


def _model_search(model, domain=None, offset=0, limit=None, order=None):
    Model = request.env[model].sudo()
    domain = domain or []
    total = Model.search_count(domain)
    records = Model.search(domain, offset=offset, limit=limit, order=order)
    return records, total


def _model_to_dict(record, fields_list=None):
    if not record:
        return {}
    if fields_list:
        return record.read(fields_list)[0]
    return record.read()[0]


def _records_to_list(records):
    return [r.read()[0] for r in records]


class ESGAPIController(http.Controller):

    # ─────────────────────────── Dashboard ───────────────────────────

    @http.route('/api/esg/dashboard/stats', type='http', auth='user', methods=['GET'], csrf=False)
    def dashboard_stats(self):
        try:
            employee = _ensure_employee()
            env = request.env.sudo()
            active_challenges = env['esg.challenge'].search_count([('state', '=', 'active')])
            total_goals = env['esg.goal'].search_count([])
            achieved_goals = env['esg.goal'].search_count([('state', '=', 'achieved')])
            badges_earned = env['esg.badge.assignment'].search_count([
                ('employee_id', '=', employee.id)]) if hasattr(employee, 'id') else 0
            transactions = env['esg.point.transaction'].search([
                ('employee_id', '=', employee.id)]) if hasattr(employee, 'id') else env['esg.point.transaction']
            total_points_earned = sum(t.points for t in transactions if t.points > 0)
            scores = env['esg.department.score'].search_read(
                [], ['department_id', 'score_date', 'overall_score', 'environmental_score', 'social_score', 'governance_score'],
                order='score_date DESC', limit=10)
            department_scores = []
            seen = set()
            for s in scores:
                dept_id = s['department_id'][0] if s['department_id'] else None
                if dept_id and dept_id not in seen:
                    seen.add(dept_id)
                    dept_name = s['department_id'][1] if s['department_id'] else 'Unknown'
                    department_scores.append({
                        'department': dept_name,
                        'score': s['overall_score'] or 0,
                        'environmental': s['environmental_score'] or 0,
                        'social': s['social_score'] or 0,
                        'governance': s['governance_score'] or 0,
                    })
            carbon_trend_raw = env['esg.carbon.record'].search_read(
                [], ['record_date', 'carbon_footprint'], order='record_date ASC', limit=12)
            carbon_trend = {}
            for c in carbon_trend_raw:
                month = c['record_date'][:7] if isinstance(c['record_date'], str) else str(c['record_date'])[:7]
                carbon_trend[month] = carbon_trend.get(month, 0) + (c['carbon_footprint'] or 0)
            carbon_trend_list = [{'month': m, 'footprint': round(f, 2)} for m, f in sorted(carbon_trend.items())]
            return _json_response({
                'active_challenges': active_challenges,
                'total_goals': total_goals,
                'achieved_goals': achieved_goals,
                'badges_earned': badges_earned,
                'total_points_earned': total_points_earned,
                'department_scores': department_scores,
                'carbon_trend': carbon_trend_list,
            })
        except Exception as e:
            return _error_response(str(e))

    # ─────────────────────── Generic helpers ────────────────────────

    def _list(self, model, domain=None, order=None):
        try:
            offset = int(request.params.get('offset', 0))
            limit = request.params.get('limit')
            domain = domain or []
            domain_str = request.params.get('domain')
            if domain_str:
                try:
                    domain = json.loads(domain_str)
                except (json.JSONDecodeError, TypeError):
                    pass
            if limit:
                limit = int(limit)
            records, total = _model_search(model, domain=domain, offset=offset, limit=limit, order=order)
            data = _records_to_list(records)
            return _json_response({'data': data, 'total': total, 'offset': offset, 'limit': limit})
        except Exception as e:
            return _error_response(str(e))

    def _read(self, model, rec_id):
        try:
            record = request.env[model].sudo().browse(int(rec_id))
            if not record.exists():
                return _error_response('Record not found', 404)
            return _json_response(record.read()[0])
        except Exception as e:
            return _error_response(str(e))

    def _create(self, model):
        try:
            data = request.jsonrequest
            record = request.env[model].sudo().create(data)
            return _json_response(record.read()[0], 201)
        except (ValidationError, AccessError) as e:
            return _error_response(str(e))
        except Exception as e:
            return _error_response(str(e))

    def _write(self, model, rec_id):
        try:
            data = request.jsonrequest
            record = request.env[model].sudo().browse(int(rec_id))
            if not record.exists():
                return _error_response('Record not found', 404)
            record.write(data)
            return _json_response(record.read()[0])
        except (ValidationError, AccessError) as e:
            return _error_response(str(e))
        except Exception as e:
            return _error_response(str(e))

    def _delete(self, model, rec_id):
        try:
            record = request.env[model].sudo().browse(int(rec_id))
            if not record.exists():
                return _error_response('Record not found', 404)
            record.unlink()
            return _json_response({'deleted': True})
        except Exception as e:
            return _error_response(str(e))

    def _action(self, model, rec_id, action):
        try:
            record = request.env[model].sudo().browse(int(rec_id))
            if not record.exists():
                return _error_response('Record not found', 404)
            method = getattr(record, action, None)
            if not method or not callable(method):
                return _error_response('Action not found: %s' % action, 404)
            method()
            return _json_response(record.read()[0])
        except (ValidationError, AccessError) as e:
            return _error_response(str(e))
        except Exception as e:
            return _error_response(str(e))

    # ─────────────────────── Route factory ──────────────────────────

    @http.route([
        '/api/esg/goal',
        '/api/esg/goal/<int:rec_id>',
        '/api/esg/goal/create',
        '/api/esg/goal/<int:rec_id>/write',
        '/api/esg/goal/<int:rec_id>/delete',
        '/api/esg/goal/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def goal_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.goal')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.goal', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.goal')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.goal', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.goal', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.goal', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/challenge',
        '/api/esg/challenge/<int:rec_id>',
        '/api/esg/challenge/create',
        '/api/esg/challenge/<int:rec_id>/write',
        '/api/esg/challenge/<int:rec_id>/delete',
        '/api/esg/challenge/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def challenge_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.challenge')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.challenge', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.challenge')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.challenge', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.challenge', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.challenge', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/challenge.participation',
        '/api/esg/challenge.participation/<int:rec_id>',
        '/api/esg/challenge.participation/create',
        '/api/esg/challenge.participation/<int:rec_id>/write',
        '/api/esg/challenge.participation/<int:rec_id>/delete',
        '/api/esg/challenge.participation/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def challenge_participation_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.challenge.participation')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.challenge.participation', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.challenge.participation')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.challenge.participation', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.challenge.participation', rec_id)
        if method == 'POST' and rec_id is not None and action:
            if action == 'set_progress':
                try:
                    record = request.env['esg.challenge.participation'].sudo().browse(int(rec_id))
                    if not record.exists():
                        return _error_response('Record not found', 404)
                    data = request.jsonrequest
                    record.action_set_progress(data.get('value', 0))
                    return _json_response(record.read()[0])
                except Exception as e:
                    return _error_response(str(e))
            return self._action('esg.challenge.participation', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/csr.activity',
        '/api/esg/csr.activity/<int:rec_id>',
        '/api/esg/csr.activity/create',
        '/api/esg/csr.activity/<int:rec_id>/write',
        '/api/esg/csr.activity/<int:rec_id>/delete',
        '/api/esg/csr.activity/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def csr_activity_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.csr.activity')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.csr.activity', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.csr.activity')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.csr.activity', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.csr.activity', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.csr.activity', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/csr.participation',
        '/api/esg/csr.participation/<int:rec_id>',
        '/api/esg/csr.participation/create',
        '/api/esg/csr.participation/<int:rec_id>/write',
        '/api/esg/csr.participation/<int:rec_id>/delete',
        '/api/esg/csr.participation/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def csr_participation_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.csr.participation')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.csr.participation', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.csr.participation')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.csr.participation', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.csr.participation', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.csr.participation', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/policy',
        '/api/esg/policy/<int:rec_id>',
        '/api/esg/policy/create',
        '/api/esg/policy/<int:rec_id>/write',
        '/api/esg/policy/<int:rec_id>/delete',
        '/api/esg/policy/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def policy_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.policy')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.policy', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.policy')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.policy', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.policy', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.policy', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/policy.acknowledgement',
        '/api/esg/policy.acknowledgement/<int:rec_id>',
        '/api/esg/policy.acknowledgement/create',
        '/api/esg/policy.acknowledgement/<int:rec_id>/write',
        '/api/esg/policy.acknowledgement/<int:rec_id>/delete',
        '/api/esg/policy.acknowledgement/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def policy_ack_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.policy.acknowledgement')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.policy.acknowledgement', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.policy.acknowledgement')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.policy.acknowledgement', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.policy.acknowledgement', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.policy.acknowledgement', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/badge',
        '/api/esg/badge/<int:rec_id>',
        '/api/esg/badge/create',
        '/api/esg/badge/<int:rec_id>/write',
        '/api/esg/badge/<int:rec_id>/delete',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def badge_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.badge')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.badge', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.badge')
        if method == 'PUT' and rec_id is not None:
            return self._write('esg.badge', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.badge', rec_id)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/badge.assignment',
        '/api/esg/badge.assignment/<int:rec_id>',
        '/api/esg/badge.assignment/create',
        '/api/esg/badge.assignment/<int:rec_id>/delete',
    ], type='http', auth='user', methods=['GET', 'POST', 'DELETE'], csrf=False)
    def badge_assignment_route(self, rec_id=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.badge.assignment')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.badge.assignment', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.badge.assignment')
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.badge.assignment', rec_id)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/reward',
        '/api/esg/reward/<int:rec_id>',
        '/api/esg/reward/create',
        '/api/esg/reward/<int:rec_id>/write',
        '/api/esg/reward/<int:rec_id>/delete',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def reward_route(self, rec_id=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.reward')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.reward', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.reward')
        if method == 'PUT' and rec_id is not None:
            return self._write('esg.reward', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.reward', rec_id)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/reward.redemption',
        '/api/esg/reward.redemption/<int:rec_id>',
        '/api/esg/reward.redemption/create',
        '/api/esg/reward.redemption/<int:rec_id>/write',
        '/api/esg/reward.redemption/<int:rec_id>/delete',
        '/api/esg/reward.redemption/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def reward_redemption_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.reward.redemption')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.reward.redemption', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.reward.redemption')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.reward.redemption', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.reward.redemption', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.reward.redemption', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/carbon.record',
        '/api/esg/carbon.record/<int:rec_id>',
        '/api/esg/carbon.record/create',
        '/api/esg/carbon.record/<int:rec_id>/write',
        '/api/esg/carbon.record/<int:rec_id>/delete',
        '/api/esg/carbon.record/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def carbon_record_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.carbon.record')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.carbon.record', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.carbon.record')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.carbon.record', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.carbon.record', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.carbon.record', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/audit',
        '/api/esg/audit/<int:rec_id>',
        '/api/esg/audit/create',
        '/api/esg/audit/<int:rec_id>/write',
        '/api/esg/audit/<int:rec_id>/delete',
        '/api/esg/audit/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def audit_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.audit')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.audit', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.audit')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.audit', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.audit', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.audit', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/compliance.issue',
        '/api/esg/compliance.issue/<int:rec_id>',
        '/api/esg/compliance.issue/create',
        '/api/esg/compliance.issue/<int:rec_id>/write',
        '/api/esg/compliance.issue/<int:rec_id>/delete',
        '/api/esg/compliance.issue/<int:rec_id>/<action>',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def compliance_issue_route(self, rec_id=None, action=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.compliance.issue')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.compliance.issue', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.compliance.issue')
        if method == 'PUT' and rec_id is not None and not action:
            return self._write('esg.compliance.issue', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.compliance.issue', rec_id)
        if method == 'POST' and rec_id is not None and action:
            return self._action('esg.compliance.issue', rec_id, action)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/department.score',
        '/api/esg/department.score/<int:rec_id>',
        '/api/esg/department.score/create',
        '/api/esg/department.score/<int:rec_id>/write',
        '/api/esg/department.score/<int:rec_id>/delete',
    ], type='http', auth='user', methods=['GET', 'POST', 'PUT', 'DELETE'], csrf=False)
    def department_score_route(self, rec_id=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.department.score')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.department.score', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.department.score')
        if method == 'PUT' and rec_id is not None:
            return self._write('esg.department.score', rec_id)
        if method == 'DELETE' and rec_id is not None:
            return self._delete('esg.department.score', rec_id)
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/point.transaction',
        '/api/esg/point.transaction/<int:rec_id>',
        '/api/esg/point.transaction/create',
    ], type='http', auth='user', methods=['GET', 'POST'], csrf=False)
    def point_transaction_route(self, rec_id=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.point.transaction')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.point.transaction', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.point.transaction')
        return _error_response('Invalid request', 405)

    @http.route([
        '/api/esg/notification',
        '/api/esg/notification/<int:rec_id>',
        '/api/esg/notification/create',
    ], type='http', auth='user', methods=['GET', 'POST'], csrf=False)
    def notification_route(self, rec_id=None, **kw):
        method = request.httprequest.method
        if method == 'GET' and rec_id is None:
            return self._list('esg.notification')
        if method == 'GET' and rec_id is not None:
            return self._read('esg.notification', rec_id)
        if method == 'POST' and rec_id is None:
            return self._create('esg.notification')
        return _error_response('Invalid request', 405)
