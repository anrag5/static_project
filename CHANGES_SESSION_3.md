# Wireframe Change Log — Session 3 (for Docs Sync)

> **Working file:** `CBT-SBT Wireframe.html`
> **Purpose:** running list of changes made from this session onward, written so they can be pasted into the Claude doc chat to update the DRD / Solution Overview.
> **Why a new file:** `CHANGES_SESSION_2.md` (and the earlier `CHANGES_FOR_DOCS.md` / `WIREFRAME_UPDATES.md`) have been shared to the docs chat and are now frozen — all new changes are logged here.
> **Session start:** 1 June 2026

Each entry notes: **what changed**, **where** (screen / element), **why**, and **doc impact** (which spec section to update, if any).

---

## ✅ Applied changes

### 1. Export / Import / Print removed everywhere except admit card & certificate
- **What changed:** completed the removal of all **Export, Import, and Print** controls across the wireframe, plus the remaining **Download** buttons — keeping **only** the candidate's **admit card** and **certificate** downloads.
  - Removed in this change: **Download Receipt (PDF)** (payment-receipt page + the Student dashboard "AwaitingApproval" state CTA) and **Download score sheet** (CBT-fail screen + the Student "NotCertified" state CTA).
  - Removed earlier: all **Export** buttons (admin/controller dashboards, approvals, certificate release, audit, report tables incl. per-row PDF/CSV), **Bulk Import** (Skills, Question Bank), and **Print** (admit card actions, certificate release, reports).
- **Kept (intentionally):** the **admit-card** download, the **certificate** download, the application-form **document-upload** buttons, and the Platform Settings **logo "Replace"** — these are data entry / personal documents, not data export/import/print.
- **Doc impact:** DRD — the platform surfaces no data export / import / print affordances; the only downloadable documents are the **admit card** and the **certificate**. If report export (CSV/PDF) or printable rosters were a stated requirement, note they are intentionally not offered in the wireframe.

---

### 2. SLA concept fully removed from all screens
- Removed every remaining trace of the SLA concept (most was stripped in Session 2; this clears the leftovers): the dead `_slaCell()` renderer + the `sla`/`slaC` data fields in the Assessor queue data, the stale "Conflicts & SLA" code comment, and a Controller-dashboard quick-action line ("Oldest: 4 days · SLA: 5 days" → "Oldest: 4 days"). Verified **0** SLA references remain in the wireframe.
- **Doc impact:** DRD — the platform has no SLA timers/turnaround targets on any role's screens.

*(carried over from Session 2 — confirm/close as decisions land)*
- **Zones Camera** "same flow as SBT room addition" — built as the room-style add modal; confirm that's the intended interpretation (vs a full per-zone list-detail editor).
- **Final Reviewer** assignment removed from Admin Setup — deferred to the Exam Controller build.
- **Assessor — Auto/Manual governance**: `b-final` lets the reviewer flip a mode the spec says Admin sets per role.
- **Project-wide identity**: the student portal still shows "Riya Sharma" for NRS-2891; a separate NRS-2884 also uses "Riya Sharma" — needs a dedicated identity-unification pass.
- **Exam-date logic**: several assessor recording/submission dates predate the SBT window — broader date reconciliation pending.

### Next-up (discussed, not yet built)
- **Candidate Explorer (360)** — read-only full-journey view for Admin.
- **Reports rework** — turn Reports & Analytics into a live drill-through hub (funnel, operational-health, quality dashboards); reconcile remit vs the Controller's analytics.
- **Complete view access for Admin** — "view-as (read-only)" pattern across roles, Certificate Registry, Recordings Library, with Admin-view audit logging.

---

## ⏸ Held — do NOT apply until confirmed

*(none yet)*
