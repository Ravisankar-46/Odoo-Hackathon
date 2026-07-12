# Step 03 — Entity Relationship (ER) Database Design

## 1. Complete ER Diagram

```
┌─────────────────────────────────────────────────────────────────────────────────────┐
│                                                                                     │
│  ┌──────────────────────────────┐    ┌──────────────────────────────────────────┐  │
│  │         hr.company           │    │              res.users                   │  │
│  │          (Odoo core)         │    │              (Odoo core)                 │  │
│  └─────────────┬────────────────┘    └───────────────────┬──────────────────────┘  │
│                │                                        │                          │
│                │ company_id                             │ awarded_by               │
│                ▼                                        ▼                          │
│  ┌──────────────────────────────────────────────────────────────────────────────┐  │
│  │                                                                              │  │
│  │  ┌──────────────────────────────────────────────────────────────────┐       │  │
│  │  │                     hr.employee (Odoo core)                      │       │  │
│  │  │                     employee_id (PK)                             │       │  │
│  │  └──┬───────┬───────┬───────┬───────┬───────┬───────┬───────┬───────┘       │  │
│  │     │       │       │       │       │       │       │       │               │  │
│  │     │       │       │       │       │       │       │       │               │  │
│  │     ▼       ▼       ▼       ▼       ▼       ▼       ▼       ▼               │  │
│  │  ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐ ┌────┐                   │  │
│  │  │ G  │ │ C  │ │ CSR│ │ CH │ │ PA │ │ RA │ │ B  │ │ PN │                   │  │
│  │  │ o  │ │ a  │ │ P  │ │ P  │ │ P  │ │ P  │ │ A  │ │ T  │                   │  │
│  │  │ a  │ │ r  │ │ a  │ │ a  │ │ A  │ │ P  │ │ D  │ │ r  │                   │  │
│  │  │ l  │ │ b  │ │ r  │ │ r  │ │    │ │    │ │ G  │ │ a  │                   │  │
│  │  │    │ │ o  │ │ t  │ │ t  │ │    │ │    │ │ E  │ │ n  │                   │  │
│  │  │    │ │ n  │ │ i  │ │ i  │ │    │ │    │ │    │ │ s  │                   │  │
│  │  │    │ │    │ │ c  │ │ c  │ │    │ │    │ │    │ │ a  │                   │  │
│  │  │    │ │    │ │ i  │ │ i  │ │    │ │    │ │    │ │ c  │                   │  │
│  │  │    │ │    │ │ p  │ │ p  │ │    │ │    │ │    │ │ t  │                   │  │
│  │  │    │ │    │ │ a  │ │ a  │ │    │ │    │ │    │ │    │                   │  │
│  │  │    │ │    │ │ t  │ │ t  │ │    │ │    │ │    │ │    │                   │  │
│  │  │    │ │    │ │ i  │ │ i  │ │    │ │    │ │    │ │    │                   │  │
│  │  │    │ │    │ │ o  │ │ o  │ │    │ │    │ │    │ │    │                   │  │
│  │  │    │ │    │ │ n  │ │ n  │ │    │ │    │ │    │ │    │                   │  │
│  │  └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘ └────┘                   │  │
│  │  (1)   (2)   (3)   (4)   (5)   (6)   (7)   (8)                              │  │
│  └──────────────────────────────────────────────────────────────────────────────┘  │
│                                                                                     │
│  (1) esg.goal                   assigned_to                                         │
│  (2) esg.carbon.record          employee_id                                        │
│  (3) esg.csr.activity           organizer_id                                       │
│      esg.csr.participation      employee_id                                        │
│  (4) esg.challenge              (via participation)                                │
│      esg.challenge.participation employee_id                                       │
│  (5) esg.policy.acknowledgement employee_id                                        │
│  (6) esg.reward.redemption      employee_id                                        │
│  (7) esg.badge.assignment       employee_id                                        │
│  (8) esg.point.transaction      employee_id                                        │
│                                                                                     │
└─────────────────────────────────────────────────────────────────────────────────────┘

Department relationship (all entities reference hr.department via employee or directly):

    hr.department ◄──── esg.goal.department_id
    hr.department ◄──── esg.department.score (direct)
    hr.department ◄──── esg.carbon.record (via related employee)

Hierarchical reference:

    esg.goal.parent_id ──────► esg.goal (self)
    esg.policy.department_id ──► hr.department
    esg.audit ──────────────────► hr.department (via employee)
    esg.compliance.issue ───────► esg.audit
```

---

## 2. Entity Breakdown

### 2.1 ESG Goal (`esg.goal`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Chatter** | `mail.thread`, `mail.activity.mixin` |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `goal_type` | Selection | Yes | — | environmental / social / governance |
| `target_value` | Float | Yes | — | Measurable target |
| `current_value` | Float | No | — | Default 0.0 |
| `unit` | Char | No | — | e.g. "tons CO₂", "hours" |
| `deadline` | Date | No | — | Target completion |
| `state` | Selection | Yes | — | draft → in_progress → achieved / missed |
| `assigned_to` | M2O | No | `hr.employee` | Goal owner |
| `department_id` | M2O | No | `hr.department` | Department scope |
| `parent_id` | M2O | No | `esg.goal` (self) | Sub-goal hierarchy |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Computed Fields:**

| Field | Compute | Stored | Reason |
|---|---|---|---|
| `progress_pct` | `current_value / target_value * 100` | No | Real-time display only |
| `days_remaining` | `deadline - today()` | No | Real-time display only |

**Constraints:**

```sql
CHECK (target_value > 0)
```

**Indexes:** `assigned_to`, `department_id`, `state`, `goal_type`, `company_id`

**Cascade:** `parent_id` → RESTRICT on delete (prevents orphan chains)

**Event Flow:**
```
Employee assigned → Goal created → Progress updated (manual/auto)
                                  → State auto-transitions on deadline
                                  → Dashboard re-computes
```

---

### 2.2 Carbon Record (`esg.carbon.record`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `record_date` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `record_date` | Date | Yes | — | Default today |
| `source_type` | Selection | Yes | — | electricity / fuel / water / waste / travel |
| `quantity` | Float | Yes | — | Raw measurement |
| `uom_id` | M2O | No | `uom.uom` | Unit of measure |
| `carbon_factor` | Float | No | — | CO₂ per unit (configurable) |
| `carbon_footprint` | Float | Computed | — | Stored, `quantity * carbon_factor` |
| `employee_id` | M2O | No | `hr.employee` | Source person |
| `department_id` | M2O | Related | `hr.department` | Via employee |
| `company_id` | M2O | Yes | `res.company` | Multi-company |
| `notes` | Text | No | — | Free text |

**Computed Fields:**

| Field | Compute | Stored | Reason |
|---|---|---|---|
| `carbon_footprint` | `quantity * carbon_factor` | **Yes** | Frequent aggregation queries |

**Constraints:**

```sql
UNIQUE (employee_id, record_date, source_type)
CHECK (quantity > 0)
```

**Indexes:** `record_date`, `source_type`, `employee_id`, `department_id`, `company_id`

**Cascade:** `employee_id` → SET NULL (keep record if employee deleted)

**Event Flow:**
```
Manual entry / API import → Carbon footprint computed
                          → Department score re-calculated
                          → Goal progress updated (if linked)
                          → Dashboard refreshed
```

---

### 2.3 CSR Activity (`esg.csr.activity`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Chatter** | `mail.thread`, `mail.activity.mixin` |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `description` | Html | No | — | Rich text |
| `activity_type` | Selection | Yes | — | tree_plantation / blood_donation / beach_cleanup / education / health / other |
| `location` | Char | No | — | Venue or address |
| `scheduled_date` | Datetime | Yes | — | Event date/time |
| `max_participants` | Integer | No | — | Capacity limit |
| `state` | Selection | Yes | — | draft → confirmed → completed / cancelled |
| `organizer_id` | M2O | No | `hr.employee` | Event organizer |
| `participation_ids` | O2M | — | `esg.csr.participation` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Constraints:**

```sql
CHECK (max_participants IS NULL OR max_participants > 0)
```

**Indexes:** `scheduled_date`, `activity_type`, `state`, `company_id`

**Cascade:** `organizer_id` → RESTRICT (prevent deleting employee with active events)

**Event Flow:**
```
Activity created → State: draft
                 → Confirmed → Employees register
                 → Completed → Points awarded via Point Transaction
                 → Badge auto-assignment check triggered
```

---

### 2.4 CSR Participation (`esg.csr.participation`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `activity_id` | M2O | Yes | `esg.csr.activity` | ON DELETE CASCADE |
| `employee_id` | M2O | Yes | `hr.employee` | Participant |
| `hours_contributed` | Float | No | — | Volunteer hours |
| `feedback` | Text | No | — | Post-event feedback |
| `attended` | Boolean | No | — | Default True |

**Constraints:**

```sql
UNIQUE (activity_id, employee_id)
```

**Indexes:** `activity_id`, `employee_id`

**Cascade:** `activity_id` → CASCADE (participation deleted with activity)

**Event Flow:**
```
Employee registers → Attended set True on completion
                   → Point Transaction created
                   → Badge assignment evaluated
```

---

### 2.5 ESG Challenge (`esg.challenge`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Chatter** | `mail.thread`, `mail.activity.mixin` |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `challenge_type` | Selection | Yes | — | save_electricity / car_pool / plastic_free / water_conservation / waste_segregation / other |
| `description` | Html | No | — | Rules and details |
| `start_date` | Date | Yes | — | Start |
| `end_date` | Date | Yes | — | End (must be > start) |
| `scoring_method` | Selection | Yes | — | manual / automated |
| `goal_value` | Float | No | — | Target metric |
| `state` | Selection | Yes | — | draft → active → completed |
| `participation_ids` | O2M | — | `esg.challenge.participation` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Constraints:**

```sql
CHECK (end_date > start_date)
```

**Indexes:** `start_date`, `end_date`, `state`, `challenge_type`, `company_id`

**Cascade:** No direct employee FK (participation is the link)

**Event Flow:**
```
Challenge created → State: draft
                  → Activated → Employees join
                  → Progress tracked → Completed
                  → Points awarded to participants
                  → Badge assignment evaluated
```

---

### 2.6 Challenge Participation (`esg.challenge.participation`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `challenge_id` | M2O | Yes | `esg.challenge` | ON DELETE CASCADE |
| `employee_id` | M2O | Yes | `hr.employee` | Participant |
| `progress_value` | Float | No | — | Current progress, default 0.0 |
| `completed` | Boolean | No | — | Default False |
| `join_date` | Date | No | — | Default today |
| `completion_date` | Date | No | — | Set when completed |

**Constraints:**

```sql
UNIQUE (challenge_id, employee_id)
```

**Indexes:** `challenge_id`, `employee_id`, `completed`

**Cascade:** `challenge_id` → CASCADE

**Event Flow:**
```
Employee joins → progress_value updated
               → completed = True triggers:
                 → Point Transaction (earn)
                 → Badge assignment check
```

---

### 2.7 Policy (`esg.policy`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Chatter** | `mail.thread`, `mail.activity.mixin` |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `policy_type` | Selection | Yes | — | esg / safety / waste / ethics / hr / other |
| `description` | Html | No | — | Policy body |
| `document` | Binary | No | — | File attachment |
| `document_filename` | Char | No | — | Original filename |
| `version` | Char | No | — | Default "1.0" |
| `effective_date` | Date | Yes | — | Default today |
| `mandatory` | Boolean | No | — | Default False |
| `state` | Selection | Yes | — | draft → active → archived |
| `department_id` | M2O | No | `hr.department` | Scope (null = all) |
| `acknowledgement_ids` | O2M | — | `esg.policy.acknowledgement` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Indexes:** `policy_type`, `state`, `effective_date`, `company_id`

**Event Flow:**
```
Policy published → Active
                 → Employees notified (esg.notification)
                 → Acknowledgement required (if mandatory)
                 → Version change triggers re-acknowledgement
```

---

### 2.8 Policy Acknowledgement (`esg.policy.acknowledgement`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `policy_id` | M2O | Yes | `esg.policy` | ON DELETE CASCADE |
| `employee_id` | M2O | Yes | `hr.employee` | Acknowledger |
| `acknowledged_date` | Datetime | No | — | Default now |
| `expires_date` | Date | No | — | Re-acknowledgement deadline |

**Constraints:**

```sql
UNIQUE (policy_id, employee_id)
```

**Indexes:** `policy_id`, `employee_id`, `acknowledged_date`

**Cascade:** `policy_id` → CASCADE

**Event Flow:**
```
Employee acknowledges → Record created
                       → If expires_date reached, new notification sent
                       → Policy version change triggers new acknowledgement request
```

---

### 2.9 Badge (`esg.badge`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `description` | Text | No | — | Criteria description |
| `image` | Binary | No | — | Badge icon |
| `badge_type` | Selection | Yes | — | green_warrior / esg_champion / csr_hero / carbon_saver / policy_compliant / other |
| `criteria` | Text | No | — | JSON or plain-text rules |
| `level` | Selection | No | — | bronze / silver / gold / platinum |
| `auto_award` | Boolean | No | — | Default False |
| `challenge_id` | M2O | No | `esg.challenge` | Optional challenge link |
| `assignment_ids` | O2M | — | `esg.badge.assignment` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Constraints:**

```sql
UNIQUE (name, level, company_id)
```

**Indexes:** `badge_type`, `level`, `company_id`

**Event Flow:**
```
Badge defined → auto_award rules set
               → Trigger event (challenge complete, CSR attended)
               → Assignment created automatically or manually
```

---

### 2.10 Badge Assignment (`esg.badge.assignment`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `employee_id` | M2O | Yes | `hr.employee` | Recipient |
| `badge_id` | M2O | Yes | `esg.badge` | ON DELETE CASCADE |
| `awarded_date` | Datetime | No | — | Default now |
| `awarded_by` | M2O | No | `res.users` | Who awarded it |
| `reason` | Text | No | — | Justification |
| `source_reference` | Reference | No | — | Polymorphic link to challenge/CSR/participation |

**Constraints:**

```sql
UNIQUE (employee_id, badge_id, awarded_date)
```

**Indexes:** `employee_id`, `badge_id`, `awarded_date`

**Cascade:** `badge_id` → CASCADE

**Event Flow:**
```
Award trigger → Badge Assignment created
               → Notification sent to employee
               → Profile / dashboard updated
```

---

### 2.11 Reward (`esg.reward`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Translated |
| `description` | Text | No | — | |
| `image` | Binary | No | — | Preview image |
| `points_required` | Integer | Yes | — | Cost in ESG points |
| `stock_qty` | Integer | No | — | Default 0 (unlimited if -1) |
| `reward_type` | Selection | Yes | — | gift_voucher / extra_leave / certificate / merchandise / other |
| `active` | Boolean | No | — | Default True |
| `redemption_ids` | O2M | — | `esg.reward.redemption` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Constraints:**

```sql
CHECK (points_required > 0)
```

**Indexes:** `reward_type`, `active`, `points_required`, `company_id`

**Event Flow:**
```
Reward created → Employees browse catalog
               → Employee redeems → stock decremented
               → Point Transaction (spend) created
               → Delivery process initiated
```

---

### 2.12 Reward Redemption (`esg.reward.redemption`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `reward_id` | M2O | Yes | `esg.reward` | ON DELETE CASCADE |
| `employee_id` | M2O | Yes | `hr.employee` | Redeemer |
| `points_spent` | Integer | Yes | — | Snapshot of points at redemption |
| `redemption_date` | Datetime | No | — | Default now |
| `state` | Selection | Yes | — | draft → approved → delivered / cancelled |
| `notes` | Text | No | — | Delivery notes |

**Indexes:** `reward_id`, `employee_id`, `redemption_date`, `state`

**Cascade:** `reward_id` → RESTRICT (prevent deleting reward with active redemptions)

**Event Flow:**
```
Employee redeems → State: draft
                  → Approved → stock decremented
                  → Delivered → fulfillment complete
                  → Cancelled → points refunded via Point Transaction
```

---

### 2.13 Audit (`esg.audit`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Chatter** | `mail.thread`, `mail.activity.mixin` |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Audit title |
| `audit_type` | Selection | Yes | — | internal / external / regulatory |
| `auditor_id` | M2O | No | `hr.employee` | Lead auditor |
| `audit_date` | Date | Yes | — | Default today |
| `scope` | Text | No | — | Scope description |
| `overall_score` | Float | No | — | Computed from issues? |
| `state` | Selection | Yes | — | planned → in_progress → completed |
| `issue_ids` | O2M | — | `esg.compliance.issue` | Inverse |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Indexes:** `audit_type`, `audit_date`, `state`, `company_id`

**Cascade:** `auditor_id` → RESTRICT

**Event Flow:**
```
Audit planned → State: in_progress
               → Issues identified and logged
               → Score calculated → Completed
               → Remediation tracked via Compliance Issues
```

---

### 2.14 Compliance Issue (`esg.compliance.issue`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `name` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `name` | Char | Yes | — | Issue title |
| `issue_type` | Char | No | — | Custom type |
| `severity` | Selection | Yes | — | low / medium / high / critical |
| `description` | Text | No | — | Details |
| `audit_id` | M2O | No | `esg.audit` | ON DELETE CASCADE |
| `assigned_to` | M2O | No | `hr.employee` | Responsible |
| `target_date` | Date | No | — | Resolution deadline |
| `resolved_date` | Date | No | — | Actual resolution |
| `state` | Selection | Yes | — | open → in_progress → resolved → closed |

**Indexes:** `severity`, `state`, `assigned_to`, `audit_id`, `target_date`

**Cascade:** `audit_id` → CASCADE (issues removed with audit)

**Event Flow:**
```
Issue logged → Assigned to employee
             → In progress → Resolved → Closed
             → Escalation if target_date exceeded
```

---

### 2.15 Department ESG Score (`esg.department.score`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `department_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `department_id` | M2O | Yes | `hr.department` | Scored department |
| `score_date` | Date | Yes | — | Snapshot date |
| `period` | Selection | Yes | — | monthly / quarterly / yearly |
| `environmental_score` | Float | No | — | E pillar |
| `social_score` | Float | No | — | S pillar |
| `governance_score` | Float | No | — | G pillar |
| `overall_score` | Float | Computed | **Yes** | Average of 3 pillars |
| `computed` | Boolean | No | — | True if auto-generated |

**Computed Fields:**

| Field | Compute | Stored | Reason |
|---|---|---|---|
| `overall_score` | `avg(env, social, gov)` | **Yes** | Dashboard aggregation |

**Constraints:**

```sql
UNIQUE (department_id, score_date, period)
CHECK (environmental_score BETWEEN 0 AND 100)
CHECK (social_score BETWEEN 0 AND 100)
CHECK (governance_score BETWEEN 0 AND 100)
```

**Indexes:** `department_id`, `score_date`, `period`

**Cascade:** `department_id` → CASCADE

**Event Flow:**
```
Periodic cron job / manual trigger
  → Aggregate carbon records → environmental_score
  → Aggregate CSR participations → social_score
  → Aggregate policy acknowledgements → governance_score
  → overall_score computed and stored
  → Leaderboard and dashboard refreshed
```

---

### 2.16 Point Transaction (`esg.point.transaction`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `employee_id` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `employee_id` | M2O | Yes | `hr.employee` | Point holder |
| `source_type` | Selection | Yes | — | challenge / csr / manual / reward_redemption |
| `reference_id` | Reference | No | — | Polymorphic link to source |
| `points` | Integer | Yes | — | Positive = earn, negative = spend |
| `transaction_date` | Datetime | No | — | Default now |
| `company_id` | M2O | Yes | `res.company` | Multi-company |
| `remarks` | Text | No | — | Context |

**Constraints:**

```sql
CHECK (points != 0)
```

**Indexes:** `employee_id`, `source_type`, `transaction_date`, `company_id`

**Cascade:** `employee_id` → RESTRICT (preserve audit trail)

**Event Flow:**
```
Trigger event (challenge complete, CSR attend, reward redeem)
  → Point Transaction created
  → Employee point balance updated (computed)
  → Dashboard refreshed
```

---

### 2.17 Notification (`esg.notification`)

| Property | Detail |
|---|---|
| **PK** | `id` (serial, auto) |
| **Rec Name** | `subject` |

**Fields:**

| Field | Type | Required | FK / Relation | Notes |
|---|---|---|---|---|
| `employee_id` | M2O | Yes | `hr.employee` | Recipient |
| `notification_type` | Selection | Yes | — | email / in_app / sms / push |
| `subject` | Char | Yes | — | Notification title |
| `body` | Html | No | — | Content |
| `state` | Selection | Yes | — | pending → sent → failed |
| `scheduled_date` | Datetime | No | — | Default now |
| `sent_date` | Datetime | No | — | Actual send time |
| `company_id` | M2O | Yes | `res.company` | Multi-company |

**Indexes:** `employee_id`, `state`, `notification_type`, `scheduled_date`

**Cascade:** `employee_id` → SET NULL (keep record if employee deleted)

**Event Flow:**
```
Trigger (badge awarded, policy published, challenge starts)
  → Notification created (state: pending)
  → Cron / bus sends via selected channel
  → State updated to sent / failed
```

---

## 3. Relationship Summary Table

| # | Model | Relation | Target | Cardinality | On Delete |
|---|---|---|---|---|---|
| 1 | `esg.goal` | M2O | `hr.employee` | assigned_to | SET NULL |
| 2 | `esg.goal` | M2O | `hr.department` | department_id | SET NULL |
| 3 | `esg.goal` | M2O | `esg.goal` (self) | parent_id | RESTRICT |
| 4 | `esg.goal` | M2O | `res.company` | company_id | RESTRICT |
| 5 | `esg.carbon.record` | M2O | `hr.employee` | employee_id | SET NULL |
| 6 | `esg.carbon.record` | M2O | `uom.uom` | uom_id | RESTRICT |
| 7 | `esg.carbon.record` | M2O | `res.company` | company_id | RESTRICT |
| 8 | `esg.csr.activity` | M2O | `hr.employee` | organizer_id | RESTRICT |
| 9 | `esg.csr.activity` | M2O | `res.company` | company_id | RESTRICT |
| 10 | `esg.csr.activity` | O2M | `esg.csr.participation` | participation_ids | CASCADE |
| 11 | `esg.csr.participation` | M2O | `esg.csr.activity` | activity_id | CASCADE |
| 12 | `esg.csr.participation` | M2O | `hr.employee` | employee_id | RESTRICT |
| 13 | `esg.challenge` | O2M | `esg.challenge.participation` | participation_ids | CASCADE |
| 14 | `esg.challenge` | M2O | `res.company` | company_id | RESTRICT |
| 15 | `esg.challenge.participation` | M2O | `esg.challenge` | challenge_id | CASCADE |
| 16 | `esg.challenge.participation` | M2O | `hr.employee` | employee_id | RESTRICT |
| 17 | `esg.policy` | M2O | `hr.department` | department_id | SET NULL |
| 18 | `esg.policy` | M2O | `res.company` | company_id | RESTRICT |
| 19 | `esg.policy` | O2M | `esg.policy.acknowledgement` | acknowledgement_ids | CASCADE |
| 20 | `esg.policy.acknowledgement` | M2O | `esg.policy` | policy_id | CASCADE |
| 21 | `esg.policy.acknowledgement` | M2O | `hr.employee` | employee_id | RESTRICT |
| 22 | `esg.badge` | M2O | `esg.challenge` | challenge_id | SET NULL |
| 23 | `esg.badge` | M2O | `res.company` | company_id | RESTRICT |
| 24 | `esg.badge` | O2M | `esg.badge.assignment` | assignment_ids | CASCADE |
| 25 | `esg.badge.assignment` | M2O | `hr.employee` | employee_id | RESTRICT |
| 26 | `esg.badge.assignment` | M2O | `esg.badge` | badge_id | CASCADE |
| 27 | `esg.badge.assignment` | M2O | `res.users` | awarded_by | SET NULL |
| 28 | `esg.reward` | M2O | `res.company` | company_id | RESTRICT |
| 29 | `esg.reward` | O2M | `esg.reward.redemption` | redemption_ids | CASCADE |
| 30 | `esg.reward.redemption` | M2O | `esg.reward` | reward_id | RESTRICT |
| 31 | `esg.reward.redemption` | M2O | `hr.employee` | employee_id | RESTRICT |
| 32 | `esg.audit` | M2O | `hr.employee` | auditor_id | RESTRICT |
| 33 | `esg.audit` | M2O | `res.company` | company_id | RESTRICT |
| 34 | `esg.audit` | O2M | `esg.compliance.issue` | issue_ids | CASCADE |
| 35 | `esg.compliance.issue` | M2O | `esg.audit` | audit_id | CASCADE |
| 36 | `esg.compliance.issue` | M2O | `hr.employee` | assigned_to | SET NULL |
| 37 | `esg.department.score` | M2O | `hr.department` | department_id | CASCADE |
| 38 | `esg.point.transaction` | M2O | `hr.employee` | employee_id | RESTRICT |
| 39 | `esg.point.transaction` | M2O | `res.company` | company_id | RESTRICT |
| 40 | `esg.notification` | M2O | `hr.employee` | employee_id | SET NULL |
| 41 | `esg.notification` | M2O | `res.company` | company_id | RESTRICT |

---

## 4. Index Recommendations

| Table | Index | Type | Rationale |
|---|---|---|---|
| All tables | `company_id` | B-tree | Multi-company filtering (every query scoped by company) |
| All tables | `state` | B-tree | State-based list filtering |
| `esg.goal` | `assigned_to` | B-tree | Employee goal ownership queries |
| `esg.goal` | `department_id` | B-tree | Department goal rollup |
| `esg.goal` | `goal_type` | B-tree | ESG pillar filtering |
| `esg.carbon.record` | `record_date` | B-tree | Time-series queries, reports |
| `esg.carbon.record` | `source_type` | B-tree | Filter by emission type |
| `esg.carbon.record` | `(employee_id, record_date, source_type)` | **Unique** | Duplicate prevention |
| `esg.csr.activity` | `scheduled_date` | B-tree | Upcoming events queries |
| `esg.csr.activity` | `activity_type` | B-tree | Type-based reporting |
| `esg.csr.participation` | `(activity_id, employee_id)` | **Unique** | Prevent double registration |
| `esg.challenge` | `start_date`, `end_date` | B-tree | Active challenge lookups |
| `esg.challenge.participation` | `(challenge_id, employee_id)` | **Unique** | Prevent double join |
| `esg.challenge.participation` | `completed` | B-tree | Filter completed/incomplete |
| `esg.policy` | `effective_date` | B-tree | Active policy lookups |
| `esg.policy` | `policy_type` | B-tree | Type-based filtering |
| `esg.policy.acknowledgement` | `(policy_id, employee_id)` | **Unique** | Prevent double acknowledge |
| `esg.badge.assignment` | `(employee_id, badge_id, awarded_date)` | **Unique** | Prevent duplicate award |
| `esg.badge.assignment` | `awarded_date` | B-tree | Recent awards queries |
| `esg.reward.redemption` | `redemption_date` | B-tree | Recent redemptions |
| `esg.reward.redemption` | `state` | B-tree | Fulfillment pipeline |
| `esg.audit` | `audit_date` | B-tree | Audit timeline |
| `esg.audit` | `audit_type` | B-tree | Internal/external filters |
| `esg.compliance.issue` | `severity` | B-tree | Critical issue prioritization |
| `esg.compliance.issue` | `assigned_to` | B-tree | Owner workload queries |
| `esg.compliance.issue` | `target_date` | B-tree | Overdue tracking |
| `esg.department.score` | `(department_id, score_date, period)` | **Unique** | Prevent duplicate snapshots |
| `esg.point.transaction` | `employee_id` | B-tree | Point balance queries |
| `esg.point.transaction` | `transaction_date` | B-tree | Ledger timeline |
| `esg.point.transaction` | `source_type` | B-tree | Points-by-source analysis |
| `esg.notification` | `state` | B-tree | Pending notification dispatch |
| `esg.notification` | `scheduled_date` | B-tree | Scheduled dispatch queue |

---

## 5. Cascade Behaviour Summary

| Action | Used On | Rationale |
|---|---|---|
| **CASCADE** | Transaction children (participation, acknowledgement, assignment, redemption, issue) | Child records are meaningless without parent |
| **RESTRICT** | Organizer, auditor, reward-with-redemptions | Prevent accidental data loss with active references |
| **SET NULL** | Optional assignees, awarded_by | Preserve record even if referenced employee/user is deleted |
| **RESTRICT** | `company_id` on all tables | Never orphan records across companies |

---

## 6. Performance Considerations

| Concern | Strategy |
|---|---|
| **Carbon record growth** | Partition by year on `record_date`; archive records > 3 years to `esg.carbon.record.archive` |
| **Point transaction volume** | Index `employee_id` + `transaction_date`; aggregate balance via SQL view (`SELECT SUM(points) ...`) |
| **Department score recomputation** | Run asynchronously via cron (nightly); cache in `esg.department.score` with `computed = True` |
| **Badge assignment checks** | Evaluate auto-award rules via cron (not real-time) for non-critical badges |
| **Notification dispatch** | Process pending notifications in batches via cron; use Odoo's queue job for SMS/push |
| **Chatter overhead** | `mail.thread` on 5 models is acceptable; avoid on high-volume transaction tables (participation, point transaction) |
| **Company scoping** | Always filter by `company_id` in domain; use `_check_company_auto` for consistency |

---

## 7. Odoo ORM Best Practices

| Practice | Application |
|---|---|
| **_rec_name** | Set on every model for dropdown display |
| **_order** | Set on every model for consistent list ordering |
| **_sql_constraints** | Use for unique constraints instead of `_sql_constraints` alternative |
| **`@api.depends`** | Use on all computed fields for correct invalidation |
| **`store=True` on computed fields** | Only when used in group-by, search, or frequent aggregation |
| **`ondelete`** | Explicitly set on every M2O field (never leave default) |
| **`context`/`default` on company_id** | Default to `self.env.company` |
| **`translate=True`** | On name/description fields for multilingual support |
| **`related` fields** | Use for department_id on carbon record (avoids redundant FK) |
| **`_check_company_auto`** | Consider adding to ensure cross-company consistency |
| **`active` field** | Add to Reward, Badge, Policy for soft-delete patterns |
| **Mail threads** | Only on master data (Goal, CSR, Challenge, Policy, Audit) — not on high-volume transaction tables |

---

## 8. Event Flow Diagrams

### 8.1 Challenge → Points → Badge

```
esg.challenge (active)
       │
       ▼
esg.challenge.participation (joined)
       │
       ├── progress_value updated
       │
       ▼
completed = True
       │
       ├──► esg.point.transaction (earn, points +N)
       │
       └──► esg.badge.assignment (if criteria met)
                │
                └──► esg.notification (badge awarded)
```

### 8.2 CSR → Points → Badge

```
esg.csr.activity (completed)
       │
       ▼
esg.csr.participation (attended = True)
       │
       ├──► esg.point.transaction (earn, points +N)
       │
       └──► esg.badge.assignment (if criteria met)
                │
                └──► esg.notification
```

### 8.3 Policy → Acknowledgement

```
esg.policy (active, mandatory)
       │
       ├──► esg.notification (policy published)
       │
       ▼
esg.policy.acknowledgement (signed)
       │
       └──► (if policy version changes → re-acknowledge)
```

### 8.4 Reward Redemption → Points

```
esg.reward (catalog)
       │
       ▼
esg.reward.redemption (state: draft)
       │
       ├──► approved → esg.point.transaction (spend, points -N)
       │               → stock decremented
       │               → state: delivered
       │
       └──► cancelled → no point impact (or refund transaction)
```

### 8.5 Department Score Aggregation

```
Cron (nightly / period-end)
       │
       ├──► esg.carbon.record (avg by dept) → environmental_score
       ├──► esg.csr.participation (count by dept) → social_score
       ├──► esg.policy.acknowledgement (pct by dept) → governance_score
       │
       ▼
esg.department.score (overall_score = avg)
       │
       └──► Dashboard / Leaderboard refresh
```

---

## 9. Odoo Model Mapping Summary

| Model | _name | _inherit | _rec_name |
|---|---|---|---|
| ESG Goal | `esg.goal` | `mail.thread`, `mail.activity.mixin` | `name` |
| Carbon Record | `esg.carbon.record` | — | `record_date` |
| CSR Activity | `esg.csr.activity` | `mail.thread`, `mail.activity.mixin` | `name` |
| CSR Participation | `esg.csr.participation` | — | `employee_id` |
| ESG Challenge | `esg.challenge` | `mail.thread`, `mail.activity.mixin` | `name` |
| Challenge Participation | `esg.challenge.participation` | — | `employee_id` |
| Policy | `esg.policy` | `mail.thread`, `mail.activity.mixin` | `name` |
| Policy Acknowledgement | `esg.policy.acknowledgement` | — | `employee_id` |
| Badge | `esg.badge` | — | `name` |
| Badge Assignment | `esg.badge.assignment` | — | `employee_id` |
| Reward | `esg.reward` | — | `name` |
| Reward Redemption | `esg.reward.redemption` | — | `employee_id` |
| Audit | `esg.audit` | `mail.thread`, `mail.activity.mixin` | `name` |
| Compliance Issue | `esg.compliance.issue` | — | `name` |
| Department Score | `esg.department.score` | — | `department_id` |
| Point Transaction | `esg.point.transaction` | — | `employee_id` |
| Notification | `esg.notification` | — | `subject` |

---

*This ER design serves as the complete blueprint for Step 04 — Odoo Model Implementation. All 17 entities are normalized, indexed for performance, and follow Odoo ORM best practices with explicit cascade behavior, constraints, and event flow documentation.*
