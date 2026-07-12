# Step 02 - Database Design

## Purpose

Define the complete database schema for EcoSphere ESG.

## Design Principles

- Employee-centric model
- Normalized schema with no duplicate data
- Multi-company ready from day one
- Full audit trail via point ledger and badge assignments
- Odoo-native chatter integration
- Computed scores instead of stored static values

## Entity List

| # | Entity | Type | Inherits |
|---|--------|------|----------|
| 1 | esg.goal | Master | mail.thread, mail.activity.mixin |
| 2 | esg.carbon.record | Transaction | - |
| 3 | esg.csr.activity | Master | mail.thread, mail.activity.mixin |
| 4 | esg.csr.participation | Transaction | - |
| 5 | esg.challenge | Master | mail.thread, mail.activity.mixin |
| 6 | esg.challenge.participation | Transaction | - |
| 7 | esg.policy | Master | mail.thread, mail.activity.mixin |
| 8 | esg.policy.acknowledgement | Transaction | - |
| 9 | esg.badge | Master | - |
| 10 | esg.badge.assignment | Transaction | - |
| 11 | esg.reward | Master | - |
| 12 | esg.reward.redemption | Transaction | - |
| 13 | esg.audit | Master | mail.thread, mail.activity.mixin |
| 14 | esg.compliance.issue | Transaction | - |
| 15 | esg.department.score | Transaction | - |
| 16 | esg.point.transaction | Transaction | - |
| 17 | esg.notification | Transaction | - |

## Key Design Decisions

1. **Point Transaction Ledger** — Every point movement recorded as a transaction for full audit trail
2. **Badge Assignment** — Separate table instead of direct M2M for history and traceability
3. **Dynamic Scoring** — Department scores computed from raw data; history stored only for trend analysis
4. **Chatter Integration** — Goals, CSR activities, Challenges, Audits, and Policies inherit mail.thread
5. **Multi-company** — company_id on all major entities defaulting from employee context
