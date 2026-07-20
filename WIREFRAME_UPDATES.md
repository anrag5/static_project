# CBT-SBT Wireframe — Update Log

> **Working file:** `CBT-SBT Wireframe.html`
> **Source of truth:** `uploads/DRD.pdf` (v0.3 draft, 77 pp) + `uploads/Solution.pdf` (v2.4, 19 pp)
> **Intent:** keep the wireframe aligned to the DRD's canonical screen inventory (§6.1, 29 screens) and the Solution Overview workflows.
>
> *This log is the running diff between the wireframe and the DRD. Paste it into Claude chat (or your DRD docx) to keep both sides in sync.*

---

## Reconciliation summary (initial sweep)

DRD §6.1 lists **29 canonical screens**. Current wireframe has **34 screen `<div>`s**. The delta:

### ✅ All 29 DRD screens are present, except one
| Status | Screen ID | Notes |
|---|---|---|
| ❌ **Missing** | `a-landing` | Terminal Home — the device's pre-auth idle screen on the exam terminal. DRD §6.2 specifies it as the first System A screen; wireframe currently starts at `a-login`. |

### ⚠️ Extra screens in the wireframe (not in DRD's 29-screen index)
These are useful as state variants but the DRD models them differently. **Recommendation:** keep as sub-states but cross-reference the DRD's parent screen.

| Wireframe ID | DRD treatment | Recommendation |
|---|---|---|
| `a-examiner-login` | DRD §6.2 says **Examiner uses `a-login`** with "minor copy variations" | Keep the wireframe screen but mark it as a *variant of `a-login`*, not a separate canonical screen. |
| `b-login` | Not listed; DRD has sign-in as a flow off `b-landing` | Keep for clarity; document as the unified sign-in flow target. |
| `b-verify-otp` | DRD folds OTP into `b-signup` as Step 2 | Keep as sub-step; rename to `b-signup-otp` to make hierarchy obvious. *(deferred)* |
| `b-payment-receipt` | DRD models as the *success state* of `b-payment` | Keep as success state; same parent. *(deferred)* |
| `b-pending` | DRD models as the `AwaitingApproval` state of `b-student` | Keep; reposition copy to make it read as a dashboard state, not a separate page. *(deferred)* |

### 🏷️ Naming inconsistency
| Wireframe | DRD §6.1 | Action |
|---|---|---|
| `a-anomaly` | `b-anomaly` (modal "invoked from a-examiner") | Likely a DRD typo — anomaly modal is on System A. **Flag back to spec owner** to confirm; for now wireframe keeps `a-anomaly`. |

---

## Batch log

Each batch lists: screens touched, what was changed, why (DRD reference), and any spec items I'd like the spec owner to confirm.

### Batch 1 — System A: missing terminal home + auth/CBT polish *(in progress)*

**Screens in this batch**
1. `a-landing` — **NEW** Terminal Home (DRD §6.2 first row)
2. `a-login` — add Examiner-mode copy variant (DRD: "minor copy variations"), tighten OTP UX states
3. `a-photo` — add camera-denied / unavailable / poor-quality retake states (DRD states/variants)
4. `a-cbt` — add anti-cheat warning state, autosave indicator, last-5-min timer warning (DRD states/variants)
5. `a-cbt-result` & `a-cbt-result-fail` — tighten copy to match DRD: pass shows SBT slot details; fail shows cooling-period info

**Status:** ✅ **Complete** — see commits below.

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `a-landing` *(NEW)* | Added Terminal Home screen — institute branding, today's session banner, candidate sign-in CTA, separate Examiner sign-in link, helpdesk footer | DRD §6.2 a-landing, AUTH-07 |
| 2 | Nav registry | Wired `a-landing` into `screens.a[]`, `SCREEN_META`, and pre-pended it as step 0 in the `studentA` and `examiner` journeys | — |
| 3 | `a-cbt` | **Fixed question count: 40 → 100** (DRD/Solution Overview both specify 100-question CBT) | Solution Overview §3, DRD CBT-04 |
| 4 | `a-cbt` | Replaced subject ("Anatomy / Medium / +4/–1") with DRD's actual taxonomy: Competency Category + Difficulty tags | DRD CBT-02 |
| 5 | `a-cbt` | Added **Mark for Review** as a separate state (purple) — distinct from Skip; updated nav grid legend; added matching `.q-num.review` style | DRD §6.2 a-cbt key UI elements |
| 6 | `a-cbt` | Replaced "Tab-switch: 0 detected" with structured anti-cheat counter `0 / 5 violations` + auto-submit rules note (5 violations, timer expiry, autosave 10s, 30-min resume window) | DRD §6.2 a-cbt states/variants, CBT-06/07/08 |
| 7 | `a-cbt-result` | Replaced generic "schedule sent to email" with a concrete 3-column **SBT slot details** block: next exam day, slot time, rooms, skills count | DRD §6.2 a-cbt-result "SBT slot details" |
| 8 | `a-cbt-result` | Replaced "Finish" CTA with **Sign out + auto-sign-out 30s** timer, per DRD primary action spec | DRD §6.2 a-cbt-result primary actions |

#### What I did *not* change (yet)
- `a-photo` — Camera-denied / unavailable / poor-quality retake states (DRD lists them; deferred to Batch 2 where I'll add a state-switcher pattern usable across multiple screens).
- `a-cbt-result-fail` — copy review pending answer to **Q4** (cooling-period length).
- `a-login` examiner-mode copy variant — deferred until we decide Q2 (merge `a-examiner-login` into `a-login`, or keep separate).

---

### Batch 2 — System A polish: states, copy, hardware spec alignment

**Status:** ✅ **Complete**

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `a-photo` | Added a **State Preview switcher** (4 toggles in the page header): Default · Camera denied · Unavailable · Poor quality. Each switches the camera-box visual, banner copy, and action-row buttons to the documented variant. Reviewers can flip through states without separate pages. | DRD §6.2 a-photo states/variants |
| 2 | `a-cbt-result-fail` | Replaced "DID NOT CLEAR" with empathetic copy ("Thank you for attempting today.") per DRD spec. Added a structured **3-column re-appear block**: cooling period (`~6 weeks [OPEN]`), next cycle, retake fee. Added auto-sign-out CTA. | DRD §6.2 a-cbt-result-fail key UI / primary actions |
| 3 | `a-room-detail` | **Camera count 4 → 5** to match DRD/Solution-Overview ("4–5 cameras per room"). Restructured grid: 1 focused (large) + 4 thumbnails. Added **per-feed PiP / Mute / Fullscreen** controls on the focused feed and a header PiP/Fullscreen toolbar — both called out in DRD §6.2 primary actions. | DRD §6.2 a-room-detail; Solution Overview §5.9 |
| 4 | `a-room-detail` | Pre-session check "4 cameras" → "5 cameras" — consistency | — |
| 5 | `a-anomaly` | Verified screen already reads as a flag-form path (Cancel returns to room-detail). No structural change pending naming confirmation (**Q1**). | DRD §6.1 b-anomaly note |

#### Cooling-period note
Wireframe currently shows **~6 weeks** as a placeholder, badged `[OPEN]` (using the DRD's own convention). Replace once the spec owner confirms.

---

### Batch 3 — System B: student dashboard state spectrum

**Status:** ✅ **Complete** (focused on the single highest-value change)

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `b-student` | Added a **12-state preview switcher** below the page-head. Each pill swaps the top hero card and page-sub label to the documented state's copy and CTAs. States covered: PendingPayment, AwaitingRegistration, AwaitingApproval, InfoRequested *(opens b-student-rejected for full detail)*, Approved, Scheduled, AdmitCardIssued *(default)*, SBTEligible, Certified, CertReleased, NotCertified, Withdrawn. Each hero has tone (blue/amber/green/red/purple/gray), icon, title, contextual body, and 1–2 CTAs. | DRD §6.2 b-student states/variants — all 12 |
| 2 | `b-student` init | Wired `setStudentState('AdmitCardIssued')` into the `show()` function so the screen renders the default state correctly on every navigation. Also auto-resets `a-photo` state preview. | — |

#### Why batched alone
Reconciling **12 distinct states** for `b-student` is the single biggest spec-vs-wireframe gap in System B. The previous wireframe showed one composite "post-CBT / mid-SBT" view with a single tucked-away link to the InfoRequested branch. Now reviewers can step through every documented state from one screen — matches DRD's state-machine view of the Candidate Journey.

#### Deferred to Batch 4
Smaller polish items from the original Batch-3 plan:
- `b-signup` + `b-verify-otp` consolidation (the step indicator already exists; deferred to confirm Q2-style decision on whether to merge OTP into a single signup flow page)
- `b-payment` + `b-payment-receipt` consolidation (DRD treats receipt as the success state)
- `b-form` STU-04 document upload checklist verification (sizes/formats/preview)
- `b-cert` re-read against DRD §6.3 (verification link, public verify URL)

---

### Batch 4 — Exam Controller polish (5 screens)

**Status:** ✅ **Complete**

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `b-approvals` | Added a **templated reason picker** (optgroup'd dropdown with Approve / Request info / Reject reasons) above the action buttons. Added a "decision is emailed + SMS-notified, audit-logged" microcopy line. | DRD §6.2 b-approvals — "Templated reason picker" |
| 2 | `b-reevaluation` | Added **templated decline reasons** (5 standard options) and a **"Route to" dropdown** that pre-selects the original Final Reviewer per DRD ("auto-selects original Final Reviewer"). | DRD §6.2 b-reevaluation primary actions |
| 3 | `b-batches` | Re-labelled status badges to match DRD's batch lifecycle vocabulary (Planning · Active · In Progress · Scoring Complete · Completed · Closed). Added a one-line **lifecycle reference legend** under the table showing all 10 documented states. Added a **"Closed"** row example. | DRD §6.2 b-batches — 10 states/variants |
| 4 | `b-batches` | Detail card: added **"Add candidates" (pre-release)** affordance to the action row (DRD CTRL-04 calls this out). Added **"Append entry"** button next to the operations log title — the log is append-only per DRD, but the affordance was missing. | DRD §6.2 b-batches primary actions |
| 5 | `b-controller-dash` | Added a small **"Active exam day · live metrics"** status pill in the page actions, indicating which DRD state the dashboard is in (Quiet vs Active). | DRD §6.2 b-controller-dash states/variants |

#### Not changed
- `b-certificate-release` — already covers all DRD-spec elements (Generated/On Hold/Released tiles, Ready list, On Hold list with reason, Recently Released log, individual + bulk release buttons). No edits needed.

---

### Batch 5 — Admin + Assessor + Final Reviewer polish (5 screens)

**Status:** ✅ **Complete**

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `b-eval-dash` | Added **Pending / In Progress / Completed tabs** above the table (DRD §6.2 calls this out explicitly). Added a **per-row SLA countdown column** with red/amber/grey thresholds and a footer note ("SLA: 48 h, red < 24 h, amber < 48 h, email reminder 12 h before breach"). Added Skill + Sort filters in the tab row. | DRD §6.2 b-eval-dash key UI / SLA |
| 2 | `b-eval-review` | Replaced the single "1.0x" label with a **5-speed pill toggle** (0.5× · 0.75× · 1.0× · 1.5× · 2.0×) and added **frame-step buttons** (chevron-left/right) to the playback control row. Added a **"Draft auto-saved 18 s ago"** indicator + explicit "Save draft" button, and a microcopy line: "Submitting locks this score from further Assessor edit". | DRD §6.2 b-eval-review playback controls + autosave (30 s per spec) + submit-lock |
| 3 | `b-final` | Replaced the static "Auto-scoring mode" badge with an **Auto/Manual mode pill toggle** in page actions, reflecting the two modes set per Nursing Role by Admin. | DRD §6.2 b-final states (Auto / Manual / Re-evaluation re-check / Locked) |
| 4 | `b-admin` | **Major restructure** — removed "Pending Sign-up Approvals" card (DRD: now Controller territory, "Light Controller policy"). Replaced with an 8-card **Quick Action grid** into setup areas (Nursing Roles · Skills · Question Bank · Paper Composition · Room mapping · Final Reviewers · Scoring config · Notification templates), each linking to `b-setup`. Updated stat tiles to admin-relevant metrics (Total Users · Master Data Items · Active Cycle · Audit Events). Replaced "Review pending approvals" CTA with "Open Admin Setup". Added clarifying microcopy that approvals belong to the Exam Controller. | DRD §6.2 b-admin key UI / role boundary alignment |
| 5 | `b-setup` | Added missing sidebar entries per DRD §6.2 b-setup tab list: **OSCE Templates**, **Notification Templates** (separated from Scoring), **User Management**. Renamed "Scoring & Notifications" → **"Scoring Configuration"**. | DRD §6.2 b-setup tab list |

---

### Batch 6 — Closeout: Student-side pre-auth + certificate verification

**Status:** ✅ **Complete** (final batch)

#### Changes made

| # | Screen | Change | Spec ref |
|---|---|---|---|
| 1 | `b-cert` | **Replaced the placeholder "About this certificate" card** with a proper **Verify-this-certificate block**: mock QR code, monospace verification URL with copy button, certificate ID, issuer, issue date, and digital-signature status (with `[OPEN]` tag for DSC choice). Added a separate updated "About" card explaining auto-generation + lock + release flow. | DRD §6.3 b-cert — "verification link" / Solution Overview §8 (DSC) |
| 2 | `b-form` | Verified Section F **already covers DRD STU-04** spec (JPG / PNG / PDF · Max 5 MB per file). No edits needed. | DRD STU-04 |
| 3 | `b-signup` / `b-verify-otp` / `b-payment` / `b-payment-receipt` | Verified the **step-indicator** pattern at the top of each screen already communicates that these are sub-steps of the unified sign-up flow. DRD's "fold into b-signup" framing is achieved structurally via the step-indicator rather than removing the screens. **No edits needed** — the screens are intentionally separate URLs for review-mode browsing. | DRD §6.3 b-signup states/variants |
| 4 | `b-landing` | Re-read against DRD §6.3 — covers hero, programmes, fees implied via Apply CTA, eligibility/process via the 3 feature cards, sign-in link. **No edits needed**. | DRD §6.3 b-landing |
| 5 | `b-notifications` & `b-admit` | Re-read against DRD §6.3 — both cover their spec adequately (notification timeline, admit-card preview + PDF download with reporting time + required documents). **No edits needed**. | DRD §6.3 |

---

## Final state — coverage map

All **29 DRD §6.1 screens** are now present, named per spec, and aligned to their mini-specs:

| System | Screens covered |
|---|---|
| **System A** (8) | `a-landing` *(NEW)* · `a-login` · `a-photo` · `a-cbt` · `a-cbt-result` · `a-cbt-result-fail` · `a-examiner` · `a-room-detail` · *plus* `a-anomaly` modal & `a-examiner-login` variant |
| **System B** (21) | `b-landing` · `b-signup` · `b-payment` · `b-form` · `b-student` · `b-student-rejected` · `b-admit` · `b-notifications` · `b-cert` · `b-eval-dash` · `b-eval-review` · `b-final` · `b-controller-dash` · `b-approvals` · `b-batches` · `b-reevaluation` · `b-certificate-release` · `b-admin` · `b-setup` · `b-reports` · *plus* `b-login`, `b-verify-otp`, `b-payment-receipt`, `b-pending` as sub-step screens |

## Open spec questions — final list to confirm with Jhpiego

| # | Question | Where it surfaces |
|---|---|---|
| Q1 | DRD §6.1 lists the anomaly modal as `b-anomaly` but it is invoked from `a-examiner` (System A). Confirm correct ID — likely should be `a-anomaly`. | Naming alignment |
| Q2 | Should `a-examiner-login` be merged into `a-login` with role detection? DRD §6.2 implies merged with "minor copy variations". | Auth architecture |
| Q3 | On CBT pass, are SBT slots allocated at that moment, or already assigned in the batch? | CBT-09 |
| Q4 | CBT-fail cooling-period length? Wireframe currently shows "~6 weeks [OPEN]". | Re-appear policy |
| Q5 | Final-score Auto formula? Wireframe currently illustrates `30% CBT + 70% SBT avg` (or `40/60` for CHO) — both badged `[OPEN]`. | Solution Overview §8 OPEN-1 |
| Q6 | Digital signature approach for certificate PDFs — self-signed / DSC / none? | Solution Overview §8 OPEN-5 |
| Q7 | CBT pass threshold — single across roles, or per-role? Currently shown per-role (60% default, 55% for CHO, 65% for NICU). | Solution Overview §8 OPEN-2 |
| Q8 | Payment gateway choice (Razorpay / PayU / Cashfree). | Solution Overview §8 OPEN-3 |
| Q9 | SMS / WhatsApp provider choice (Gupshup / MSG91 / Twilio / direct Meta). | Solution Overview §8 OPEN-4 |

---

*End of update log. Wireframe is now aligned to DRD v0.3 draft. Re-run the reconciliation if the DRD advances to v0.4+.*

---

## Follow-up — Assessor scoring panel format

User-driven change (post-Batch 6): replaced the 3-level scoring (0/1/2) on `b-eval-review` with a **binary 1/0 OSCE format** matching the reference screenshot.

#### Changes
- **New `.osce-*` component family** added to the stylesheet (osce-head, osce-crit, osce-row, osce-btn pass/fail, osce-summary, osce-sig, osce-actions, etc.)
- **`b-eval-review` scoring panel fully rewritten**:
  - Green-bordered header card with checklist icon, skill title, sub-line, and running-score pill (`14 / 16`)
  - Cream **Scoring criteria** box explaining the 1 = adequate / 0 = not adequate rubric
  - All-caps gray **section headers** ("EQUIPMENT CHECK (ITEM 1)", "PROCEDURE (ITEMS 1–23)")
  - Each row: number · description (+ italic detail or note bubble) · two large **pass (green ✓) / fail (red ✗) buttons**, each with selected and inactive states
  - Footer with 3-cell **summary** (Score · Failed · Pending), **running total** bar, **Evaluator's signature** card (Dr. Kavita Nair · digitally signed · IP logged), then 3 stacked buttons: **Save Draft · Submit Evaluation · Flag for Review**
- Sample skill switched from Urinary Catheterisation to **Oral Temperature Monitoring** (matches the screenshot)
- Updated video player watermark from `SK-ICU-03` → `SK-ICU-09` and rewrote the Examiner anomaly note (hand-hygiene skip @ 06:42) to stay consistent with the new skill context

#### Spec note to flag for DRD owner
DRD §6.2 doesn't lock the OSCE scoring scale (0–2 vs 1/0). The new binary rubric is aligned with the institute's standard OSCE checklist format shown in the reference screenshot. **Confirm with Jhpiego**: which scale ships to production? *(Add as Q10 to the open-questions list.)*

---

## Follow-up #2 — OSCE scale locked to binary 0 / 1 across the platform

User-confirmed: **OSCE scale = 0 / 1 only** (no 0–2). Cascaded the change across every screen that previously implied a `/100` per-skill score.

#### Screens updated
| Screen | What changed |
|---|---|
| `b-final` | Per-Skill SBT table column "Score" → **Checkpoints (X / Y) + %** (e.g. `22 / 25 · 88.0%`). Added subhead "Binary 0 / 1 per checkpoint · rolled up per skill". Total row: `142 / 171 · 82.9%`. SBT Avg stat tile: `82.4` → `82.9%`. Auto-computed final: `80.4 / 100` → `81.4%` with formula label updated to "30% CBT + 70% SBT (avg of per-skill checkpoint %)". |
| `b-student` "My Examinations" | SBT row score `82 / 100` → `16 / 18 · 88.9%` |
| `b-reevaluation` | Pending requests' Original column rewritten with checkpoint counts + %; Selected request: `Wound Dressing · 13 / 18 checkpoints · 72.2% · Pass threshold 60%`; Recent Decisions table fully converted (e.g. `Rescored: 17 / 23 · 73.9%`, `Upheld at 15 / 27`) |
| `b-certificate-release` | All final scores `XX.X / 100` → `XX.X%` (Ready-for-release list + Recently Released log) |
| `b-cert` | Overall printed score `79 / 100` → `79%` |
| `b-setup` Scoring Configuration | New **blue info card at the top**: "OSCE rubric is binary 0 / 1 per checkpoint — locked across all roles. Each Skill rolls up to a percentage (passed checkpoints ÷ total). Auto-mode formulas combine the CBT % with the SBT-average %." |

#### Untouched on purpose
- **CBT score `78 / 100`** stays as-is — CBT is a 100-question MCQ paper, the score is inherently 0–100.
- **Pass thresholds** (`60`, `65`, `55` per role) stay as percentages — they apply to CBT and to the SBT roll-up percentage.

#### Net effect
The scoring vocabulary is now consistent end-to-end:
- **Per-checkpoint** = binary 1 / 0 (OSCE rubric)
- **Per-skill** = checkpoint count (`X / Y`) with percentage
- **Per-candidate final** = percentage (rolled up via Auto formula or set manually)
- **CBT** = `score / 100` (out of 100 MCQs)

**Q10 from the previous follow-up is now resolved** — OSCE scale confirmed by user as binary 0 / 1. Remove or leave as a "decided" note when syncing with the DRD.

---

## Follow-up #3 — Admin Setup split into multi-page tabs + new Platform Settings section

User request: break Admin Setup into separate pages and add a dedicated Platform Settings section.

#### Architecture change
`b-setup` was a single long-scroll page with 8 sections. It is now a **tabbed multi-page workspace** — the sidebar is grouped, and each section is its own focused pane with a unique title + sub.

#### New sidebar structure (grouped)
| Group | Tabs |
|---|---|
| **Taxonomy** | Nursing Roles · Skill Categories · Skills · OSCE Templates *(new content)* |
| **CBT Setup** | Question Bank · Paper Composition |
| **SBT Setup** | Room ↔ Skill Mapping |
| **Scoring** | Scoring Configuration · Final Reviewers |
| **Communications** | Notification Templates *(new content)* |
| **Access** | User Management *(lifted from b-admin)* |
| **System** | **Platform Settings** *(NEW)* |

#### New panes built from scratch
- **OSCE Templates** — template picker + editor (skill code, total checkpoints, pass threshold, sections, items, version history, "Preview as Assessor")
- **Notification Templates** — left rail of 11 templates, right pane is channel toggles + Subject + Body editor with merge-tag reference (`{{candidate_name}}`, `{{otp}}`)
- **User Management** — lifted from `b-admin`, plus 4 new stat tiles
- **Platform Settings (NEW)** — 8 cards: Branding & Identity · Security & Sessions · Examination Defaults · Recording & Storage · Cameras & Network · Integrations · Time/Locale/Audit · About

#### Side effects
- `b-admin` quick-action grid: all 8 cards now deep-link to the correct setup tab + new 9th card for Platform Settings
- `b-admin` User Management card → replaced with a pointer card
- New `setSetupTab(name)` JS + `setup-pane` CSS pattern
- Default pane on `b-setup` entry: **Nursing Roles**
- `b-setup` flagged with `bespokeSidebar: true` so the chrome doesn't replace its custom 12-tab sidebar with the role-driven 4-item nav (bug caught by verifier, fixed)
- Added "← Back to Admin Console" shortcut at top of bespoke sidebar

---

## Follow-up #4 — Sign-up policy, exam fees, new Audit & Logs page

User request: (a) auto-vs-manual approval toggle + exam fee in Platform Settings, (b) a dedicated Audit & Logs menu item in admin.

#### Platform Settings — new "Sign-up & Fees" card (top of the panel)
| Setting | Notes |
|---|---|
| Application approval mode | **Manual (Controller reviews)** *(default)* / **Auto-approve on payment** |
| Document verification | Photo ID + Qualification + Photo (status badge, manual mode) |
| Approval SLA | Controller target response time (manual mode only) |
| Default examination fee | ₹4,779 — overrides per-role fee (with deep-link to Nursing Roles) |
| GST applied | 18% (or 0 to disable) |
| Refund policy | Non-refundable / Refundable if withdrawn >14 d / Refundable minus processing |
| Retake fee policy | Full fee / 50% discount / Free retake (one cycle) |
| Cycle transfer policy | One transfer in same year / Not permitted / Unlimited |

#### Nursing Roles table — new Fee column
Each role now shows its own fee (₹4,779 / ₹5,499 / ₹3,499 etc.), with a footer note explaining per-role overrides the platform default. Inline link back to Platform Settings → Sign-up & Fees.

#### New screen: `b-audit` — Audit & Activity Logs
Dedicated admin page lifted out of the old inline "Audit Log Explorer" card on `b-admin`. Now has:
- **4 stat tiles** — Events today · Configuration changes · Failed sign-ins · Retention
- **Saved views** sidebar (Admin config changes, Failed sign-ins, Score overrides, Self-review events, Certificate releases, Recording disposals, Backups)
- **Active alert rules** card — 6 rules each with channel and status
- **Event log table** with 7 filters and 12 sample rows covering all 11 event categories
- **Row highlighting** for Configuration (cream), Failed auth (red-tinted), Override (purple), Self-review (purple)
- **"What gets logged"** reference card listing all 9 event categories

Wired into `screens.b[]`, `SCREEN_META`, `ROLE_NAV.admin` (between Setup and Reports), and the `admin` journey as step 4. `b-admin` Audit Log Explorer card replaced with a small pointer card.

#### Spec questions opened
| # | Question |
|---|---|
| Q11 | Confirm default for application approval mode — Manual or Auto? |
| Q12 | Confirm exam fee values per Nursing Role; confirm whether GST applies in Karnataka for an institute-issued examination fee |
| Q13 | Refund / retake / cycle-transfer policy — Jhpiego to confirm the chosen options |
| Q14 | Audit log retention — confirm 90 d is the minimum acceptable for compliance |

---

## Follow-up #5 — Real camera hardware + rich per-room editor

User clarified: each SBT room has **exactly 4 cameras** with specific makes/models, and the Room ↔ Skill Mapping pane needs richer detail (camera setup, room size, items in room, building location).

#### Camera hardware lock-in
| # | Position | Make · Model | Purpose |
|---|---|---|---|
| CAM-1 | Left overhead bullet | **CP Plus · CP-UNC-TA21L3C-LQ** | Patient + procedure wide angle |
| CAM-2 | Right overhead bullet | **CP Plus · CP-UNC-TA21L3C-LQ** | Mirror angle for sterile field |
| CAM-3 | Ceiling fisheye | **TP-Link · Top-S655i** (360° IR fisheye) | Whole-room context / spatial awareness |
| CAM-4 | Front desk (student-facing) | **Sony · ZV-1F** | Hand tracking · procedural detail |

#### `b-setup` → Room ↔ Skill Mapping — rewritten as list-detail editor
Left rail: 8 rooms with code (R-01..R-08), local name (e.g. "Block C · Lab 1"), default skill. Right pane has 5 cards:

1. **Identity & Location** — Room code · Local name · Display name · Building/Block · Floor · Wing · Floor area (m²) · Capacity · Network point (switch + port) · Access & notes
2. **Camera Setup (4 streams)** — full table with #, position, make+model, purpose, RTSP stream URL, resolution/FPS, status badge. Toolbar: re-scan ONVIF, test snapshots
3. **Skill Mapping** — default skill picker, recording duration cap, audio capture toggle, "also eligible for" chip list
4. **Equipment Inventory** — 12 items (patient bed, IV stands, sterile trolley, mannequins, vital monitor, crash cart, wash basin, wall oxygen, suction, sharps bin, exam light, consumables shelf) with qty, type, last-verified date, status badge. Pre-session checklist button.
5. **Action row** — Retire room / Duplicate / Save

Compact informational banner at the bottom of the left rail: *"Each room has 4 cameras: 2 bullet (CP Plus), 1 fisheye 360° (TP-Link), 1 hand-tracking front (Sony)."*

#### Cascading updates
- `a-room-detail` (Examiner view): grid rebuilt — focused = CAM-1 CP Plus (left overhead), thumbnails = CAM-2 CP Plus (right) · CAM-3 TP-Link 360° (square aspect, teal dot icon to signal fisheye) · CAM-4 Sony hand-track. Footer: *"4 streams active · 2 CP Plus bullet + 1 TP-Link fisheye + 1 Sony front"*. Pre-session check: *"4 cameras detected & aligned (CP Plus ×2, TP-Link 360°, Sony front)"*
- `a-examiner` system-health tile: **Cameras Online 17 / 17 → 16 / 16** (4 rooms × 4 cameras)
- Platform Settings → Cameras & Network: **Total streams 36 → 32** (8 rooms × 4)
- New JS helper `selectRoom(code)` + `.room-list-item.active` CSS so the room picker visually responds to clicks

#### Spec note
The DRD currently says "4–5 IP cameras per room" / "up to 45 concurrent streams". User has clarified the production setup is **exactly 4 per room (8 rooms × 4 = 32 streams)**, with the specific make/model breakdown above. **Update DRD §3 (Platform at a Glance) and Solution Overview §5.9** to reflect this lock-in.

---

User request: (a) auto-vs-manual approval toggle + exam fee in Platform Settings, (b) a dedicated Audit & Logs menu item in admin.

#### Platform Settings — new "Sign-up & Fees" card (top of the panel)
| Setting | Notes |
|---|---|
| Application approval mode | **Manual (Controller reviews)** *(default)* / **Auto-approve on payment** |
| Document verification | Photo ID + Qualification + Photo (status badge, manual mode) |
| Approval SLA | Controller target response time (manual mode only) |
| Default examination fee | ₹4,779 — overrides per-role fee (with deep-link to Nursing Roles) |
| GST applied | 18% (or 0 to disable) |
| Refund policy | Non-refundable / Refundable if withdrawn >14 d / Refundable minus processing |
| Retake fee policy | Full fee / 50% discount / Free retake (one cycle) |
| Cycle transfer policy | One transfer in same year / Not permitted / Unlimited |

#### Nursing Roles table — new Fee column
Each role now shows its own fee (₹4,779 / ₹5,499 / ₹3,499 etc.), with a footer note explaining per-role overrides the platform default. Inline link back to Platform Settings → Sign-up & Fees.

#### New screen: `b-audit` — Audit & Activity Logs
Dedicated admin page lifted out of the old inline "Audit Log Explorer" card on `b-admin`. Now has:
- **4 stat tiles** — Events today · Configuration changes · Failed sign-ins · Retention
- **Saved views** sidebar (Admin config changes, Failed sign-ins, Score overrides, Self-review events, Certificate releases, Recording disposals, Backups)
- **Active alert rules** card — 6 rules (Failed sign-ins >5/hour, Score override, Config change, Camera offline, Storage low, Backup failure) each with channel and status
- **Event log table** with 7 filters (event type, source A/B, actor, date, search) and 12 sample rows covering all 11 event categories
- **Row highlighting** for Configuration (cream), Failed auth (red-tinted), Override (purple), Self-review (purple)
- **"What gets logged"** reference card listing all 9 event categories
- Footer notes: "Logs immutable · cryptographically chained · 90-day retention"

#### Registrations
- Added to `screens.b[]`
- Added to `SCREEN_META` as `{ sys: 'b', role: 'admin' }`
- Added to `ROLE_NAV.admin` between Setup and Reports — **all admin screens now show "Audit & Logs" in the sidebar automatically** (via the chrome's auto-sidebar)
- Added to the `admin` journey as step 4

#### `b-admin` cleanup
- The old inline "Audit Log Explorer" card (huge table inside the dashboard) is replaced with a small **pointer card** showing the events-today count and an "Open Audit Log" button.

#### Spec questions opened
| # | Question |
|---|---|
| Q11 | Confirm default for application approval mode — Manual or Auto? |
| Q12 | Confirm exam fee values per Nursing Role; confirm whether GST applies in Karnataka for an institute-issued examination fee |
| Q13 | Refund / retake / cycle-transfer policy — Jhpiego to confirm the chosen options |
| Q14 | Audit log retention can be set in Platform Settings — confirm 90 d is the minimum acceptable for compliance (IT Rules 2011 recommends at least this) |

---

User request: break Admin Setup into separate pages and add a dedicated Platform Settings section.

#### Architecture change
`b-setup` was a single long-scroll page with 8 sections. It is now a **tabbed multi-page workspace** — the sidebar is grouped, and each section is its own focused pane with a unique title + sub.

#### New sidebar structure (grouped)
| Group | Tabs |
|---|---|
| **Taxonomy** | Nursing Roles · Skill Categories · Skills · OSCE Templates *(new content)* |
| **CBT Setup** | Question Bank · Paper Composition |
| **SBT Setup** | Room ↔ Skill Mapping |
| **Scoring** | Scoring Configuration · Final Reviewers |
| **Communications** | Notification Templates *(new content)* |
| **Access** | User Management *(lifted from b-admin)* |
| **System** | **Platform Settings** *(NEW)* |

#### New panes built from scratch

**OSCE Templates** — left rail of templates, right pane is the editor for the active one: skill code, total checkpoints (read-only), pass threshold %, section-grouped editable checkpoints with delete + add affordances, version history button, "Preview as Assessor" button, Save (creates new version).

**Notification Templates** — left rail of 11 platform templates (Sign-up OTP, Payment Receipt, Approval, Info Requested, Rejection, Admit Card, CBT Result Pass/Fail, Re-evaluation Decision, Certificate Released, SLA Breach), right pane shows channel toggles (Email / SMS / WhatsApp), Subject, Body editor with merge-tag reference (`{{candidate_name}}`, `{{otp}}` etc.) and "Send test to myself" affordance.

**User Management** — lifted from `b-admin` (where DRD §6.2 doesn't actually put it). 4 new stat tiles (Total Users · Active Assessors · On-site Examiners · Pending Onboarding). Includes Exam Controller in the user table now.

**Platform Settings (NEW)** — 8 cards covering:
- **Branding & Identity** (institute name, partner, logos, helpdesk)
- **Security & Sessions** (password policy, idle timeout, lockout, 2FA, IP allowlist)
- **Examination Defaults** (CBT paper size locked at 100, duration, autosave, resume window, anti-cheat threshold, **cooling-period as `[OPEN]`**, Assessor SLA, re-evaluation window)
- **Recording & Storage** (retention 90 days, storage path, available space, watermark template, resolution, backup schedule)
- **Cameras & Network** (ONVIF Profile S+T, vendor SDK, rooms/streams, health-check interval, anomaly auto-flag = human-only per DRD §1.3)
- **Integrations** (Payment / SMS / WhatsApp / Email / Sender ID / DSC — all carry `[OPEN]` tags where Jhpiego hasn't decided yet)
- **Time, Locale & Audit** (NTP source, timezone, currency/date format, audit retention, last backup)
- **About this deployment** (version, build, DB, compliance posture, support contract)

#### Other changes that fell out of this
- `b-admin` quick-action grid: all 8 cards now **deep-link to the correct setup tab** via `setSetupTab(name)` (e.g. clicking "Question Bank" lands you directly in that tab, not on the default). New 9th card added: **Platform Settings**.
- `b-admin` User Management card (previously a full table in the dashboard) → replaced with a small "moved to Setup → User Management" pointer card with a quick-jump button.
- New `setSetupTab(name)` JS function + `SETUP_TAB_META` table + `setup-pane` CSS pattern.
- Default pane on `b-setup` entry: **Nursing Roles** (set in the `show()` initialiser).

#### Net effect for the Administrator role
- One **focused page per concern** instead of a scrolling encyclopedia
- Clear grouping makes the configuration surface area legible at a glance
- Platform-level controls (security, integrations, time) now have a proper home — they were previously implicit
- Every `[OPEN]` decision the spec is still waiting on (cooling period, payment gateway, SMS/WhatsApp providers, DSC choice) surfaces visibly in Platform Settings with the same `[OPEN]` badge style used in other DRD-driven UI

---

## Spec questions to confirm with Jhpiego / spec owner

Compiled as I work — please review these alongside Appendix A's `OPEN-1…5` items in the DRD.

| # | Question | Source |
|---|---|---|
| Q1 | DRD §6.1 lists the anomaly modal as `b-anomaly` but it is invoked from `a-examiner` (System A). Confirm correct ID — likely should be `a-anomaly`. | Naming alignment |
| Q2 | Should `a-examiner-login` remain a separate URL/screen, or be merged into `a-login` with role detection? DRD §6.2 implies merged. | Auth architecture |
| Q3 | DRD §6.2 says `a-cbt-result` (pass) shows "SBT slot details" — confirm whether SBT slot is allocated at this moment, or just shows the slot already assigned in the batch. | CBT-09 |
| Q4 | "Cooling period" on `a-cbt-result-fail` — what is the period length? (Wireframe currently says next cycle generally.) | Re-appear policy |
