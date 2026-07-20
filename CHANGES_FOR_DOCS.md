# Wireframe Change Log — for Docs Sync

> **Working file:** `CBT-SBT Wireframe.html`
> **Purpose:** running list of changes made in this session, written so they can be pasted into the Claude doc chat to update the DRD / Solution Overview.
> **Session start:** 29 May 2026

Each entry notes: **what changed**, **where** (screen / element), **why**, and **doc impact** (which spec section to update, if any).

---

## ✅ Applied changes

### 1. OSCE Template Editor — real Jhpiego 23-step checklist
- **Where:** `b-setup` → OSCE Templates pane → "Oral Temperature Monitoring" Template Editor (`SK-ICU-09`).
- **What changed:**
  - Replaced placeholder checkpoint text with the **actual 23 Jhpiego steps** (Vital Signs · Oral Temperature Monitoring using Mercury Glass Thermometer). All 23 now shown, numbered, with detail lines on step 4 (patient identifiers) and step 8 (the three pre-reading questions).
  - Added the **equipment preamble** as a non-scored section ("Equipment · verified at station setup · Not scored"): Thermometer (mercury glass), Cotton balls with disinfectant, Watch with second hand or indicator, Hand sanitiser.
  - Added an explicit **binary 0/1 scoring-criteria box** with the three conditions: `1` = performs adequately & completely; `0` = attempts but inadequate/incomplete; `0` = does not attempt / fails to consider.
- **Why:** demo-fidelity — DRD Appendix B.1 was updated to Jhpiego's reference OSCE checklist. Format was already binary 0/1, so no structural UI change — just real content.
- **Doc impact:** none beyond confirming Appendix B.1 matches. Format unchanged.

### 2. Audit & Logs — softened security-guarantee wording
- **Where:** `b-audit` event-log footer (and any audit-log descriptions).
- **What changed:** "Logs are immutable · **cryptographically chained** · 90-day retention" → "Logs are **write-once, append-only · tamper-evident** · 90-day retention". No hash column existed in the audit table, so nothing else to remove.
- **Why:** the "cryptographically chained" phrasing claimed a stronger guarantee than v1.0 actually delivers.
- **Doc impact:** Solution Overview — replace "cryptographically chained" with "tamper-evident / write-once, append-only" wherever audit logs are described. Substance unchanged (9 event categories, 90-day default retention configurable to 7 years, saved views, alert rules).
- **Note:** the remaining "Logs immutable" mentions (on `b-admin` stat tile and `b-audit` page-sub) were left as-is — "immutable" reads as the write-once/append-only guarantee being kept, not the cryptographic claim being softened. Flag if you want those reworded too.

### 3. Examiner entry point — journey starts at Examiner Sign-in
- **Where:** `journeys.examiner` (JS journey definition); affects the Examiner role walkthrough.
- **What changed:** removed the **Terminal Home (`a-landing`)** step from the Examiner journey. The journey now starts directly at **Examiner Sign-in (`a-examiner-login`)** → Session Control → Room Detail.
- **Why:** Examiners have a distinct entry point; they should not route through the candidate-facing terminal idle screen.
- **Doc impact:** confirm the two-entry-point model in the spec (see Open item below).

---

## 🟡 Open / pending decision

### A. Two entry points — confirm separation
The system will have **two entry points**:
1. **Candidate entry** — Terminal Home (`a-landing`) → candidate sign-in (on-terminal idle screen).
2. **Examiner entry** — Examiner Sign-in (`a-examiner-login`) directly.

**Decision needed:**
- Keep the "Staff sign-in" cross-link on Terminal Home (examiner shortcut), **or** fully separate (drop the link so each entry is reached only via its own URL/device)?
- Should the role-picker Examiner tile copy be relabelled to reflect a distinct sign-in entry?

*(Awaiting confirmation before applying.)*

---

## ⏸ Held — do NOT apply until Jhpiego responds

These are parked pending the open-items email; listed here only so docs and wireframe stay in sync on what's intentionally deferred.

| Item | Blocked on | Screens affected |
|---|---|---|
| **Four-tier grading** (Distinction / Pass / Remedial / Fail) | OPEN-11, OPEN-12 | `a-cbt-result`, `a-cbt-result-fail`, `b-student`, `b-final`, `b-cert` |
| **SBT pass threshold = 80%** (per-skill vs overall reconciliation) | OPEN-1 | `b-setup` OSCE editor threshold field |
| **Final outcome formula** (currently `30% CBT + 70% SBT-avg` marked `[OPEN]`) | OPEN-1 | `b-final` formula card |

---

## 📐 Scoring Rubric — received (Scoring Rubric.docx)

The rubric defines a **four-tier scale** (Distinction / Pass / Remedial / Fail) for both CBT and SBT.

**CBT (MCQ)** — 100 questions · no negative marking · 1 mark correct · 0 for wrong or unattended:
| Grade | % Range | Marks /100 | Performance Level |
|---|---|---|---|
| Distinction | 80–100% | 80–100 | Exceeds Competency Standard |
| Pass | 60–79% | 60–79 | Meets Competency Standard |
| Remedial | 50–60% | 50–60 | Partially Meets Competency Standard |
| Fail | Below 50% | Below 50 | Below Competency Standard |

**OSCE (SBT)** — 20–30 skill stations per role · binary 0/1 scoring · no negative marking:
| Grade | % Range | Marks /100 | Performance Level |
|---|---|---|---|
| Distinction | 90–100% | 90–100 | Exceeds Competency Standard |
| Pass | 80–89% | 80–89 | Meets Competency Standard |
| Remedial | 60–79% | 60–79 | Partially Meets Competency Standard |
| Fail | Below 59% | Below 59 | Below Competency Standard |

**⚠️ Boundary anomalies to confirm with Jhpiego (OPEN-11):**
- CBT **overlap at 60%** — Pass is 60–79 while Remedial is 50–**60**.
- OSCE **gap at 59–60%** — Fail is "below 59" but Remedial starts at 60.
- OPEN-12 still open: operational meaning of *Remedial* (conditional cert / retraining / soft-fail).

**Application note:** rubric is used in the new Controller **Analytics & Rubric Reports** only, with boundaries marked `[OPEN]`. The four-tier badges are **still NOT** cascaded to `a-cbt-result` / `b-student` / `b-final` / `b-cert` (held per OPEN-11/12).

---

## 🛠 Exam Controller — agreed build scope

Captured from workflow walkthrough + feedback. SBT pass = 80% (per rubric) noted but threshold reconciliation still held under OPEN-1.

**In scope**
| # | Action | Build |
|---|---|---|
| 1 | Registrations list + take action | ✅ exists (`b-approvals`) |
| 2 | Call & confirm exam date — mark *call done* + capture *agreed date* | 🆕 add to `b-approvals` |
| 3 | Create batch for a specific date | ✅ exists (`b-batches`) |
| 4 | Re-evaluation requests list | ✅ exists (`b-reevaluation`) |
| 5 | Assign evaluator **per skill per batch** + pick **Final Reviewer separately** | 🆕 new screen |
| 6 | Evaluator progress — completion / pendency (+ workload, self-review conflict flag) | 🆕 (with #5) |
| 7+8 | Analytics & Rubric Reports — role-wise, skill-wise, evaluator-wise + rubric grade bands | 🆕 rebuild `b-reports` |

**Out of scope (per feedback)**
- Room/slot scheduling — Examiner decides on exam day (multiple scenarios possible). Examiner flow handled later.
- No-show marking — done by Examiner.
- Examiner (on-site) roster assignment — deferred to Examiner flow.
- Batch-readiness checklist — not needed.
- Separate CBT result publication step — not needed.

**Open before build**
- Build order (proposed: 5+6 → 7+8 → 2).
- Final Reviewer granularity: one per batch, or one per nursing role within a batch (batches can mix roles)?

---

*Append new entries below as we make further changes.*

---

## ✅ Applied — Exam Controller workspace expansion

### 4. New screen: `b-evaluators` — Evaluator Assignment & Progress
- **Sidebar:** added "Evaluator Assignment" to the Controller nav (between Cycles & Batches and Re-evaluation Queue); added to Controller journey.
- **What it does:**
  - **Skill → Assessor assignment** table — one Assessor per skill per batch (dropdown per skill), with recordings count, scored/pending, and status. Reassignment note: unscored recordings transfer, submitted scores retained + audit-logged.
  - **Final Reviewer — one per batch** (confirmed granularity) — separate picker card, distinct from per-skill Assessors.
  - **Conflicts & SLA** card — surfaces the self-review conflict (an Assessor who also Final-Reviews the batch) as warn-but-allow; SLA breach counts.
  - **Evaluator Progress** table — per Assessor: skills, recordings, completion bar, avg time/recording, SLA status, flags (self-review / behind). Footer roll-up (166/192 = 86%).
- **Doc impact:** DRD §6.2 — add Controller "Evaluator Assignment & Progress" screen. Confirms Controller (not Admin) owns per-batch evaluator allocation; Admin `Final Reviewers` setup remains the master roster.

### 5. New screen: `b-analytics` — Scoring Analytics & Reports
- **Sidebar:** added "Analytics & Reports" to the Controller nav (after Certificate Release); added to Controller journey.
- **What it does:**
  - **Cohort grade mix** — CBT and SBT tiers rendered per the Jhpiego rubric (Distinction / Pass / Remedial / Fail) with counts + bars. Boundary anomalies (CBT 60% overlap, SBT 59–60% gap) flagged `[OPEN]` per OPEN-11/12.
  - **Role-wise** scores — avg CBT/SBT, pass counts, SBT grade mix per Nursing Role.
  - **Skill-wise** scores — avg checkpoint %, pass rate, weakest checkpoint per skill.
  - **Evaluator-wise** scoring — per Assessor: recordings scored, avg score, leniency vs cohort, variance, anomalies (calibration signal).
  - **Rubric-based reports** list — Grade Sheet, Role-wise Summary, Skill-wise Breakdown, Evaluator Calibration, Remedial & Fail List (PDF/CSV).
- **Note:** this is a Controller-owned analytics screen, separate from the existing Admin `b-reports`. Rubric grades appear **here only** — not cascaded to result/cert screens (still held).
- **Doc impact:** DRD §6.2 — add Controller "Scoring Analytics & Reports" screen with the role/skill/evaluator cuts + rubric grading.

### 6. `b-approvals` — Exam-date confirmation tracker
- **What changed:** added an **Exam-date confirmation** card below the application review panel.
  - "Log a call" mini-form: candidate · call outcome (Confirmed / No answer / Reschedule requested / Unreachable / Declined) · agreed date · **Mark call done**.
  - Tracker table: candidate, role, proposed window, call status badge, attempts, agreed date, action (Log call / Re-log / SMS).
  - Footer: agreed dates feed batch scheduling; calls audit-logged. Summary counts.
- **Doc impact:** DRD §6.2 `b-approvals` — add the post-approval call/confirm step (mark call done + capture agreed exam date) as part of the Controller approval workflow.

### Out of scope (per feedback, not built)
Room/slot scheduling (Examiner, exam-day), no-show marking (Examiner), Examiner on-site roster (later), batch-readiness checklist, separate CBT result publication.

### 7. `b-analytics` — converted to charts / infographic format
- **What changed:** the Analytics & Reports screen now uses visuals instead of tables:
  - **KPI band** — 4 headline tiles with icon chips (Candidates, CBT Pass+, Avg SBT, Certified).
  - **Cohort grade mix** — two SVG **donut charts** (CBT + SBT) with the 4 rubric tiers as ring segments + color legends (counts + %).
  - **Role-wise** — grouped **column chart** (CBT vs SBT per role) with gridlines + value labels.
  - **Skill-wise** — **horizontal bars** ranked high→low; green ≥ 80% pass line, amber below; weak-spot callout.
  - **Evaluator calibration** — **diverging bars** around a center line (± leniency) + recordings scored.
  - Rubric **reports list** kept as a table (download list).
- **Tech:** self-contained inline SVG + CSS, on-palette (design tokens). No external chart library. Verified rendering in a fresh iframe.
- **Doc impact:** none beyond presentation — same data, charted.

---

## ✅ Applied — Examiner exam-day workspace (System A)

Built the full on-site Examiner flow for a single exam day, following the candidate's path through the day:
`Scheduled → Arrived → Self-photo → CBT slot → CBT live → Result (pass/fail) → SBT room + skills → room monitoring`.

The old single **`a-examiner` "Session Control Panel"** (a 4-room 2×2 grid) is replaced by a **6-screen workspace**. New Examiner sidebar: **Exam Day · Arrival & CBT Desk · CBT Monitor · SBT Planner · Live Rooms · Anomalies**. Examiner journey re-sequenced to walk these in order.

### 8. New screen: `a-exam-day` — Exam Day Dashboard (new Examiner landing)
- **Week calendar strip** — 7-day view, today highlighted (System-A orange), per-day scheduled/done counts; chevron nav + "Month view" affordance.
- **Live candidate pipeline funnel** — Scheduled 28 → Arrived 22 → Photo 20 → CBT live 6 → CBT done 14 → Passed 11 (3 did not clear) → In SBT 10.
- **Today at a glance** — CBT vs SBT split + a role-wise table (scheduled · CBT pass · skills-per-role) for ICU/NICU/CHO/Staff Nurse.
- **Live Now** card (CBT hall · SBT rooms · open anomalies, each deep-links) + **Quick Actions** grid.
- **Doc impact:** DRD §6.2 — add Examiner "Exam Day Dashboard" with calendar + live pipeline as the Examiner landing screen.

### 9. New screen: `a-candidates` — Arrival & CBT Desk
- Counters: Arrived (22/28) · Photo captured (20/22) · CBT slot assigned · CBT completed (11 pass / 3 fail).
- **Quick check-in bar** — scan/type NRS ID → **Mark arrived**; on arrival the candidate is queued for a CBT terminal + self-photo.
- **Roster table** — per candidate: Arrival (timestamp badge or "Mark arrived" button), **Photo** status, **CBT slot** (terminal + time, or "Assign slot" button), CBT status, Result, action. Rows show every state: completed-pass, completed-fail (informed/left), in-progress, photo-pending, slot-unassigned, not-yet-arrived.
- **Doc impact:** DRD §6.2 — add Examiner "Arrival & CBT Desk": mark arrival, assign CBT terminal/slot (rolling per-candidate), track self-photo. Self-photo is captured on the CBT terminal at sign-in (reuses `a-photo`).

### 10. New screen: `a-cbt-monitor` — CBT Hall Live Monitoring
- Counters: CBT in progress (6/24 terminals) · Started today (20) · Completed (14) · Anti-cheat flags (1).
- **2-camera hall feed** (CAM-A front / CAM-B rear) — **invigilation only; CBT is NOT recorded for scoring** (on-screen activity captured by the exam app). This is the one CBT hall with 2 monitoring cameras (per confirmation).
- **"Just Completed — Inform Candidate"** card: pass → *Proceed to SBT*; did-not-clear → *May leave · next cycle*. Lets the Examiner tell each candidate their next step.
- **Live CBT Sessions** table: terminal, candidate, role, elapsed, progress (Q answered), violations, status. Auto-submit rules footer (5 violations / timer / 30-min disconnect).
- **Doc impact:** DRD §6.2 — add Examiner "CBT Monitor". Confirm the CBT hall has **2 invigilation cameras**, and that CBT is monitored but not recorded for scoring.

### 11. New screen: `a-sbt-planner` — SBT Planning & Skill Tracking
- Counters: Eligible for SBT (11, cleared CBT) · Room allocated (10) · In progress (8) · All skills done (2).
- **List-detail, interactive (JS):** left rail = SBT-eligible candidates with per-candidate progress bar; right = selected candidate's **role-driven skill plan**.
- The skill list is **generated from the candidate's nursing role** (`SBT_ROLE_SKILLS`: ICU Nurse 8, NICU Nurse 7, Staff Nurse 8, CHO 6) — matching the role→skills config in Admin · Setup → Skills.
- Per skill row: status (Done / In room / Pending), **room allocated**, checkpoints (e.g. 12/12), time. Candidate header has a **room-assignment dropdown** (R-01…R-08) + overall progress bar.
- **Doc impact:** DRD §6.2 — add Examiner "SBT Planner": per-candidate room allocation and skill-by-skill progress, with the skill set inherited from the candidate's role.

### 12. Reworked: `a-examiner` → Live Rooms Station Wall
- Now a **single wall of all 8 SBT rooms** (R-01…R-08), each on its **default camera**, with status (Recording / Flagged / Ready / Idle), candidate + timer, and a **per-room camera count** (4 / 5 / 3 — **configurable per room**, per confirmation).
- Condensed health strip (cameras online 31/32 · 6 recording · storage · 2 anomalies).
- **Click a room → opens `a-room-detail`** (zoom to full multi-camera view). Full-width **CBT Hall tile** (2 cams) links to the CBT Monitor.
- **Doc impact:** DRD §6.2 — `a-examiner` is now the Live Rooms wall (8 rooms, click-to-zoom). Note camera count is **configurable per room**, not fixed at 4.

### 13. Enhanced: `a-room-detail` — observations + configurable cameras
- Added an **Examiner Observations** card: quick-tag chips (hand hygiene, aseptic technique, patient communication, equipment handling, time management), a note box with optional **timestamp-to-recording**, and a time-stamped note list (one example linked to anomaly #A-50). Microcopy clarifies **observations don't score the candidate** — the Assessor scores the recording later.
- Camera-feed footer now says the **camera count is configured per room** (Admin · Setup → Room ↔ Skill Mapping); added a "← Room wall" back button.
- **Doc impact:** DRD §6.2 — `a-room-detail` gains an Examiner observation/notes capability (time-stamped, visible to Assessor, non-scoring). Camera count is per-room configurable.

### Wiring / registry
- `screens.a[]`, `SCREEN_META`, `ROLE_NAV.examiner`, and the `examiner` journey all updated for the 4 new screens. Sidebar auto-renders from `ROLE_NAV.examiner` for every examiner screen.
- New JS: `SBT_ROLE_SKILLS`, `SBT_CANDIDATES`, `renderSbtList()` / `renderSbtDetail()` / `selectSbtCandidate()` / `initSbtPlanner()` (hooked into `show()` for `a-sbt-planner`).

### Open questions for Jhpiego
| # | Question |
|---|---|
| Q15 | CBT slot assignment — confirmed rolling per-candidate (assign a free terminal on arrival)? Or fixed batch start times? |
| Q16 | Self-photo — captured on the CBT terminal at sign-in (current model), or a separate Examiner-desk capture step? |
| Q17 | SBT room allocation — does the Examiner assign one room per skill (current model, candidate rotates rooms), or one room per candidate for all skills? |
| Q18 | Per-room camera counts — confirm the actual configured count for each of R-01…R-08 (wireframe shows a mix of 3/4/5 to illustrate "configurable"). |

---

## ✅ Applied — Examiner = facilitator (technical tracking removed)

User direction: the Examiner is **not a trainer or expert — only a facilitator**. So all real-time technical/skill assessment was stripped from the Examiner flow; the Examiner only facilitates and may add **purely non-technical** observations.

### 14. Removed the Anomalies feature from the Examiner flow
- **Deleted `a-anomaly`** screen (the technical "Flag Anomaly" form: anomaly type / severity / aseptic-breach etc.) and removed it from `SCREEN_META`, the Examiner sidebar nav, and the journey.
- Removed all anomaly references inside the Examiner workspace: exam-day "Live Now" open-anomalies card, Live-Rooms health-strip "Open Anomalies" tile (→ "Rooms Active 6/8"), the R-03 "Flagged" room tile (→ normal "Recording"), and the room-detail "Flag Anomaly" button.
- Role-picker Examiner description reworded from "flag anomalies in real time" → facilitator wording (mark arrivals, schedule CBT, plan SBT rooms, monitor feeds).
- **Doc impact:** DRD §6.1/§6.2 — remove `a-anomaly` / Examiner anomaly-flagging from the Examiner role. **Downstream still references it** — see "Needs decision" below.

### 15. `a-room-detail` — removed technical breakup; observations are non-technical
- **Removed the "OSCE Checkpoints" card** (the live time-stamped checkpoint breakup — hand hygiene / sterile field / etc.). The Examiner doesn't track skill technicalities.
- **Reworked "Examiner Observations"** to **purely non-technical** notes: quick-tags are now *Late to station · Candidate unwell · Equipment/supply issue · Disturbance/interruption · Candidate query*; sample notes are logistical (late arrival, lighting flicker) — the old technical/aseptic note and the anomaly link were removed. Microcopy now states plainly: "The Examiner is a facilitator, not an assessor — these notes do not score the candidate."
- **Doc impact:** DRD §6.2 `a-room-detail` — Examiner sees camera feeds + can add non-technical facilitation notes only; no checkpoint/skill tracking.

### 16. `a-sbt-planner` — removed the Checkpoints column
- The per-skill table no longer shows a **Checkpoints** column (e.g. 12/12). It now shows # · Skill · Status · Room · Time. Header note changed to "Scored later by the Assessor from the recording".
- Per-skill *status* (Done / In room / Pending) and *room allocation* are kept — those are facilitation/logistics, not technical scoring.
- **Doc impact:** DRD §6.2 `a-sbt-planner` — Examiner tracks which skill is done/in-progress and the room, but **no checkpoint counts**.

### 17. `a-cbt-monitor` — layout + de-emphasised anti-cheat
- **2-camera hall feed is now full-width** (bigger view of both cameras). Below it, **"Just Completed — Inform Candidate"** and **"Live CBT Sessions"** sit **side-by-side**.
- **Live CBT Sessions**: removed the **Progress** and **Violations** columns (now Terminal · Candidate · Role · Elapsed · Status). The "Anti-cheat flags" stat tile → **"Terminals free 18/24"**. Auto-submit footer reworded to drop the "5 violations" lead (timer expiry / 30-min disconnect; examiner notified).
- **Doc impact:** none to data model — the exam app still enforces anti-cheat/auto-submit server-side; it's just not surfaced as the Examiner-facilitator's concern.

### ⚠️ Needs decision — downstream anomaly references (NOT changed yet)
Removing Examiner anomaly-flagging leaves these **other-role** screens still referencing "Examiner anomaly flags". Left as-is pending your call (they're outside the Examiner flow):
- `b-eval-review` (Assessor) — "Examiner Anomaly Flags on this Recording" card.
- `b-final` (Assessor) — "Anomalies (cleared)" card + "Anomaly Flags" stat tile.
- `b-admin` / `b-audit` / `b-reports` / `b-setup` — anomaly mentions in activity logs, audit categories, "Examiner Activity Log", and the "Anomaly auto-flag policy" setting.

**Q19 — How should the downstream behave now?** Options: (a) the Examiner's **non-technical observations** replace anomaly flags everywhere (rename "Examiner Anomaly Flags" → "Examiner Observations"), or (b) anomaly flagging moves to the **Assessor** (who reviews recordings), or (c) drop the concept entirely. Tell me and I'll cascade it.

### 18. `a-room-detail` — layout reflow (candidate on top, 2×2 camera grid)
- **Candidate detail moved to the top** as a full-width horizontal strip (avatar + name/role + inline CBT score / SBT skills today / this session) — was previously a card on the right of the camera feed.
- **Removed the "Pre-session Checks" card.**
- **4-camera feed is now a 2×2 square grid** (each feed `aspect-ratio:1/1`, equal size) so all four cameras are visible at once — replaced the old "1 big focused + 3 small thumbnails" layout. CAM-1 keeps the focused highlight + per-feed mute/PiP/fullscreen controls.
- **Doc impact:** none beyond presentation.

---

## ✅ Applied — SBT Planner split into 3 focused screens

The single `a-sbt-planner` (list + detail crammed side-by-side) was **cumbersome and had no real planning view**. Split it into three screens that match the examiner's three distinct jobs: **triage → routing → tracking**. The old `a-sbt-planner` is **retired**.

### 19. New: `a-sbt-queue` — SBT Queue (Today's Pending) → new SBT landing
- Counters answer *"how many pending today"*: **Eligible today (11, +3 last 30 min) · Waiting to start (3) · In progress (6) · Completed all skills (2)**.
- **Candidate Queue** table: name · role · skill-progress bar (done/total) · status (Waiting Xm / In R-0x / All done). Click any row → that candidate's Skill Plan.
- **"Just Cleared CBT"** side feed (pulled live from the CBT Monitor as candidates pass) + **"Rooms at a Glance"** (occupied/free + jump to Room Board).
- **Doc impact:** DRD §6.2 — add Examiner "SBT Queue": the rolling pool of CBT-cleared candidates with pending counts.

### 20. New: `a-sbt-board` — Room Board (Plan & Next-up) → the planning view
- **One card per room (R-01…R-08)**: room + its skill, **Now** (current candidate + elapsed, or "Room free"), and **Next up · suggested** (waiting candidates the system matched to that free room) with a **"Send in"** confirm button. Free rooms with no suggestion show "Assign candidate".
- Counters: Rooms occupied 6/8 · Waiting candidates 3 · Suggested moves 3 · Avg wait. Answers *"who is the next student & test for the room"* and *"see & plan the upcoming."*
- Model confirmed with user: **skills any order · one candidate per room · system suggests, examiner confirms**.
- **Doc impact:** DRD §6.2 — add Examiner "Room Board": room-centric now/next-up with suggested routing. Distinct from "Live Rooms" (camera feeds).

### 21. New: `a-sbt-candidate` — Candidate Skill Plan (drill-down)
- The per-candidate role-driven skill checklist (# · Skill · Status · Room · Time) + room-assign dropdown + progress bar — now **full-width and focused**, reached from the Queue (or the Arrival desk "SBT" buttons). Skill list generated from the candidate's nursing role.
- **Doc impact:** none new — same detail as before, given its own screen.

### Wiring
- `screens.a[]`, `SCREEN_META`, `ROLE_NAV.examiner` (SBT Planner → **SBT Queue** + **Room Board**), the `examiner` journey, and `show()` initialisers all updated. `a-sbt-candidate` is a drill-down (not in the sidebar).
- JS rewritten: `SBT_ROOMS` + `SBT_POOL` (single source of truth, 11 candidates) drive all three screens; `renderSbtQueue()` / `renderRoomBoard()` / `renderSbtCandidate()` / `sendIn()` / `openSbtCandidate()`. Old `SBT_CANDIDATES` / `renderSbtList` / `renderSbtDetail` removed.

---

## ✅ Applied — Assessor panel: Examiner-observation reconciliation (resolves Q19)

Confirmed scope with user: Assessor **does** see the Examiner's non-technical notes; the Final-Reviewer is just an Assessor with extra rights (same panel — the "My Final Reviews" menu shows only when they hold those rights, so it stays in this combined panel). Re-evaluation loop is **parked** pending the client discussion (not built).

Now that the Examiner is a facilitator (no technical anomaly flagging), the Assessor panel's anomaly references were stale and are reconciled:

### 22. `b-eval-review` — "Examiner Anomaly Flags" → "Examiner Observations"
- Card retitled **Examiner Observations** (icon `notes`, sub "non-technical · facilitation context").
- Content swapped from the old technical flag (*"Skipped hand hygiene…"*) to **non-technical facilitation notes** matching what the Examiner actually records: *"Candidate arrived 4 min late; settled in quickly"*, *"Brief lighting flicker; station power unaffected"* (with jump-to-timestamp).
- New microcopy: notes are **context only**, they do not assess the skill — the checklist is the only assessment; a technical concern goes through **Flag for Review** (the Assessor's own escalation).
- Note: the technical "hand hygiene skipped" judgment now correctly lives where it belongs — **checklist item 7 scored 0 by the Assessor**, not handed down by the Examiner.
- **Doc impact:** DRD §6.2 `b-eval-review` — "Examiner anomaly flags" panel becomes "Examiner observations" (non-technical, informational).

### 23. `b-final` — anomaly references → Examiner Observations
- Stat tile **"Anomaly Flags: 2 (cleared)"** → **"Examiner Notes: 3 · non-technical · facilitation"**.
- Card **"Anomalies (cleared)"** → **"Examiner Observations"** with per-skill non-technical notes (late to station, cable tangle, water request), each tagged "— Examiner", plus "context only, do not affect the score" microcopy.
- Self-review warning, per-skill SBT table, auto/manual mode, override-with-reason all unchanged.
- **Doc impact:** DRD §6.2 `b-final` — replace anomaly cards with examiner-observation context.

### 24. `b-eval-dash` — dual-hat clarity + examiner-note indicators
- Added a **Final-Reviewer banner** ("You're also a Final Reviewer · ICU + ER · 14 awaiting → Go to Final Reviews") — makes the two-hats model and the conditional final-review rights visible (the old sidebar scope line was being overwritten by the standard chrome).
- Added a small **`notes` icon** on queue rows that carry an Examiner observation, so the Assessor knows context exists before opening the recording.
- **Doc impact:** none beyond presentation.

### Parked (not built) — Re-evaluation loop
Re-evaluation re-check flow (Final Reviewer re-opens a locked score on candidate request) is **deferred for the client discussion**. When confirmed, it likely adds a "Re-evaluation re-check" mode to `b-final` + ties into the Controller's `b-reevaluation` queue. Tracked as **Q20**.

### 25. Assessor panel — fixed dead navigation/buttons
- Several Assessor buttons had **no click handler** (Continue / second Review / View) or only worked inside a guided journey (the primary `navigateNext()` buttons were no-ops in free browse). Wired them all:
  - `b-eval-dash`: every **Review / Continue / View** button now opens `b-eval-review` (primary "Review" advances the journey when in one, else navigates directly).
  - `b-eval-review`: **Submit Evaluation** → advances journey or returns to the dashboard with a toast; **Save Draft / Flag Concern / Add Note / Flag for Review** now give toast feedback.
  - `b-final`: **Lock Final Score** advances journey or toasts "Final score locked"; **Flag for Review** toasts.
- Pattern used: `currentJourney ? navigateNext() : show(...)` so buttons work both in the guided walkthrough and in free browsing.
- **Doc impact:** none — wireframe interactivity fix only.

### 26. Built the three remaining Assessor screens (dead nav items)
The sidebar's **Submitted · Flagged Cases · Audit Trail** had no target screens. Built all three and wired them (`screens.b`, `SCREEN_META`, `ROLE_NAV.assessor`):
- **`b-eval-submitted`** — Submitted Evaluations: read-only history of locked skill evaluations (student · skill · checkpoints X/Y · % · submitted date · Locked badge · View). Note: reopened only via Controller re-evaluation.
- **`b-flagged`** — Flagged Cases: technical concerns the Assessor escalated (reason · flagged date · Open/Under-review/Resolved). Routed to the Controller/Final Reviewer for adjudication (re-record / re-assign / clear).
- **`b-eval-audit`** — My Activity Log: the Assessor's *own* activity (sign-in, opened recording, draft saved, submitted, flagged, final-score locked) with timestamps + IP. Distinct from the Administrator's system-wide `b-audit`; write-once, tamper-evident.
- **Doc impact:** DRD §6.2 — add these three Assessor sub-screens to the role's screen inventory.

### 27. Removed Assessor "Audit Trail"
- Per user, removed the **Audit Trail** screen (`b-eval-audit`) from the Assessor panel — deleted the screen, its `SCREEN_META`/`screens.b` entries, and the sidebar nav item. Assessor sidebar is now **My Skill Assessments · My Final Reviews · Submitted · Flagged Cases**.
- **Doc impact:** drop the Assessor activity-log screen from §6.2.

### 28. `b-eval-dash` — cleanup + working tabs
- Removed the **"Secure tunnel active…"** stream-note and the **"You're also a Final Reviewer…"** banner (per user).
- Made the **Pending / In Progress / Completed** tabs functional (JS `setEvalTab` + `renderEvalTab`): each tab now renders its own rows — Pending (5, Review), In Progress (2, Draft Saved → Continue), Completed (7, Submitted → View). Active tab highlights; defaults to Pending on entry.
- **Doc impact:** none — interactivity + content cleanup only.

### 29. Submitted page + Video Review tidy-up
- **`b-eval-submitted`**: removed the **Status** column (every row was just a "Locked" badge) and the **Export CSV** button.
- **`b-eval-review`**: moved the **"23-point · SK-ICU-09"** meta up to a chip next to the page title; **removed the green checklist header box** (`osce-head`). The **Scoring criteria** legend (1 = adequate / 0 = inadequate) is now a compact one-line bar at the top of the scoring panel (with the running 14/16 pill), so the actual checklist rows start higher and more of the scoring is visible.
- **Doc impact:** none — layout/presentation only.

## ✅ Applied — Final Review is now batch-wise (3-level flow)

The Assessor's **Final Reviews** used to jump straight into one candidate's review with no list in front. Rebuilt it as a proper **batch → candidate → review** flow (confirmed with user: lock per-candidate; only candidates whose skill scores are all in appear; statuses Pending / Locked / On hold — *to be confirmed with Jhpiego*).

### 30. New: `b-final-batches` — Final Reviews landing (batch list)
- The **Final Reviews** nav now points here. Stats: Batches assigned · Candidates · Pending final review (14) · Completed.
- Batch table: Batch · Cycle · Role(s) · Exam date · Candidates (+ "N ready" when scores still arriving) · **Final-review progress bar (locked / ready)** · Status (In progress / Complete) · Open/View. 4 sample batches (2 in progress, 2 complete).

### 31. New: `b-final-batch` — batch → candidate list
- Header shows the batch (id · cycle · role(s) · exam date · candidate count) + "← All batches".
- Per-batch stats (Candidates / Pending / Locked / On hold) and **Pending / Locked / On hold tabs** (JS-driven, counts live).
- Candidate row: name (+ **self-review flag** icon) · role · CBT · SBT avg % · **Computed final %** · status · Review/View → opens the detail. On-hold rows show the reason (e.g. "Re-evaluation requested").

### 32. `b-final` — now a drill-down with batch context
- Added a "← BAT-2024-07" back link and changed the sub to reference the batch. Otherwise unchanged (self-review notice, per-skill table, auto-computed final + override, examiner observations, Lock).

### Wiring + parked
- `screens.b`, `SCREEN_META`, `ROLE_NAV.assessor` (Final Reviews → `b-final-batches`), the assessor journey (Video Review → Final·Batches → Final·Batch → Final Review), and `show()` initialisers all updated. JS: `FR_BATCHES` + `FR_CANDIDATES` drive `renderFinalBatches()` / `renderFinalBatch()` / `openFinalBatch()` / `setFinalTab()`.
- **Q21 (discuss with Jhpiego):** confirm the per-candidate final-review statuses (Pending / Locked / On hold) and what "On hold" covers (flag vs re-evaluation). Ties into the parked re-evaluation loop (Q20).
- **Doc impact:** DRD §6.2 — replace the single Final Review screen with the batch-list → batch-candidates → candidate-review flow.

### 33. `b-final` — per-skill table rows link to the detailed view
- Added a **"Detail"** link/button on every row of the **Per-Skill SBT Scores** table (and a trailing column header), opening that skill's detailed video-review + checklist (`b-eval-review`). Lets the Final Reviewer drill from the rolled-up per-skill score into the underlying recording/scoring before locking.
- **Doc impact:** none — adds a drill-down link from the final-review summary to the skill detail.

## ✅ Applied — Student (System-B) batch

### 34. Sign-up & application forms now editable
- The signup and registration-form fields were **non-editable `.inp-ph` divs** styled to look like inputs — that's why nothing could be typed. Converted all 26 to real `<input class="inp">` (16 pre-filled values on the filled application form, 10 empty placeholders on the signup form).
- Fixed the **Council Reg No / Registration Validity / NUID** row alignment: the long "State Nursing Council Registration No." label wrapped to two lines and pushed its input out of line — added `align-items:end` to `.form-row.r-3` so all three inputs bottom-align.

### 35. Misc student tidy-ups
- **Removed the "Payment History"** box on `b-payment` (replaced with a short secure-payment note).
- **Removed "Help & Support"** from the student sidebar nav.
- **Admit card** (`b-admit`): added a highlighted blue card — *"OTP to start your CBT"* — telling the candidate an OTP goes to their registered mobile on exam day to begin the CBT, to keep that number with them.
- **Certificate** (`b-cert`): added the candidate **photo** (captured pre-CBT) on the certificate face; changed the verification URL from a separate sub-domain to a **System-A institute path** — `bvvsinsbgk.ac.in/verify/c/CSBT-2025-NRS-2891` (both the cert footer and the verify card).
- **Dashboard** (`b-student`): added an **"Applied for: ICU Nurse"** role chip next to the welcome title.

### 36. My Examinations — skills per role + recordings + re-evaluation
- Rebuilt the **My Examinations** table to list the **role's skills** (ICU Nurse: CBT + 8 SBT skills) instead of generic "Room N" rows, with per-skill status (Evaluated / Pending Eval. / Upcoming).
- For an **evaluated** SBT skill the student can now **View video** (own recording, watermarked, view-only) and **Request re-evaluation** — both open a modal. The re-eval modal captures a reason + shows the window/fee and routes to the Exam Controller.
- **Q22 (ties to parked Q20):** student-side re-evaluation request is built as the entry point; confirm the re-evaluation **window, fee, and refund-on-change** policy with Jhpiego, and finish the Controller/Final-Reviewer side of the loop when confirmed.
- **Doc impact:** DRD §6.3 — Student dashboard shows applied role; My Examinations lists role skills with own-recording view + re-evaluation request. Verification URL is an institute (System-A) path, not a sub-domain.

### 37. Student · System A — restored orange header + photo→certificate highlight
- The candidate terminal screens (`a-photo`, `a-cbt`, `a-cbt-result`, `a-cbt-result-fail`) were flagged `noChrome`, so they had **no app-header** — the orange System-A bar vanished after sign-in and the screens looked half-rendered ("menu not working"). Switched them to chromed System-A screens (`{ sys:'a', preAuth:true }`) so the **orange System-A header bar shows consistently** across the whole candidate flow; their custom side panels (Pre-Exam Steps, Question Navigator, exam-status) are preserved.
- `a-photo`: the photo note is now a **highlighted callout** — *"This photo will be printed on your certificate."* (plus its existing audit-log / SBT-overlay uses).
- **Doc impact:** none — chrome consistency + copy emphasis.

### 38. `a-photo` — pre-exam steps as a top stepper (no side menu)
- Per user: the candidate flow is forward-only (can't be undone), so a clickable side menu is wrong. Removed the left "Exam Day Steps" sidebar and replaced it with a **horizontal step-indicator** at the top of the screen: **Sign in ✓ · Identity Photo (current) · CBT Exam · Result** (reusing the System-B step-indicator component). Removed the redundant "Step 2 of 4" label.
- **Doc impact:** none — presentation; the candidate terminal flow is a linear stepper.

### 39. `a-cbt-result` (+ fail branch) — menu → stepper
- Removed the left "Examination Status" sidebar on both the pass (`a-cbt-result`) and fail (`a-cbt-result-fail`) result screens; replaced with the same top stepper (Sign in ✓ · Identity Photo ✓ · CBT Exam ✓ · **Result** active). The fail branch's "See passing result instead" demo toggle moved into the page actions.
- **Doc impact:** none — presentation consistency.

### 40. Fixed candidate System-A flow navigation (Proceed → CBT, not sign-in)
- The candidate terminal flow mixed `show()` (a-landing, a-login) with `navigateNext()` (a-photo "Proceed to CBT"). Because the earlier screens used direct `show()`, the journey step-index stayed at Terminal Home, so `navigateNext()` from the photo screen advanced to step 1 = the **sign-in** screen — the bug reported.
- Made the linear candidate flow deterministic: **Proceed to CBT Exam → `a-cbt`**, **Submit Exam → `a-cbt-result`**, **Sign out → `signOut()`**. Now works correctly in both the guided journey and free browsing.
- **Doc impact:** none — navigation fix.

### 41. New: `a-instructions` — pre-CBT instructions screen with "Start CBT"
- Added an **Instructions** screen between Identity Photo and the CBT: Exam Format card (100 MCQs · 120 min · no negative marking · skip/mark-for-review · auto-save), Rules & Conduct card (tab-switch recorded, 5-violation auto-submit, no devices, 30-min resume, raise hand), an acknowledgement checkbox, and a prominent **Start CBT** button → `a-cbt`.
- Candidate stepper extended to **5 steps** (Sign in · Identity Photo · Instructions · CBT Exam · Result) across `a-photo`, `a-instructions`, and both result screens. `a-photo` "Proceed" now goes to Instructions; wired into `screens.a`, `SCREEN_META`, and the studentA journey.
- **Doc impact:** DRD §6.2 — add the pre-CBT Instructions screen to the candidate terminal flow.

### 42. Examiner — "Candidate Skills" view (student-wise completed & planned)
- Promoted the per-candidate skill plan (`a-sbt-candidate`) to a top-level Examiner nav item **"Candidate Skills"**, and added a **candidate picker dropdown** in its header so the examiner can jump to *any* SBT candidate and see their **completed** (Done · room · time) and **planned** (Pending · room) skills, with the role-driven skill list and progress bar. Still reachable by drill-down from the SBT Queue.
- **Doc impact:** DRD §6.2 — Examiner can view any candidate's completed & planned skill tests from a dedicated view.

### 43. Examiner — skill plan drives room assignment; Arrival & CBT Desk is the day hub
- Removed the separate **Candidate Skills** nav item. The per-candidate skill plan (`a-sbt-candidate`) is reached contextually (from the Arrival desk and SBT Queue) and is where the room is assigned (its "Move to room" control); the in-header candidate picker remains for switching students.
- **Arrival & CBT Desk** reframed as the day's command hub ("Monitor, plan & track every candidate — arrival → CBT → SBT"). Each passed candidate's row now carries a stage-aware action: **Plan SBT** (not started), **Track SBT · X/Y** (in progress), **Skills · 8/8** (done) — all opening that candidate's skill plan; not-arrived/awaiting rows keep their Mark-arrived / Assign-slot / Monitor actions.
- **Doc impact:** DRD §6.2 — Arrival & CBT Desk is the Examiner's primary day-management screen; room assignment happens in the candidate skill plan.

### 44. Carry-over candidates (Day 2 — SBT not completed on Day 1)
- Modelled candidates who return on Day 2 to finish remaining SBT skills (CBT already cleared on Day 1, no re-test). On the **Candidate Desk**: a blue "carried over from Day 1" banner + two **Day 2** rows (Ramesh Iyer, Latha Reddy) showing CBT "Cleared · Day 1", no CBT slot today, and a **Resume SBT · X/Y** action that opens their skill plan.
- In the **skill plan** (`a-sbt-candidate`): carry-over candidates' completed skills show **"Day 1"** in the Time column and the sub reads "Day 2 · carry-over from Day 1"; remaining skills are pending for today. They also appear in the SBT Queue / Room Board as waiting (counts bumped accordingly).
- **Doc impact:** DRD §6 — add the multi-day carry-over case: a candidate's remaining SBT skills continue on a later exam day without re-doing CBT.

### 45. Carry-over workflow — dedicated section + "schedule return visit"
- **Candidate Desk** split into two sections: **"Returning — SBT carry-over (no CBT today)"** (its own table with 1st-visit date · checked-in-today · CBT cleared-earlier · SBT progress · Resume) and **"Today's candidates"** (the fresh arrival→CBT→SBT roster).
- **Skill plan** (`a-sbt-candidate`): when a candidate still has skills remaining, an amber **"Can't finish today? Schedule a return visit"** card appears with a **date picker + Schedule return** — this records the call-again date and is what carries a candidate into a future day's "Returning" section (CBT stays cleared, no re-test).
- **Workflow:** complete all skills today → done; else examiner sets a return date → candidate appears under "Returning" on that date to resume only the remaining skills.
- **Doc impact:** DRD §6.2 — Examiner can schedule a candidate's return date for unfinished SBT; the Candidate Desk separates returning carry-over candidates from today's fresh candidates.

---

## ✅ Applied — Examiner-led reschedule + returns, and on-day controls (session 31 May 2026)

> Theme this session: **once a candidate is at the centre, the Examiner manages everything** — including rescheduling — and the on-day live screens are tightened. Several earlier items (notably #45's dedicated "Returning" section) are **superseded** below.

### 46. Examiner can reschedule a candidate (Manage hub)
- On the **Candidate Desk**, every **arrived** candidate row (green arrival badge) gains a **⚙ Manage** action — available **only once the candidate is on-site**. Not-yet-arrived rows don't get it.
- **Manage hub** modal: candidate summary + stage-aware actions — **Reschedule exam**, Re-assign CBT slot (only while CBT upcoming/live), Add facilitation note, Withdraw from today.
- **Reschedule flow** is **stage-aware**: a CBT-cleared candidate can only move **SBT** (CBT carries over); mid-CBT/done → CBT-only or full exam; not-started → full or CBT-only. Pick a new exam day (with capacity) or a custom date, a reason, notify SMS/Email, optional note.
- **On confirm:** the row shows "Moved · {scope} → {date}" with **Undo**, today's slot is released, a "N rescheduled today" chip appears, and it's audit-logged. Withdraw works the same way.
- **Doc impact:** DRD §6.2 — Examiner owns on-day rescheduling of an arrived candidate (CBT / SBT / full) to another day in the cycle. Date-setting is no longer Controller-only for on-site candidates.

### 47. Reschedule flows into Student + Controller views
- **Student Admit Card & Schedule** (`b-admit`): amber "Your exam was rescheduled" banner + the moved part of the schedule updates with a "Revised" tag and an "Updated" badge (SBT-only move leaves the CBT date intact).
- **Student Notifications** (`b-notifications`): a new "Exam rescheduled" notification (Email/SMS/WhatsApp) prepended; unread count bumps.
- **Exam Controller Dashboard** (`b-controller-dash`): a blue "N on-site reschedules today" banner + each reschedule logged as a highlighted "Examiner rescheduled · {candidate}" row in Recent Activity.
- One shared, **persisted** log drives all three; **Undo** on the examiner side reverts every view. The student persona is Meena Pillai (NRS-2891) — reschedule her to see the student side; the Controller sees all candidates.
- **Doc impact:** DRD §6 — a reschedule propagates to the candidate's admit card + notifications and to the Controller's activity feed.

### 48. Returning candidates collapsed into the normal candidate list *(supersedes #45)*
- Removed the dedicated **"Returning — SBT carry-over"** boxed section, the dynamic returns card, and the Exam-Day returns card/quick-action. **A returning candidate is now just another student for the day**, shown as a normal row in **"Today's candidates"** with a purple **"Returning student"** label.
- **Check-in** (quick bar matches name/NRS ID, or ⚙ flow): a rescheduled candidate's **own row transforms in place** on arrival — gains the "Returning student" label, a green arrival time, "CBT cleared · earlier day", and a **Plan SBT** action — and (for SBT carry-over) drops straight into **today's SBT queue**; a full/CBT return is queued for a CBT terminal. Undo fully reverts.
- Compact **"Returning"** tag shown across SBT Queue / Room Board / SBT Monitor wall so a return reads differently from a same-day candidate.
- **Doc impact:** DRD §6.2 — drop the separate "Returning" section; returns are normal candidates carrying a "Returning student" label; check-in routes SBT-carry-over returns into the SBT queue.

### 49. Student "Your Examination Schedule" — single SBT row + reporting time
- Replaced the **skill-by-skill SBT plan** (IV Cannulation, NGT Insertion, …) with a single **"SBT (skill test)"** row.
- Added a **Reporting & verification** row at **07:00** (one hour before the 08:00 CBT) + a note to report an hour early for ID/document check. Both the default and rescheduled-rebuild schedules follow this format.
- **Doc impact:** DRD §6.3 — student schedule shows reporting time (CBT − 1 h) and a single SBT entry, not per-skill slots.

### 50. Examiner login lands on **Exam Day**
- Staff sign-in (`a-examiner-login`) now routes to the **Exam-Day dashboard** instead of the rooms wall.
- **Doc impact:** none beyond entry-point confirmation.

### 51. Live date + time on every live-status page
- A ticking **today's date + time** clock (e.g. "Sun, 31 May 2026 · 11:07:04 AM") added to **Candidate Desk, CBT Monitor, SBT Queue, Room Board, SBT Monitor** (and Exam Day / Skill Plan) — these screens reflect only the current exam day.
- **Doc impact:** none — reinforces that live screens are valid for the current day only.

### 52. Removed redundant top-right navigation links
- The persistent sidebar menu already lists every page, so the page-header nav buttons (Candidate Desk, CBT Monitor, Room Board, SBT Queue, Live Feeds, CBT Hall, etc.) were removed across examiner pages — headers keep only the live clock + genuine **actions** are also removed per request (see #54). The Skill Plan drill-down keeps a single back affordance only where needed.
- **Doc impact:** none — navigation consolidates to the sidebar menu.

### 53. "Live Rooms" renamed to **"SBT Monitor"**
- Renamed in the sidebar menu, page title ("SBT Monitor — Station Wall"), cross-reference map, the Exam-Day quick action, and the room-detail back button.
- **Doc impact:** DRD §6.2 — `a-examiner` is now labelled "SBT Monitor".

### 54. Removed three buttons + Skill Plan rework
- Removed **"Attendance sheet"** (Candidate Desk), **"Initiate all rooms"** (SBT Monitor), and **"Back to SBT Queue"** (Skill Plan).
- **Skill Plan** (`a-sbt-candidate`): removed the student-picker filter; shows an explicit **CBT status** (green "CBT cleared" badge + a "CBT status / Cleared" block); removed the top-box "Move to room" select + "Assign" button; the skill table gained a **"Date & time"** column (actual date + time — same-day skills show today's date, carry-over skills show the real Day-1 date, no more literal "Day 1") and a per-skill **"Assign room…"** dropdown (active skills show "Move room…").
- **Doc impact:** DRD §6.2 — Skill Plan shows CBT status, real per-skill date/time, and per-skill room assignment.

### 55. Room Detail — explicit Start/Stop of the assessed recording
- **`a-room-detail`** now starts in a **"Cameras live · not recording"** standby state with a red **"Start recording session"** button — separating *cameras are live* from *recording is running*.
- **Start** captures the **exact start time** (e.g. "started 11:36:04"), runs a live ticking timer, and marks the disk status as recording. **End Session** stops and saves with the captured duration ("Saved · 00:00:11 written to local disk for the Assessor"). State resets on each room entry.
- **Why:** the Examiner deliberately starts the assessed capture so there is an exact recording start time the Assessor reviews against.
- **Doc impact:** DRD §6.2 — `a-room-detail` gains an explicit Start/Stop recording control with a captured start timestamp; recording is examiner-initiated, not implicitly always-on.

### 56. Room Board — examiner-managed per-room "Up next" queues
- **`a-sbt-board`** each room card now carries an **ordered, examiner-controlled queue** instead of a single system suggestion. Per room: **Now** + **"Up next · planned"** listing the next **3** candidates (numbered) with role, an **ETA** ("ready now" / "~18m" by position), **up/down reorder**, **✕ remove**, and a **"+ Add to queue…"** picker (eligible candidates flagged ✓). A deeper line shows "+ N more planned".
- **Seed + adjust:** queues are seeded from each waiting candidate's suggested room **plus one eligible alternate** (room whose skill is in the candidate's remaining set), then fully editable.
- **Same candidate in multiple queues** is allowed (skills are any-order, each maps to a different room); each chip shows an **"also @ R-0x"** overlap hint. **Send in** (only offered for a free room's head) occupies the room and **auto-removes that candidate from every other queue** — no double-booking.
- A **"Planned next-ups"** stat replaces "Suggested moves" and tracks total lined-up across all room queues.
- **Model:** `ROOM_QUEUES` map seeded by `seedRoomQueues()`; ops `queueAdd / queueRemove / queueMove / sendIn`; `_eligibleRooms()` derives a candidate's valid rooms from remaining role skills.
- **Doc impact:** DRD §6.2 — Room Board becomes a planning tool: the Examiner lines up the next few candidates per room (3 deep), reorders, and confirms "Send in"; a candidate may be queued at multiple rooms until sent into one.

### 57. SBT Monitor wall — planned "Up next" on each room tile
- **`a-examiner`** each room tile is now **driven from live data** (`renderMonitorNextUp()` on the `a-examiner` show hook): the status badge, occupant line, and camera state are reconciled from `SBT_POOL`, and the **planned next-up** from `ROOM_QUEUES` is surfaced — occupied rooms show "Up next: {name}" below the occupant; free rooms show it as the main line with a "+N queued" count; empty queues read "Room free · no one queued". So a free→occupied transition after "Send in" renders correctly (badge → Recording, occupant filled, stale "Up next" cleared).
- **Doc impact:** DRD §6.2 — the SBT Monitor camera wall echoes each room's planned next candidate from the Room Board.

### 58. Room Detail bound to the actual room (per-tile, real data)
- Previously every SBT Monitor tile opened the **same static** `a-room-detail` ("R-03 · Meena Pillai") regardless of which room was clicked — so the recording controls weren't tied to any real room/candidate.
- Now each tile click calls **`openRoom(code)`** (wired in `renderMonitorNextUp`), and **`renderRoomDetail()`** renders the screen from data: title "Room {code} — Live Session", candidate = the room's current `SBT_POOL` occupant (name · id · role · CBT cleared · SBT skills done/total · this-session skill).
- **Free rooms** render a "Room Free / next up: {name}" state with recording **disabled** ("No active session · send a candidate in from the Room Board"). After **Send in**, reopening the room shows the live session with recording **enabled** — so "Start recording session" now records *that* room's actual candidate/skill.
- **Doc impact:** DRD §6.2 — `a-room-detail` is parameterised by room; the assessed recording is bound to the specific room, candidate, and skill.

### 59. SBT stats reconciled to the live model + unified room assignment + touch/date polish
- **(#1 data)** The SBT-stage numbers now **derive from the live `SBT_POOL` / `ROOM_QUEUES`** and agree across every surface: **SBT Queue** stats (Eligible/Waiting/In-progress/Completed + "across N rooms"), **Room Board** stats (Rooms occupied, free, Waiting, Planned next-ups, Avg wait), and the **Exam Day** funnel's "Passed CBT" / "In SBT" nodes (+ "N did not clear" reconciled to the static CBT-done 14). They update live as candidates are sent in / rescheduled. *(Upstream CBT/arrival funnel numbers remain illustrative — there is no live CBT model.)*
- **(#2 single source of truth)** The **Skill Plan** "Assign room…" dropdown no longer just toasts — it now feeds the **same `ROOM_QUEUES`** the Room Board uses (`assignSkillRoom()`): a pending skill → adds the candidate to that room's planned queue; an active skill's "Move room…" → moves the in-room candidate. One room-assignment model.
- **(#3 polish)** Bumped the Room Board queue controls (reorder/remove/send-in, add-to-queue select) and the Candidate-Desk **Manage** button to larger, tablet-friendly tap targets; made the **Exam Day** title and **Candidate Desk** date **dynamic** so they match the live clock instead of contradicting it with a stale "11 Dec 2024".
- **Doc impact:** DRD §6.2 — SBT dashboards read from the live model; room assignment has a single source of truth (Room Board queues) reachable from both the Board and the Skill Plan.

### 60. Room Board → Room Detail direct path for recording
- Each Room Board card's **header is now clickable** (opens that room's `a-room-detail`), and occupied cards carry an explicit **"Open · start / stop recording"** button — so the examiner reaches the recording controls directly from the planning board instead of routing through the SBT Monitor. Free cards open the room's free-state detail.
- The queue controls (reorder/remove/send-in/add) stay non-navigating — only the header and the explicit record button navigate.
- **Send in** now **navigates straight to that room's `a-room-detail`** (one step) where the **Start recording** button is ready — the examiner sends a candidate in and immediately lands on the page to start recording, instead of a two-step open-then-record.
- **Doc impact:** DRD §6.2 — the Room Board links directly to per-room recording; Send-in takes the examiner straight to the room page to start recording.

### 61. Floor cameras — common-area registry (Admin) + all-camera Floor View (Examiner)
- **Admin · Setup → "Cameras & Zones"** (new b-setup pane): a registry of **common-area cameras** beyond the exam rooms — corridors, passage, lobby, entrance, stairwell. **Add-camera form** captures identifiers (Camera ID, label/location, zone type, make·model, floor/block, resolution, RTSP) and a table lists them with zone, make, resolution, status + remove. Seeded with 4 cameras (configurable). Exam-room cameras stay in Room ↔ Skill Mapping.
- **Examiner · "Floor View"** (new screen `a-floor-view` + sidebar item): a grid of the **common-area cameras only** (corridors, passage, lobby, entrance, etc.) — *not* the exam rooms/CBT hall — for at-a-glance awareness of the rest of the floor. **Click any feed → full-screen overlay.** Stats show common-area total / online / zones / offline.
- Both read the shared `AREA_CAMERAS` registry, so cameras added/removed in Admin appear/disappear on the Floor View. Camera count is **configurable from the Admin panel**.
- **Doc impact:** DRD §6.2 — add common-area camera management (Admin) and an all-camera Floor View (Examiner) for whole-floor situational awareness, beyond the per-room SBT/CBT cameras.

### 62. Admin · CBT Setup → "Room Setup" submenu (CBT hall configuration)
- New **b-setup** pane **"Room Setup"** under the **CBT Setup** group: configures the CBT examination hall — **Identity & Location**, **Systems/Terminals** (editable number of systems + spares, numbering scheme, browser lockdown), a **Monitoring Cameras** table (invigilation only — add/remove, with position/make/resolution), and an **Other Equipment & Items** list (UPS, network switch, biometric scanner, etc. — add/remove). Stats tiles for systems/cameras/items; Save + Run pre-session check actions.
- Data-driven (`CBT_ROOM` + `renderCbtRoom` / `addCbtCamera` / `addCbtItem` / `saveCbtRoom`). Distinct from SBT skill rooms (Room ↔ Skill Mapping).
- **Doc impact:** DRD §6.2 — add a CBT hall setup screen under Admin · CBT Setup: number of systems, monitoring cameras, and room equipment.

### 63. CBT → SBT handoff modelled + live-timer / discoverability fixes
- **Handoff (the big one):** the CBT Monitor's **"Just Completed — Inform Candidate"** card is now data-driven (`CBT_JUST_DONE`). **Send to SBT** on a passed candidate **pushes them into the live `SBT_POOL`** (status waiting), plans them into an eligible room queue, and bumps the SBT Queue / Room Board / Exam-Day "In SBT" stats — so arrival→CBT→pass→SBT is one continuous tracked flow instead of two static halves meeting at a number. "Did not clear" → Informed removes them.
- **Live session timers tick:** Room Board "Now" and SBT Monitor occupant timers now count up from a per-candidate session start (`sinceMs` + a 1s `_tickSessions` interval), instead of frozen strings.
- **Manage button labelled:** the Candidate-Desk reschedule entry point is now "⚙ Manage" (was an unlabelled icon).
- **Skill-Plan assignment feedback:** assigning a pending skill to a room now shows "{room} · queued" in that skill's Room column (was still "—").
- *Note: examiner is on desktop/laptop with a PA system — the earlier tablet-density concern is moot.*
- **Doc impact:** DRD §6.2 — CBT result delivery hands the candidate into the SBT pipeline; examiner session timers are live.

### 64. Admin panel — config export removed, delete-confirm + Add-forms everywhere
- **Removed** the "Export Config / Import Config" buttons from the Admin Setup header.
- **Delete confirmation everywhere:** a shared confirm modal (`confirmAction`) now guards every removal. A delegated click handler intercepts any trash/Delete/Remove button without its own handler (removes the row on confirm); dynamic removers (area cameras, CBT-hall cameras, equipment items) route through the same confirm.
- **Add-form on every Add button:** a generic Add modal (`openAddForm`) renders a field form (text / select / textarea) and appends a real row to the card's table on submit. Wired across Admin Setup — Nursing Role, Skill Category, Competency Category, Skill, Question, SBT Room, OSCE equipment/items/sections, Final-Reviewer skill, Notification template, Alert rule, Equipment inventory, and User. No Add button is a dead end anymore.
- **Doc impact:** DRD §6.2 — admin create/delete flows are real (form on add, confirm on delete); config import/export dropped.
