# Wireframe Change Log — Session 2 (for Docs Sync)

> **Working file:** `CBT-SBT Wireframe.html`
> **Purpose:** running list of changes made from this session onward, written so they can be pasted into the Claude doc chat to update the DRD / Solution Overview.
> **Why a new file:** `CHANGES_FOR_DOCS.md` and `WIREFRAME_UPDATES.md` are already shared in the docs chat and frozen — all new changes are logged here instead.
> **Session start:** 31 May 2026

Each entry notes: **what changed**, **where** (screen / element), **why**, and **doc impact** (which spec section to update, if any).

---

## ✅ Applied changes

### 1. Removed all Export / Import / Print buttons
- **Where:** across the whole wireframe (all roles).
- **What changed — removed:**
  - **Export:** "Export Report" (`b-admin`), "Export" (`b-approvals`), "Operations Report" (`b-controller-dash`), "Export List" + "Export released list (CSV)" (`b-certificate-release`), "Export CSV" + "Export PDF" (`b-audit`), and the per-row **PDF / CSV** export buttons on both report tables (`b-analytics` rubric reports ×5, `b-reports` standard reports ×7 = 12 rows). The now-empty trailing action column was dropped from both report tables.
  - **Import:** "Bulk Import" (Admin Setup → Skills) and "Bulk Import (CSV/Excel)" (Admin Setup → Question Bank). The adjacent "Add Skill" / "Add Question" buttons keep their right-alignment.
  - **Print:** all 3 "Print" buttons (`b-admit` admit-card actions, `b-certificate-release` sub-header, `b-reports` actions).
- **Kept (intentionally):** the candidate's own document downloads — Download Admit Card (PDF), Download Receipt (PDF), certificate Download PDF, Download score sheet — and the application **document-upload** buttons. These are personal-file actions, not data export/import.
- **Why:** declutter the wireframe of data-transfer/print chrome per request.
- **Doc impact:** none structural — removes export/import/print affordances only. If the DRD specifies report export (CSV/PDF) or printable certificates/rosters as a requirement, note that the wireframe no longer surfaces those controls (flag if they should return).

### 2. Admin Console (`b-admin`) — decluttered dashboard
- **Where:** Administrator Dashboard (`b-admin`) content.
- **What changed — removed:**
  - **"Live Activity (Shared backend)"** card (the 4-row live room/assessor feed). It overlapped with "Recent Activity (Live)" and showed Controller/Examiner operational data, not Admin concerns.
  - **"User & Role Management has moved"** blue banner card.
  - **"Audit & Activity Logs"** blue banner card.
- **What changed — layout:** the **"Quick Actions — jump into setup"** card is now **full-width** (removed the 2-column `g2` wrapper it shared with the Live Activity card) and its tile grid went from 2 → **3 columns** so the 9 setup shortcuts read as a clean 3×3 block.
- **Net dashboard:** stat band → full-width Quick Actions → Recent Activity (Live) table.
- **Why:** per request — reduce redundancy and refocus the Admin console.
- **Doc impact:** DRD §6.2 `b-admin` — drop the Live Activity card and the two pointer banners; Quick Actions is the primary console surface. (Note: User Management still lives under Admin Setup → User Management, and Audit & Logs is still reachable from the sidebar / `b-audit` — only the dashboard pointer cards were removed.)

---

### 3. Admin Setup — taxonomy, OSCE, MCQ, zones, final-reviewer, user mgmt
- **Where:** `b-setup` (Admin Setup) and its shared add-form/JS.
- **Nursing Roles — Add form:** "Skills" is now a **multi-select checklist of skills** (pick the skills that make up the role) instead of typing a number. The role's skill count is **auto-derived** from the selections (e.g. "8 skills").
- **Skills — Add form:** now captures the **full OSCE checklist** (the exact steps the Assessor scores) via an inline checklist builder (add/remove rows). The **total checkpoints is auto-calculated** from the items — the old fixed "Checkpoints: 23" number field is gone. Added a Code field.
- **OSCE Templates menu removed:** the separate "OSCE Templates" tab/pane is deleted. The OSCE checklist is now **managed on the Skills page** — the full checklist editor (real 23-step Oral Temperature Monitoring example, scoring criteria, equipment + procedure sections, add/save) now lives under the Skills master list. The standalone "Total checkpoints" field is marked **· auto** (auto-calculated from the items).
- **Question Bank — Add form:** questions are now properly **MCQ** — four answer-option text inputs (A–D) each with a radio to **mark the correct answer**, replacing the old "Correct option" dropdown. The Correct column records the chosen letter.
- **Zones Camera:** "Cameras & Zones" **renamed to "Zones Camera"** and **moved out of the SBT Setup group** into a new **Facility** group. Adding a camera now uses the **same modal flow as adding an SBT room** (an "Add camera" button → modal → appended to the registry), replacing the bespoke inline form. Registry is full-width.
- **Final Reviewers removed (for now):** the "Final Reviewers" tab + pane are removed from Admin Setup (this is the Exam Controller's job — to be added later). Also removed the Final Reviewers quick-action tile on `b-admin` and the "assign Final Reviewers" phrase in the Admin role-picker description.
- **User Management:** removed the **"Assigned Scope"** column; the row **"⋯" menu now works** — it opens an actions popover (Edit user · Reset password · Change role/status · Deactivate).
- **Doc impact:** DRD §6.2 `b-setup` — (a) Nursing Role = a set of selected Skills; (b) each Skill owns its OSCE checklist, total checkpoints auto-calculated, no separate OSCE Templates screen; (c) CBT questions are MCQ with options + a marked correct answer; (d) "Cameras & Zones" → "Zones Camera" under a Facility group, added like SBT rooms; (e) Final-Reviewer assignment is **not** an Admin Setup function (Controller-owned, deferred); (f) User Management drops the assigned-scope column.

---

### 4. Skill setup reworked — Add basics first, manage OSCE checklist on its own page
- **Where:** `b-setup` → Skills, plus a new drill-down page.
- **Add Skill** no longer asks for the checklist. The modal is now just **Code · Skill name · Category · Role** — a skill is created first, with its checklist set up afterward.
- **Skills master table** gains a **"Manage checklist"** action button per row (and a new action column). New skills show **"Not set"** in the OSCE Checklist column until a checklist is built.
- **New page — Manage OSCE Checklist** (`data-pane="skill-checklist"`, reached only via the Manage button; not in the sidebar). It shows the skill name/code/**category**, pass threshold, the binary 0/1 scoring criteria, and the section/checkpoint editor. **"← Back to Skills"** returns to the list.
- **Drag & drop:** both **sections** and **checkpoints** can be reordered by dragging their grip handle (checkpoints can also move between sections). Add/remove sections and checkpoints, rename inline, and toggle a section **Scored / Not scored** (e.g. Equipment is not scored).
- **Total checkpoints auto-calculated** from the scored checkpoints, shown live in the header; saving writes the new count back to the skill's row.
- The previously-inline OSCE editor that briefly lived under the Skills list (from change #3) is removed in favour of this dedicated page.
- **Why:** per request — separate skill creation from checklist authoring; give the checklist a proper editor with drag-drop ordering.
- **Doc impact:** DRD §6.2 `b-setup` — Skills create-then-configure flow: (1) add a skill with code/name/category/role; (2) "Manage checklist" opens a dedicated OSCE editor (sections + checkpoints, drag-reorderable, scored/non-scored sections, pass threshold, auto-calculated total). No checklist is entered at skill-creation time.

### 5. Skill checklist — versioning + version history; removed "Preview as Assessor"
- **Where:** `b-setup` → Manage OSCE Checklist page (`skill-checklist`).
- **Versioning:** each skill checklist now carries a **version**, shown as a chip in the header (e.g. `Version v3`). **Saving creates a new version** (increments the number) and records a history entry (version, date, author, note). Save now stays on the page so the bump is visible.
- **Version history:** a **"Version history"** button opens a modal listing every version newest-first — version badge, change note, author · date, the **current** version flagged, and a **Restore** action on past versions.
- **Removed** the **"Preview as Assessor"** button.
- Seeded sample history (Oral Temperature Monitoring at v3 with 3 entries; IV Cannulation at v1); new checklists start at v1.
- **Doc impact:** DRD §6.2 `b-setup` — OSCE checklists are versioned; saving creates a new version; a version-history view (with restore) is available; no "Preview as Assessor" affordance.

### 14. Assessment View — Annotations moved above the score detail
- In the read-only Assessment View modal, the **Annotations** section now sits **above the scoring legend + checklist** (right under the 4-camera strip), so reviewers see the recording's annotations before the per-checkpoint detail.

### 15. Video Review — synced 4-camera grid with one shared control bar + click-to-zoom
- Replaced the single-focused-feed + thumbnail-strip player on `b-eval-review` with a **2×2 grid showing all four cameras at once** (so the Assessor sees every angle in one glance), driven by **one shared control bar** (play, frame-step, ±15s, timecode, speed pills, volume, fullscreen) that governs all feeds in sync.
- **Click any camera to zoom**: it goes full-width with the other three as a thumbnail strip below; a **Grid** button (and the toolbar grid icon) restores the 2×2 view.
- **Doc impact:** DRD §6.2 `b-eval-review` — the player shows all 4 synchronized camera angles simultaneously with a single transport control; any angle can be zoomed.

## 🟡 Open / pending decision

### 13. Final Review table + Assessment View — annotations & 4 cameras
- **`b-final` per-skill table:** removed the **Assessor** column; added an **Annotations** count column (blue bookmark badge per skill; "—" when none). Tfoot total adjusted.
- **Assessment View modal** now shows **all 4 cameras** (CAM-1 Patient wide · CAM-2 Sterile field · CAM-3 Hand detail · CAM-4 Front in a 2×2 grid) instead of a single feed, plus an **Annotations (N)** section listing the timestamped annotations (negative ones in red). Annotation count flows from the table row into the modal.
- **Doc impact:** DRD §6.2 — Final Review per-skill table drops Assessor, shows annotation counts; the read-only Assessment View exposes all four camera angles and the recording's annotations.

### 12. Final Review redesigned (verdict-hero) + reusable read-only Assessment View
- **`b-final` rebuilt to the "verdict hero on top" layout (option A):** a prominent **Final score 81.4% + Pass badge**, a **CBT 30% / SBT 70% composition bar** with a threshold marker, and **CBT demoted** to a quiet muted line ("CBT 78/100 · Pass — auto-scored, not assessed here") — SBT is the focus. Added a **Candidate 3 / 24 + prev/next stepper** to move through the batch. Per-skill SBT table + decision card retained below.
- **Reusable read-only "Assessment View" modal** (`openAssessmentView`) — the single template shown for **every "view" of a completed assessment**: skill + candidate + code, **Locked · read-only** badge, a watermarked view-only video strip, the score (X/Y · %), the binary scoring legend, and the **checklist with per-checkpoint ✓1 / ✗0 results** (read-only), plus the assessor signature. Replaces opening the editable scorer.
- **Wired everywhere:** each **per-skill row on Final Review** now has a **view icon** → opens the modal for that skill (`openSkillView`); the **Submitted** and **Flagged** "View" buttons open the same modal via a row reader (`openAssessmentViewFromRow`).
- **Doc impact:** DRD §6.2 — Final Review leads with the locked outcome + score composition (CBT de-emphasised); a consistent read-only Assessment View is used wherever a completed skill assessment is viewed (Final Review per-skill, Submitted, Flagged), distinct from the live scoring screen.

### 11. Video Review — Annotations
- Added an **Annotations** card to the left column of `b-eval-review` (where the removed Examiner Observations card was). Shows a timestamped list (timestamp in blue; negative observations in red), an **"Add annotation at {current time}"** box with a "Type your observation…" textarea, and a **Save Annotation** button that appends a new annotation at the current playback time and clears the box. Seeded with 3 example annotations.
- **Doc impact:** DRD §6.2 `b-eval-review` — the Assessor can add timestamped annotations to a recording while reviewing (distinct from scoring the checklist).

### 10. Fix — "Review" firing "Assessor Journey complete!"
- **Bug:** on My Skill Assessments (`b-eval-dash`), the **Review** and **Continue** buttons used `currentJourney ? navigateNext() : show('b-eval-review')`. When a guided journey was active, clicking Review **advanced the journey** (showing "Assessor Journey complete!" at the last step) instead of opening the recording.
- **Fix:** both buttons now always **open the Video Review** (`show('b','b-eval-review')`), regardless of journey state. The guided walkthrough still advances via its own journey nav bar.
- **Doc impact:** none — interaction fix.

### 9. Assessor panel — action trims + Save-with-confirm on final score
- Removed **"Flag for Review"** (from both `b-eval-review` footer and `b-final` page actions), **"Add Note"** (`b-eval-review` header), the **"Switch to Final Reviews"** link (`b-eval-dash`), the **"Assessments"** link (`b-final-batches`), and **"Lock Final Score"** (`b-final`).
- **Final score box** (`b-final` Auto-computed Final Score card) now has a **"Save final score"** button that opens a **confirmation pop-up** ("Save final score" · "Save and lock" — warns the score is final and changes need a re-evaluation request). This replaces the old page-level Lock button.
- `b-final` page actions now retain only the **← batch** back link and the Auto/Manual toggle.
- **Doc impact:** DRD §6.2 — locking the final score is an explicit Save action inside the score card, gated by a confirmation dialog; per-screen flag/note/cross-nav shortcuts removed.

### 8. Assessor panel — trims per request
- **Completed tab removed** from My Skill Assessments (`b-eval-dash`) — it duplicated the Submitted page. Tabs are now Pending / In Progress.
- **Examiner Observations removed** from the Assessor's view — both the card on `b-eval-review` and the card + the "Examiner Notes" stat tile on `b-final` (the Assessor doesn't need facilitation context). The on-site Examiner's own `a-room-detail` observations are untouched.
- **"Streaming on-demand from college storage"** line dropped from the `b-eval-review` sub-header.
- **SLA concept removed entirely:** `b-eval-dash` (column, sort option, footer note, renderer cell), the Controller's `b-evaluators` ("Conflicts & SLA" → **"Conflicts"**, the SLA facts table, and the progress-table SLA column), and Platform Settings (**Approval SLA** + **Assessor SLA** rows). The self-review conflict info is preserved.
- **Final review page (`b-final`):** the **role is now a prominent chip** ("ICU Nurse") beside the candidate title; **"All assessor scores submitted"** removed from the sub (now just "Batch BAT-2024-07"); the **Status column removed** from the Per-Skill SBT table.
- **Doc impact:** DRD §6.2 — Assessor no longer sees SLA timers or Examiner observations; Final Review shows role prominently and drops the per-skill Status column; Completed assessments live only on the Submitted page. SLA removed platform-wide.

### 7. Assessor panel — interactive scorer, data consistency, nav, cleanup
- **Where:** Assessor screens (`b-eval-review`, `b-eval-dash`, `b-final`, `b-eval-submitted`) + one admin cross-ref.
- **Interactive scorer (`b-eval-review`):** the OSCE scoring panel is now **live and driven by the skill's checklist** (`OSCE_DATA['SK-ICU-09']`) — 23 clickable pass(1)/fail(0) checkpoints that toggle, with the **Equipment section shown as "verified at setup · not scored"** (matching the Skills checklist definition). The header pill, Passed/Failed/Pending summary, and running total all recompute live on a **single /23 denominator** (no more 14/16 vs 14/23 vs 24 confusion; no misleading premature %).
- **Candidate identity:** NRS-2891 unified to **Meena Pillai** across the Assessor panel (`EVAL_DATA`, Submitted list) and the Admin activity cross-ref — matches `b-final` + the `FR_CANDIDATES`/`SBT_POOL` data objects. **CBT score** reconciled (student dash 76% → **78%**, matching `b-final`). **Recording/signature date** for NRS-2891 aligned to **08 Jan** across review + submitted.
- **Self-review math:** `b-final` notice corrected from "2 of 8 skills (IV Cannulation, Oxygen Therapy)" → **"3 of 8 skills (IV Cannulation, Urinary Catheterisation, Oxygen Therapy)"** to match the per-skill table + the Assessor's 3-skill scope.
- **SBT averaging labels:** per-skill table total fixed to **83.0%** (142/171); the SBT-Avg tile keeps **82.9%** (avg of the 8 per-skill %, which the auto-final formula uses) and its sub relabelled "avg of 8 per-skill %" so the two methods are no longer conflated.
- **Navigation:** "Switch to Final Reviews" now opens the **Final Reviews batch list** (`b-final-batches`), not a single candidate's review.
- **Flag vocabulary:** removed the duplicate header **"Flag Concern"** button; the footer **"Flag for Review"** is the single escalation.
- **Cleanup:** stripped the dead hardcoded Assessor sidebars (stale "Audit Trail" / wrong "My Final Reviews" target) — the chrome already renders the correct nav.
- **Doc impact:** DRD §6.2 `b-eval-review` — scoring is interactive, checklist-driven, binary 0/1, single denominator; Equipment is a non-scored section. Candidate identity + CBT/SBT figures reconciled within the Assessor panel.

### Assessor — still to do (deferred, noted)
- **Read-only mode** for `b-eval-review` when opened from **Submitted** (locked) or **Flagged** — currently both open the editable scorer with a live Submit.
- **View/Detail context:** every "View"/"Detail" still opens the same NRS-2891 Oral Temperature sample; rows don't carry their own candidate/skill into the header.
- **Auto/Manual governance:** `b-final` lets the reviewer flip a mode the spec says Admin sets per role.
- **Project-wide identity:** the **student portal** (dashboard/form/cert) still shows **Riya Sharma** for NRS-2891, and a separate **NRS-2884** also uses "Riya Sharma" — needs a dedicated identity-unification pass (out of scope for the Assessor panel).
- **Exam-date logic:** many assessor recording/submission dates (06–09 Jan) predate the SBT window (15–18 Jan on the admit card) — broader date reconciliation pending.

### 6. Consistency fixes — admin identity, skill counts, camera count
- **Admin identity unified to "Anita Desai":** was variously "Anita R.", "Admin (You)", "Anita R. (Admin/Administrator)". Now consistent across Console (Recent Activity), Audit log, User Management (`anita.desai@jhpiego.org`), and the application-review comment. Matches the canonical `ROLE_USER.admin`.
- **Skill counts reconciled:** NICU role **9 → 7 skills** (matches the SBT planner's role→skills config); total skills **500 → 30** (matches the Skill Categories sum: 4+12+6+8) — fixed in the Skills master list footer ("~23 more"), the Console "Master Data" tile ("30 skills", value ~4,900), and the Console quick-action tile ("~30 skills").
- **Camera count locked to exactly 4 per room:** fixed three stale "4–5 cameras" mentions (b-landing SBT feature, Console "Room → Skill mapping" tile, Room↔Skill Mapping tab subtitle).
- **Bonus bug fix:** the Console "Room → Skill mapping" tile contained the literal escape text `\u2192` and `\u20135` (rendering as raw backslash-escapes in the browser) — corrected to a real "→" and "4 cams each".
- **Doc impact:** none — pure data/consistency correction.

### Still to design (next): Audit & Logs + Reports & Analytics
Per the brutal review, these two need a thorough rethink (not yet done):
- **Reports & Analytics** is functionally a dead end after export removal (a table of reports you can't open/run) and duplicates the Controller's `b-analytics`.
- **Audit & Logs** still carries **anomaly** rows/filters and a "report exported" logged-event despite those features being removed; near-empty action bar; filters/saved-views are inert.
- Also pending from the review: purge anomaly ghosts, resolve the "Admin approved sign-ups" contradiction on the Console.

- **Zones Camera "same flow as SBT room addition":** interpreted as matching the room **add** flow (button → modal → row in registry). If you meant the full list-detail editor rooms have (left rail + rich per-zone detail with its own cameras/equipment), say so and I'll build the zone as a room-like entity.
- **Final Reviewers** removed from Admin Setup pending the Controller-side build ("will add later").

---

## ⏸ Held — do NOT apply until confirmed

*(none yet)*
