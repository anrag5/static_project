# Wireframe Change Log — Session 4 (for Docs Sync)

> **Working file:** `CBT-SBT Wireframe.html`
> **Purpose:** running list of changes made from this session onward, written so they can be pasted into the Claude doc chat to update the DRD / Solution Overview.
> **Why a new file:** `CHANGES_SESSION_3.md` (and the earlier `CHANGES_SESSION_2.md` / `CHANGES_FOR_DOCS.md` / `WIREFRAME_UPDATES.md`) have been shared to the docs chat and are now frozen — all new changes are logged here.
> **Session start:** 1 June 2026

Each entry notes: **what changed**, **where** (screen / element), **why**, and **doc impact** (which spec section to update, if any).

---

## ✅ Applied changes

### 1. Exam Controller dashboard — "Recent Activity" card removed
- **What changed:** removed the **Recent Activity** card (the Time / Action / Subject / Outcome table) from the **Exam Controller → Operations Dashboard**.
- **Side-effects handled:** the on-site reschedule logic previously *prepended* its rows into this table and early-returned if the table was missing. Reworked `renderControllerReschedules()` so the **on-site reschedule banner still appears** (it no longer depends on the table); dropped the now-dead "See Recent Activity below" wording from that banner and removed the orphaned `_ctrlActivityOrig` variable.
- **Doc impact:** DRD/Solution Overview — the Exam Controller dashboard surfaces KPIs, live batch progress, and quick actions, but no per-dashboard activity-log feed. (Audit history, if needed, lives in the dedicated audit log, not on this dashboard.)

### 2. Examiner → Candidate Desk — "Photo" & "Assign slot" buttons wired up
- **What changed:** the **Photo** button (Sneha Patil row) and **Assign slot** button (Karthik Nair row) in the Examiner Candidate Desk table were dead (no handler). Both now open desk-side action modals built on the existing `ex-modal` infrastructure:
  - **Photo** → identity-photo capture/review modal (terminal-cam preview + audit note). On confirm, the row's **Photo** cell flips to "Done" and toasts "Identity photo captured · audit-logged".
  - **Assign slot** → assign-CBT-slot modal with **free terminal** + **start time** pickers. On confirm, the row's **CBT slot** cell fills (e.g. `T-09 · 11:15`), **CBT status** flips to "Scheduled", and toasts confirmation.
- **Why:** desk-side fallbacks for when the terminal self-photo fails or a candidate arrives without a pre-assigned terminal.
- **Doc impact:** DRD/Solution Overview — note the Examiner can capture identity photos and assign CBT terminals/slots from the Candidate Desk as on-site fallbacks; both actions are audit-logged.

### 3. Examiner → Candidate Desk — unified action-button look & feel
- **What changed:** the row buttons in the Candidate Desk table were a mix of `primary` (orange), `secondary`, and `ghost` styles, and two were **icon-only** "eye" buttons with no label. Standardized **every clickable item** in the table to one treatment: `btn secondary sm`, each with **icon + text label**, dropping the ad-hoc inline padding/font overrides so they inherit consistent sizing.
  - Added a **"Monitor CBT"** label to the two previously icon-only eye buttons (Fatima, Divya).
  - Relabelled the photo action **"Capture photo"** (was "Photo") for verb-noun consistency.
  - Resume SBT / Plan SBT / Mark arrived dropped their orange `primary` accent for the uniform secondary style.
  - The JS-injected per-row **"Manage"** button (`ex-manage-btn`) was also brought into line — `btn ghost sm` → `btn secondary sm` with inherited sizing — so it matches the adjacent action buttons.
- **Why:** consistent, legible affordances across the desk table — no orphan icon-only buttons.
- **Doc impact:** none (visual consistency only).

### 4. Examiner → Candidate Desk — table sorted by candidate name
- **What changed:** the Candidate Desk table rows are now ordered **alphabetically by candidate name** (Anjali Gupta → Vikram Shetty), replacing the previous workflow/stage ordering.
- **Note for docs:** the three SBT action buttons (**Resume SBT**, **Track SBT**, **Skills**, plus **Plan SBT**) are the *same action* (`openSbtCandidate`) with **state-aware labels**: Resume = SBT in progress (carry-over), Track = SBT actively progressing, Skills = all 8 done, Plan = CBT cleared but SBT not yet started. Flagging in case the spec wants these consolidated to a single consistent label.
- **Doc impact:** minor — note the desk table default sort is by candidate name.

### 5. Examiner → Candidate Desk — filter bar (incl. Returning students)
- **What changed:** added a segmented **filter bar** above the table: **All · Returning students · In SBT · CBT cleared · Awaiting CBT · Not arrived**. Each row carries `data-tags`; the live count updates as you filter.
- **Doc impact:** note the desk supports segment filtering (returning candidates, SBT-active, CBT-cleared, awaiting CBT, not-yet-arrived).

### 6. Examiner → Candidate Desk — column restructure
- **What changed:** merged **CBT status + Result** into one **"CBT outcome"** column (e.g. "Pass · 78 / CBT completed", "CBT cleared · 09 Dec · carry-over", "In progress", "Scheduled"). Added a dedicated **"SBT"** column showing **completed-of-total** with a mini progress bar (e.g. 5 / 8); shows "Not started" for CBT-cleared-but-SBT-not-begun and "—" where not applicable.
- **Internal:** the reschedule / withdraw / undo and the photo/assign-slot handlers were updated to the new column indices (outcome now in one cell, SBT untouched). The previous Resume/Track/Skills/Plan SBT buttons are replaced by the SBT progress column + the new student-view; the live SBT skill plan is now reached from the candidate's View page.
- **Doc impact:** update the desk table schema — CBT outcome is a single column; SBT progress is its own column.

### 7. NEW — Candidate 360 (student view page) + "View" button
- **What changed:** every desk row now has a **View** button opening a new **Candidate 360** screen (`a-student-view`) — a read-only full-journey view showing: header (name, role, returning/on-site badges), an **exam-journey stepper** (Registered → Arrived → Identity photo → CBT → SBT → Result), a **CBT card** (slot, score, photo, arrival), and an **SBT card** (per-skill status list + progress, with "Open live skill plan" for in-progress candidates). Returning students show the carry-over CBT and Day-1 context. A **Manage** shortcut jumps back to the desk's examiner actions.
- **Why:** answers "show the student's complete flow including CBT, SBT and arrival (incl. returning)" — yes, it makes sense; it's the Candidate Explorer (360) carried over from Session 3.
- **Doc impact:** add the Candidate 360 / student-view page to the Examiner role (read-only, audit-logged).

### 8. Mark-arrived button wired
- **What changed:** the previously dead **"Mark arrived"** buttons (not-yet-arrived rows) now flip the row to arrived, surface the Capture-photo / Assign-slot actions, add the Manage action, and toast.
- **Doc impact:** none.

---

## ❓ Open question raised this session — "list of ALL candidates"
- The user asked whether we need a roster of **everyone**: already gave CBT/SBT, scheduled today, scheduled later.
- **Recommendation:** Yes, but it's a *different surface* from today's on-site Candidate Desk. The desk = today's exam-day cohort (now filterable by segment). A cross-date **Candidate Registry** (Admin/Controller) spanning past sittings, today, and future schedules — searchable, status-faceted, each opening the same Candidate 360 — is genuinely useful and complements (doesn't duplicate) the desk. **→ Built — see item 9.**

### 9. NEW — Candidate Registry (cross-cycle roster)
- **What changed:** added a **Candidate Registry** screen under the **Exam Controller** (`b-registry`, in the controller sidebar). It's a searchable, faceted roster of **every candidate across cycles** — past/completed, today's desk cohort, and future-scheduled — 28 sample candidates total.
  - **Stats row:** Total · Certified · On today's desk · Scheduled.
  - **Search** by name / NRS ID / batch; **filter chips:** All · Completed · Today · Scheduled · Certified · Did not clear · Returning.
  - **Columns:** Candidate · Role · Batch / Stage (with Today/Scheduled/Completed chip) · Exam date · CBT · SBT · Result · View.
  - Each **View** opens the same **Candidate 360** page.
- **Candidate 360 upgraded** to serve all three segments: certified past candidates show a **Certificate card** + completed journey; "did not clear" show a not-certified state; scheduled candidates show an upcoming journey (arrival/photo/CBT pending with the future exam date). The 360's **Back** button and **Manage** action are now context-aware — Back returns to wherever you came from (desk or registry), and Manage only appears for today's on-site candidates.
- **Doc impact:** add the Candidate Registry to the Exam Controller role (cross-cycle, read-only drill-through to Candidate 360). Note it complements — does not replace — the exam-day Candidate Desk. Could also be surfaced to Admin (ties into the carried-over "complete view access for Admin" item).

### 10. Candidate Registry added to the Examiner panel too
- **What changed:** added the same **Candidate Registry** to the **Examiner** sidebar (`a-registry`) as a read-only lookup. The registry render/filter/search logic was refactored to be **prefix-driven** (`reg` = controller, `areg` = examiner) so both screens share one dataset and one code path but keep **independent filter/search state**.
- **Examiner framing:** subtitle/footer emphasize *lookup* (esp. checking a **returning candidate's carry-over history**); header action links across to "Today's desk" instead of an Export button.
- **360 origin-aware back:** opening a candidate from the examiner registry returns to the examiner registry; from the controller registry returns there; from the desk returns to the desk.
- **Doc impact:** the Candidate Registry now appears for **both** Examiner (on-site lookup) and Exam Controller (cross-cycle oversight), backed by the same record set.

### 11. Examiner — pending-SBT desk rows, multi-day attendance, 360 header actions
Three linked refinements (clarifying that the **Skill Plan** page = interactive room-routing tool, and **Candidate 360** = read-only full journey):
- **a) Desk "View" → "Skill plan" for pending SBT.** On the Candidate Desk, any candidate who has **cleared/passed CBT but still has SBT outstanding** now shows a **Skill plan** action (opens the live skill-plan page) instead of **View**. Applies to Arjun Rao, Meena Pillai, Pooja Hegde, Latha Reddy, Ramesh Iyer. Completed (8/8), failed-CBT, and awaiting-CBT rows keep **View** (→ Candidate 360).
- **b) Candidate 360 — multi-day attendance log.** When a candidate attended across **multiple days**, the 360 now shows an **"Attendance across days"** table: Visit (Day 1/2/3) · Date · Arrival time · Purpose (CBT / SBT) · **Reason for visit** (why they returned — e.g. "CBT cleared on Day 1 — SBT scheduled after results", "Centre ran out of room availability on Day 2 — returned to finish skills 6–8"). Built for returning/carry-over candidates (Ramesh = 3 visits, Latha = 2, Priya Deshpande = 2). Single-day candidates don't show the table.
- **c) Candidate 360 — Manage & Skill Plan in the header.** The top profile box now carries the **Skill plan** + **Manage** actions together **when an SBT is pending on that date** (today's in-progress candidates). The duplicate "Open live skill plan" button was removed from the SBT card. Past/completed and scheduled candidates show no live actions (read-only history).
- **Doc impact:** desk action is stage-aware (Skill plan for pending SBT, else View → 360). Candidate 360 documents a multi-day attendance/reason log and surfaces live SBT actions in its header only while an SBT is pending.

### 12. Candidate 360 — attendance table now always shown (incl. single-day)
- **What changed:** the **Attendance** table now renders for **every** candidate, not just multi-day ones. Single-day candidates get a synthesized one-row entry (Day 1 · date · arrival · purpose · reason "Scheduled exam day for &lt;batch&gt;"). Heading reads **"Attendance"** for one visit and **"Attendance across days"** for two or more; not-yet-arrived candidates show an "expected" arrival state.
- **Doc impact:** the attendance/visit log is a standard section of Candidate 360 for all candidates (one row per visit).

### 13. Exam Controller — own internal Candidate 360 (read-only)
- **What changed:** the Exam Controller registry's **View** now opens a **duplicated Candidate 360 inside System B** (`b-student-view`, controller chrome) instead of jumping into the examiner's System A page — so the controller stays in their own context. The render is parametrized (`renderStudentView('sv')` examiner / `renderStudentView('csv')` controller) so both pages share one code path and the same data.
- **Read-only:** the controller version shows the identical full journey (header, stepper, attendance log, CBT/SBT/result cards) but **no action buttons** — no Manage, no Skill plan. **Back** returns to the controller registry.
- **Doc impact:** Exam Controller has a read-only Candidate 360 reachable from its registry; same content as the examiner's, minus on-site actions.

### 14. Exam Controller — control cleanup (removed chrome)
- **Removed** the **"Active exam day · live metrics"** status pill from the Operations Dashboard header.
- **Removed** the **Filters** button from the **Sign-up Approval** page and the **Re-evaluation Queue** page.
- **Removed** the **Export CSV** button from the **Candidate Registry** header.
- **Removed** the **Save assignments** button (assessor/assignment page).
- **Doc impact:** none (control/chrome trim only).

### 15. "Evaluator" → "Assessor" everywhere · "Final Reviewer" kept app-wide · add/edit assessors
- **Decision (confirmed with user):** standardize on **"Assessor"** for the scoring role everywhere, and keep the lock/sign-off role as **"Final Reviewer"** consistently across the whole app (the two are deliberately different functions — assessors score, the Final Reviewer verifies and locks the combined outcome; the self-review conflict flag depends on that distinction).
- **Rename — "Evaluator" → "Assessor"** across all user-facing text: controller "Assessor Assignment" page title + sidebar/bottom-nav, "Assessor Progress", the assessor's OSCE **"Assessor's signature"**, and Analytics ("assessor-wise scoring insight", "Assessor calibration", "Assessor Calibration" report). (Internal identifiers like the `b-evaluators` screen id / `.evaluator-sig` class are unchanged — not user-visible.)
- **"Final Reviewer" retained app-wide** — the page-level "Final Assessor" wording I'd briefly introduced was reverted back to "Final Reviewer" so the term is consistent with Re-evaluation routing, Certificate Release, the Assessor's Final Reviews screen, batch details, certificate copy and audit logs.
- **New — Assessor directory (Exam Controller):** roster card on the Assessor Assignment page; **Add assessor** (header) and **Edit** (per row) open a form with name / email / scope / **Designation** (Assessor only · **Also a Final Reviewer**). Saving adds/updates the row and shows a **Final Reviewer** badge when designated. Audit-logged + toasted.
- **Doc impact:** Exam Controller owns assessor lifecycle (create/edit) and can elevate any assessor to also serve as the batch **Final Reviewer**. Terminology: scoring role = **Assessor**; final lock/sign-off role = **Final Reviewer** (unchanged), app-wide.

### 16. Exam Controller panel rework — Phase A: Live Exam Day (read-only oversight)
- **Context:** agreed restructure of the controller panel around its real workflow (Intake → Plan → Run → Score & Certify → Insight), shipped in phases. This is Phase A.
- **What changed:** new **Live Exam Day** screen (`b-live-exam`, second in the controller sidebar after Dashboard) — a single combined, **read-only** oversight board:
  - **Today's funnel** (5 KPIs): On-site · CBT in progress · CBT cleared→SBT · SBT in progress · Completed all skills.
  - **CBT Hall** live-sessions table (terminal · candidate · role · elapsed · status), mirroring the examiner CBT monitor.
  - **SBT Rooms** grid (8 rooms R-01…R-08) with live occupancy, per-candidate skill progress + elapsed, and free-room state — sourced from the same `SBT_POOL`/`SBT_ROOMS` the examiner uses (6 occupied, R-04 & R-07 free).
  - **Read-only by design:** zero action buttons; a "View only" lock badge + footer note that arrivals/photos/allocation/scoring are performed by the Examiner & Assessors; audit-logged.
- **Doc impact:** Exam Controller gains a read-only live-floor view (situational awareness) with no on-site action capability.

### Phases B–D — planned (not yet built)
- **B:** split Assessors into a people page (roster + performance/calibration); fold per-batch assessor assignment into Batch detail.
- **C:** pipeline Calendar; remove *Upcoming Examination Events* (→calendar) and delete *Recent Batch Operations* from the Batches page.
- **D:** decouple Approvals (eligibility) from scheduling; add stage filter + one contextual action/row to the Candidate Registry ("Approved · awaiting scheduling").

### 17. Exam Controller rework — Phase B: Assessors page + assignment folded into Batch detail ✅
- **New — Assessors page (`b-assessors`)**, replacing "Assessor Assignment" in the controller sidebar (now labelled **"Assessors"**). Global people-management surface:
  - Stats (assessors · Final Reviewers · assigned this cycle · pending recordings).
  - **Assessor directory** (roster) — add/edit assessors + Final Reviewer designation (moved here; `#assessor-roster` now lives only on this page).
  - **Performance across all active batches** — the per-assessor throughput / avg / flags table (moved here).
- **Assessor Assignment (`b-evaluators`) is now batch-scoped** and reached from the **Batch detail** ("Assign assessors for this batch" button) — not from the main nav. Retitled **"Assessor Assignment · BATCH-ICU-2425-A"** with a **Back to batch** action. It keeps the per-skill assignment, Final Reviewer picker, and Conflicts; the global roster and cross-batch performance table were removed (they live on the Assessors page).
- **Round-trip verified:** Cycles & Batches → batch detail → Assign assessors → Back to batch.
- **Doc impact:** assessor *people management + performance* (global) is separated from *per-batch skill→assessor assignment* (inside batch detail). Resolves the "mixed up" assessor page.

### Phases C–D — planned (not yet built)
- **C:** pipeline Calendar; remove *Upcoming Examination Events* (→calendar) and delete *Recent Batch Operations* from the Batches page.
- **D:** decouple Approvals (eligibility) from scheduling; add stage filter + one contextual action/row to the Candidate Registry ("Approved · awaiting scheduling").

### 18. Exam Controller rework — Phase C: Exam Calendar + Batches declutter ✅
- **New — Exam Calendar (`b-calendar`)**, in the controller sidebar under "Plan" (right after Cycles & Batches). A month grid of the candidate pipeline:
  - **Month stats** (exam days · scheduled events · batches active · candidates sitting) for the visible month.
  - **Calendar grid** with per-day event chips colour-coded by type (**CBT** blue · **SBT** amber · **Release** green), a legend, and prev/next month navigation (Jan↔Feb 2025 carry data).
  - **Day pipeline panel:** click any day → that day's events (batch, title, location/examiner, candidate count, live/scheduled/done state) with a "Candidates" link.
- **Batches page decluttered:** removed **Upcoming Examination Events** (now the calendar) and deleted **Recent Batch Operations**. A slim "Exam schedule moved to the Calendar → Open Exam Calendar" pointer replaces them; the page is now batch list + batch detail only.
- **Doc impact:** scheduling/agenda lives in the Exam Calendar (by day, cross-batch); Cycles & Batches is batch management only.

### Phase D — planned (not yet built)
- Decouple Approvals (eligibility) from scheduling; add stage filter + one contextual action/row to the Candidate Registry ("Approved · awaiting scheduling").

### 19. Exam Controller rework — Phase D: Approvals decoupled + Registry scheduling ✅ (final phase)
- **Approvals is now an eligibility gate only.** Removed the **Exam-date confirmation** call-tracker from the Sign-up Approvals page; the page-sub now reads "Eligibility gate — verify documents, then approve or reject. Scheduling happens later in the Registry," and the 4th stat became **"Awaiting scheduling"**. A pointer card ("Approved candidates move to Awaiting scheduling → Schedule in Candidate Registry") replaces the tracker.
- **"Approved · awaiting scheduling" state exists end-to-end.** Added 5 approved candidates (no batch/date yet) to the registry dataset; the **controller** Candidate Registry gains an **"Approved · to schedule"** filter chip, an "Approved" stage badge, and a **"To schedule"** result state.
- **Contextual Schedule action.** Approved rows (controller registry only) show a **Schedule** button → modal to assign **batch + exam date + candidate-confirmation**. On submit the candidate moves Approved→**Scheduled** (batch + date populate, action reverts to View), kept sorted. Verified the full transition.
- **Scoped correctly:** the examiner registry shows neither the Approved chip nor the Schedule action (lookup only) — scheduling is a controller action.
- **Doc impact:** approval = eligibility; scheduling (batch + date assignment, with candidate confirmation) is a Registry action on "Approved · awaiting scheduling" candidates. Completes the *Applied → Approved → Scheduled → Active → Result* pipeline.

---

## ✅ Exam Controller rework — all 4 phases complete
A → Live Exam Day (read-only) · B → Assessors page + batch-folded assignment · C → Exam Calendar + Batches declutter · D → Approvals decoupled + Registry scheduling.

### 20. Live Exam Day — replaced two boxes with a read-only Candidate Desk
- **What changed:** on the controller's **Live Exam Day**, the **CBT Hall live-sessions** card and the **SBT Rooms** grid were replaced by a single **Candidate Desk** table mirroring the examiner's desk — columns **Candidate · Role · Arrival · Photo · CBT slot · CBT outcome · SBT** (progress bar) — for all 14 of today's candidates. The 5-KPI funnel is retained above it.
- **Read-only (no actions):** no Mark-arrived / Capture-photo / Assign-slot / Manage buttons — zero action buttons, a "read-only" badge in the header. Rows are clickable to open the candidate's **read-only 360** (with a "Back to Live Exam Day" return); live-CBT rows are tinted.
- **Doc impact:** the controller's live oversight is a single read-only candidate table (same shape as the Examiner Candidate Desk, minus all actions).

### 21. Exam-date Confirmation (calling) restored — as a tab in Cycles & Batches
- **Context/correction:** Phase D over-removed the outbound **calling worklist** when it decoupled approval from scheduling. Restored it (user chose: tab inside Cycles & Batches + deep-link).
- **Intake pipeline now explicit:** Apply → **Approve** (eligibility) → **Confirm date** (call) → **Batch** (group + dates + admit cards) → Exam.
- **What changed:**
  - **Cycles & Batches** now has two tabs: **Cycles & Batches** and **Exam-date Confirmation**. The confirmation tab restores the call worklist — log-a-call form (candidate · outcome · agreed date) + tracker table (proposed window · call status · attempts · agreed date · action) for the approved candidates (NRS-3101…3105). Confirmed candidates have a **Send to batch** action (opens the batch + date assignment modal → moves them to Scheduled).
  - **Registry reconciled to one source of truth:** the approved-row action changed from the standalone **Schedule** modal to a **Confirm date →** deep-link that opens the Confirmation tab with the candidate pre-selected in the log-a-call form.
  - **Approvals pointer** updated to "Open Exam-date Confirmation" (→ the new tab).
- **Verified:** deep-link round-trip, Send-to-batch → Scheduled transition, and normal nav resets to the Batches tab.
- **Doc impact:** scheduling is a two-part flow — **Exam-date Confirmation** (calling worklist, in Cycles & Batches) then **batching**. The Registry indexes status and deep-links into confirmation rather than scheduling directly.

### 22. Assessors — skill mapping, account controls, and a separate Performance page
- **Add/Edit assessor reworked:** "Scope / specialty" (free text) replaced with **"Skills this assessor can test"** — a multi-select from the skill catalog (an assessor only appears in a skill's picker if it's in their list). The form now also carries **Account status** (Active / Disabled). Edit pre-checks the assessor's current skills.
- **Account lifecycle controls** in the directory: each row has **Edit · Enable/Disable login · Reset password** actions, plus a **Status** column (Active / Disabled, disabled rows dimmed). Disabling revokes sign-in; reset emails a link — both audit-logged/toasted. Directory now shows **Skills assessed** (count + names) and Status columns; sample roster expanded to 5 (incl. one Disabled).
- **Performance moved to its own page (`b-assessor-perf`, "Assessor Performance")** in the controller sidebar after Assessors. More comprehensive: **filter by batch and by skill**, KPI row (recordings · scored · pending · behind), a per-assignment progress table (assessor · batch · skill · recordings · progress · avg · status), and a **batch-level "Send reminder to pending"** action that nudges every assessor with unscored recordings in the current filter. The old in-page performance card became a pointer to this page.
- **Doc impact:** assessors are skill-mapped users with enable/disable + password-reset; scoring performance is a dedicated, batch/skill-filterable monitoring page with batch-level reminders.

### 23. Cycles & Batches — full batch-detail management page (absorbs Assessor Assignment)
- **Batch list:** removed the inline right-side **detail card**; the list is now full-width and the **"Role" column is replaced by a "Name"** (human-readable batch name, e.g. "ICU Nurse — Jan Cohort A"; code shown beneath). Clicking a row opens a dedicated page.
- **New full Batch Detail page (`b-batch-detail`):** header (name/code/status + Edit · Add candidates · Resend admit cards), a **Batch details** grid (name, code, role, cycle, candidates, CBT date, SBT dates, examiner, admit cards, completion) — **SBT rooms removed** (rooms are allocated live on exam day by the Examiner, not pre-assigned; noted on the page), a **candidate roster**, and — per the follow-up — the **Assessor assignment** folded in (per-skill assessor pickers + Scored/Pending, **Final Reviewer** picker, and the self-review **Conflicts** check). The standalone Assessor Assignment page (`b-evaluators`) is retired (unreachable).
- **"Log call"** in Exam-date Confirmation is now wired: it focuses the log-a-call form with that candidate pre-selected so you record the call **outcome** (confirmed / no answer / reschedule / unreachable / declined) and **agreed date**. SMS button also wired.
- **Doc impact:** a batch is managed on one full page (details + roster + assessor assignment + Final Reviewer); SBT rooms are not a batch attribute; batches carry a human name. "Log call" = record an outbound call attempt's outcome against an approved candidate.

### 24. Exam-date Confirmation — "Log call" now opens a popup
- **What changed:** per-row **Log call** opens a **modal** (Call outcome · Agreed/proposed date · Notes) instead of scrolling up to the top form. Submitting updates that candidate's row in place — call-status badge, attempts +1, agreed/proposed date, and (on "Confirmed") the action flips to **Send to batch**. SMS stays a quick row action.
- **Doc impact:** logging a call is a per-candidate modal action on the confirmation worklist.

### 25. "Candidate Registry" → "All Candidates" + dropdown filters (both panels)
- **Renamed** the page (title + sidebar nav) to **All Candidates** on both the Exam Controller (`b-registry`) and Examiner (`a-registry`) panels.
- **Added dropdown filters** above the table — **Role**, **Batch**, **CBT** (cleared · scheduled · awaiting · in progress · did not clear), and **Exam date** — populated from the data and combined with the existing stage chips + search. Verified filtering (e.g., Role = ICU Nurse, CBT = Cleared).
- **Doc impact:** the cross-cycle candidate index is "All Candidates," faceted by stage chip + role/batch/CBT/date dropdowns + free-text search.

### 26. Candidate 360 — application, call history & SBT scores
- **Application & contact box:** Applied on (date/time), Application ID, Payment, Approved on, Phone, Email, and verified-documents chips.
- **Exam-date call history box:** the confirmation call log (When · Outcome · Agreed date · Logged by), synthesized by stage when not supplied.
- **SBT scoring:** once scored (certified/failed or flagged), each skill shows its **per-checkpoint score (out of 23) + Pass/Fail** and the card header shows an **aggregate SBT score %**; before scoring, done skills read "Performed · awaiting score".
- **Still-missing candidates for a fuller 360 (proposed, not built):** communications/notifications log (admit card, SMS, emails sent), re-evaluation requests & outcomes, a final-score breakdown (CBT + SBT → weighted final), and a full audit/activity timeline. Awaiting your pick.
- **Doc impact:** the 360 now spans application → contact → calls → attendance → CBT → SBT scores → result.

### 27. Candidate 360 — Communications log + removed Back link
- **Added Communications log** card (When · Channel · Message · Status) listing notifications sent to the candidate — application received, approval, exam-date confirmation SMS, admit card, result/certificate — synthesized by stage.
- **Removed the "Back to registry / Back to desk" link** from both 360 screens (not needed; navigate via the sidebar).
- **Doc impact:** the 360 includes an outbound communications log; no back link.

### 28. Administrator panel — batch of fixes
- **Notification Templates page** now opens — the nav item had **no matching pane**; added a full pane (templates list: fires-on · channels · status · Edit, with placeholder guidance and Add/Edit modal).
- **Platform Settings** — removed the **Cameras & Network** and **Integrations** cards.
- **Camera stream details** — added a **Stream / RTSP** column to both the CBT-hall monitoring cameras and the Zones (common-area) camera tables.
- **Skill add/edit** — "Role" is now a **multi-select** (a skill can map to many roles).
- **Role add/edit** — the Skills picker is a **searchable** multi-select over a large catalog (40 sample skills) so picking from ~500 is easy; type-to-filter.
- **Role edit button** now works (opens an in-place edit modal) — on the 5 roles and on newly-added rows.
- **Question Bank** — added a **View / edit** action per question (modal showing the 4 options + correct answer); the table previously had no way to see options or edit.
- **Doc impact:** Admin taxonomy supports many-to-many skill↔role mapping with searchable selection; notification templates are a managed list; camera config exposes stream URLs; question bank items are viewable/editable.

---

## ⏸ Held — do NOT apply until confirmed

*(none yet)*

---

## 📝 Carried-over open items (from Session 3)

*(confirm/close as decisions land)*
- **Zones Camera** "same flow as SBT room addition" — built as the room-style add modal; confirm that's the intended interpretation (vs a full per-zone list-detail editor).
- **Final Reviewer** assignment removed from Admin Setup — deferred to the Exam Controller build.
- **Assessor — Auto/Manual governance**: `b-final` lets the reviewer flip a mode the spec says Admin sets per role.
- **Project-wide identity**: the student portal still shows "Riya Sharma" for NRS-2891; a separate NRS-2884 also uses "Riya Sharma" — needs a dedicated identity-unification pass.
- **Exam-date logic**: several assessor recording/submission dates predate the SBT window — broader date reconciliation pending.

### Next-up (discussed, not yet built)
- **Candidate Explorer (360)** — read-only full-journey view for Admin.
- **Reports rework** — turn Reports & Analytics into a live drill-through hub (funnel, operational-health, quality dashboards); reconcile remit vs the Controller's analytics.
- **Complete view access for Admin** — "view-as (read-only)" pattern across roles, Certificate Registry, Recordings Library, with Admin-view audit logging.
