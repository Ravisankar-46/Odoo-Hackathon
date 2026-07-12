# CHANGE-001 - Domain Model Improvements

## Purpose

Refine the current domain model to improve scalability, maintainability, and enterprise readiness before implementation.

---

## Change 1 - Introduce Point Transaction Ledger

### Problem

Employee points stored directly or inferred from challenge participation makes auditing difficult and lacks transaction history.

### Solution

Create `esg.point.transaction`.

**Responsibilities:**
- Record every point earned
- Record every point redeemed
- Maintain complete audit history
- Enable future analytics

**Fields:**
- `employee_id` → hr.employee
- `source_type` → selection: Challenge, CSR, Manual, Reward Redemption
- `reference_id` → generic reference (polymorphic via reference field)
- `points` → numeric (positive for earning, negative for redemption)
- `transaction_date` → datetime
- `company_id` → res.company
- `remarks` → text

---

## Change 2 - Introduce Badge Assignment

### Problem

Direct Employee ↔ Badge relationship lacks history and audit trail.

### Solution

Create `esg.badge.assignment` to replace direct M2M.

**Fields:**
- `employee_id` → hr.employee
- `badge_id` → esg.badge
- `awarded_date` → datetime
- `awarded_by` → res.users
- `reason` → text
- `source_reference` → reference field (links to challenge, CSR, etc.)
- `company_id` → res.company

---

## Change 3 - Department Score Strategy

### Decision

Compute scores dynamically from Environmental, Social, and Governance data. Store historical snapshots in `esg.department.score.history` only when trend analysis is required.

Current `esg.department.score` retained for computed/live score caching with `computed = True` flag.

---

## Change 4 - Notification Model

### Solution

Create `esg.notification` as a central notification system.

**Planned future support:**
- Email
- In-App
- SMS
- Push Notifications

**Fields:**
- `employee_id` → hr.employee
- `notification_type` → selection: email, in_app, sms, push
- `subject` → char
- `body` → html
- `state` → selection: pending, sent, failed
- `scheduled_date` → datetime
- `sent_date` → datetime
- `company_id` → res.company

---

## Change 5 - Multi-company Ready

### Decision

Add `company_id` (`res.company`) to all major entities:
- esg.goal
- esg.carbon.record
- esg.csr.activity
- esg.challenge
- esg.policy
- esg.audit
- esg.badge
- esg.reward
- esg.point.transaction
- esg.notification

Default `company_id` via `default_company` or employee's company.

---

## Change 6 - Odoo Chatter

### Decision

Enable `mail.thread` and `mail.activity.mixin` on:
- ESG Goal
- CSR Activity
- Challenge
- Audit
- Policy

Provides activity tracking, discussions, and approval history out of the box.

---

## Expected Result

- More scalable
- More maintainable
- More transparent
- Enterprise-ready
- Better aligned with Odoo best practices
