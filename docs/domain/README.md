# EcoSphere ESG - Domain Model

## Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        EcoSphere ESG                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────┐     ┌──────────────────┐     ┌──────────────┐ │
│  │  hr.employee │◄────│  esg.goal       │     │  esg.badge   │ │
│  │  (Core)      │────►│  esg.challenge  │     │  esg.reward  │ │
│  └──────┬───────┘     └──────────────────┘     └──────────────┘ │
│         │                                                       │
│         │── esg.challenge.participation                         │
│         │── esg.csr.participation                               │
│         │── esg.policy.acknowledgement                          │
│         │── esg.reward.redemption                               │
│         │── esg.carbon.record                                   │
│         │── esg.audit                                           │
│         │── esg.compliance.issue                                │
│         │── esg.department.score                                │
│         │── esg.point.transaction                               │
│         │── esg.badge.assignment                                │
│         │── esg.notification                                    │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Core Entities

### ESG Goal (`esg.goal`)
- **Purpose**: Organizational sustainability targets across E, S, G pillars
- **Inherits**: `mail.thread`, `mail.activity.mixin`
- **Attributes**: name, goal_type (environmental/social/governance), target_value, current_value, unit, deadline, state (draft/in_progress/achieved/missed), assigned_to, department_id, parent_id, company_id
- **Relations**: M2O → hr.employee, M2O → hr.department, M2O → self

### Carbon Record (`esg.carbon.record`)
- **Purpose**: Environmental data — energy, fuel, emissions
- **Attributes**: record_date, source_type (electricity/fuel/water/waste/travel), quantity, uom_id, carbon_factor, carbon_footprint (computed), employee_id, department_id, company_id
- **Relations**: M2O → hr.employee, M2O → hr.department

### CSR Activity (`esg.csr.activity`)
- **Purpose**: CSR events with employee participation
- **Inherits**: `mail.thread`, `mail.activity.mixin`
- **Attributes**: name, description, activity_type, location, scheduled_date, max_participants, state, organizer_id, company_id
- **Relations**: O2M → esg.csr.participation, M2O → hr.employee

### CSR Participation (`esg.csr.participation`)
- **Purpose**: Records employee attendance at CSR events
- **Attributes**: activity_id, employee_id, hours_contributed, feedback, attended
- **Relations**: M2O → esg.csr.activity, M2O → hr.employee

### ESG Challenge (`esg.challenge`)
- **Purpose**: Gamified sustainability challenges
- **Inherits**: `mail.thread`, `mail.activity.mixin`
- **Attributes**: name, challenge_type, description, start_date, end_date, scoring_method, goal_value, state, company_id
- **Relations**: O2M → esg.challenge.participation

### Challenge Participation (`esg.challenge.participation`)
- **Purpose**: Tracks employee challenge performance
- **Attributes**: challenge_id, employee_id, progress_value, completed, join_date, completion_date
- **Relations**: M2O → esg.challenge, M2O → hr.employee

### Policy (`esg.policy`)
- **Purpose**: Governance and compliance policies
- **Inherits**: `mail.thread`, `mail.activity.mixin`
- **Attributes**: name, policy_type, description, document, version, effective_date, mandatory, state, department_id, company_id
- **Relations**: O2M → esg.policy.acknowledgement

### Policy Acknowledgement (`esg.policy.acknowledgement`)
- **Purpose**: Compliance record of employee policy acceptance
- **Attributes**: policy_id, employee_id, acknowledged_date, expires_date
- **Relations**: M2O → esg.policy, M2O → hr.employee

### Badge (`esg.badge`)
- **Purpose**: Achievement badges for gamification
- **Attributes**: name, description, image, badge_type, criteria, level, auto_award, company_id
- **Relations**: O2M → esg.badge.assignment, M2O → esg.challenge

### Badge Assignment (`esg.badge.assignment`)
- **Purpose**: Audit trail for badge awards
- **Attributes**: employee_id, badge_id, awarded_date, awarded_by, reason, source_reference
- **Relations**: M2O → hr.employee, M2O → esg.badge

### Reward (`esg.reward`)
- **Purpose**: Redeemable items for ESG points
- **Attributes**: name, description, image, points_required, stock_qty, reward_type, active, company_id
- **Relations**: O2M → esg.reward.redemption

### Reward Redemption (`esg.reward.redemption`)
- **Purpose**: Logs reward claims
- **Attributes**: reward_id, employee_id, points_spent, redemption_date, state
- **Relations**: M2O → esg.reward, M2O → hr.employee

### Audit (`esg.audit`)
- **Purpose**: Compliance audit records
- **Inherits**: `mail.thread`, `mail.activity.mixin`
- **Attributes**: name, audit_type, auditor_id, audit_date, scope, overall_score, state, company_id
- **Relations**: M2O → hr.employee, O2M → esg.compliance.issue

### Compliance Issue (`esg.compliance.issue`)
- **Purpose**: Non-conformities from audits
- **Attributes**: name, issue_type, severity, description, audit_id, assigned_to, target_date, resolved_date, state
- **Relations**: M2O → esg.audit, M2O → hr.employee

### Department ESG Score (`esg.department.score`)
- **Purpose**: Department-level ESG performance (computed)
- **Attributes**: department_id, score_date, period, environmental_score, social_score, governance_score, overall_score, computed
- **Relations**: M2O → hr.department

### Point Transaction (`esg.point.transaction`)
- **Purpose**: Complete audit ledger for all point movements
- **Attributes**: employee_id, source_type, reference_id, points, transaction_date, company_id, remarks
- **Relations**: M2O → hr.employee

### Notification (`esg.notification`)
- **Purpose**: Central notification dispatch
- **Attributes**: employee_id, notification_type, subject, body, state, scheduled_date, sent_date, company_id
- **Relations**: M2O → hr.employee
