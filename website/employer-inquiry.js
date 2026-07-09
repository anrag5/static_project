/* ═══════════════════════════════════════════════════════════════
   Competitive Competition Center — Employer inquiry + admin review
   Self-contained module. Load once per page (before the page's
   inline job-grid script). Uses the System B teal identity so it
   looks consistent across all three homepage designs.

   Flow:
   1. Employer opens the inquiry form (any [data-ccc-open="inquiry"]).
   2. On submit, the opening is saved to localStorage as "pending".
   3. A system admin opens the review panel ([data-ccc-open="admin"]),
      verifies, and Approves — which publishes it to the live job
      board on the homepage (and persists it for future visits).

   Integration hooks the page provides (optional but recommended):
   - window.CCC_JOBS  : the page's live JOBS array (approved jobs are
                        unshifted into it).
   - window.cccRerender() : re-renders the job grid for current filter.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var PENDING_KEY = 'ccc_pending_jobs';
  var LIVE_KEY = 'ccc_live_jobs';

  var SPECIALTIES = [
    { v: 'critical',  label: 'Critical Care',      ic: 'ti-heartbeat' },
    { v: 'pediatric', label: 'Pediatric & NICU',   ic: 'ti-mood-kid' },
    { v: 'maternal',  label: 'Maternal & Child',   ic: 'ti-mood-heart' },
    { v: 'community', label: 'Community Health',    ic: 'ti-map-pin-heart' },
    { v: 'surgical',  label: 'Surgical / OT',       ic: 'ti-scissors' },
    { v: 'emergency', label: 'Emergency',           ic: 'ti-ambulance' },
    { v: 'other',     label: 'Other specialty',     ic: 'ti-briefcase' }
  ];
  function specIcon(v) {
    for (var i = 0; i < SPECIALTIES.length; i++) if (SPECIALTIES[i].v === v) return SPECIALTIES[i].ic;
    return 'ti-briefcase';
  }
  function specLabel(v) {
    for (var i = 0; i < SPECIALTIES.length; i++) if (SPECIALTIES[i].v === v) return SPECIALTIES[i].label;
    return v;
  }

  function read(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { return []; } }
  function write(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {} }

  /* ─── Styles ─── */
  var css = `
  .ccc-ov{position:fixed;inset:0;z-index:2000;display:none;align-items:flex-start;justify-content:center;
    padding:40px 20px;overflow-y:auto;background:rgba(8,18,15,.52);backdrop-filter:blur(6px);
    font-family:'Manrope',-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;}
  .ccc-ov.open{display:flex;animation:ccc-fade .2s ease;}
  @keyframes ccc-fade{from{opacity:0}to{opacity:1}}
  .ccc-modal{width:100%;max-width:680px;background:#fff;border-radius:22px;overflow:hidden;
    box-shadow:0 40px 100px rgba(9,74,61,.34);animation:ccc-pop .24s cubic-bezier(.2,.8,.3,1);}
  .ccc-modal.admin{max-width:760px;}
  @keyframes ccc-pop{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
  .ccc-hd{position:relative;padding:26px 30px;color:#fff;background:linear-gradient(135deg,#0E6655,#094A3D);}
  .ccc-hd::after{content:'';position:absolute;inset:0;background:radial-gradient(420px 200px at 92% 130%,rgba(255,255,255,.12),transparent 60%);}
  .ccc-hd .in{position:relative;display:flex;align-items:center;gap:14px;}
  .ccc-hd .ic{width:46px;height:46px;border-radius:13px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);
    display:flex;align-items:center;justify-content:center;font-size:23px;flex-shrink:0;}
  .ccc-hd h3{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.15;}
  .ccc-hd p{font-size:13px;color:rgba(255,255,255,.82);font-weight:500;margin-top:3px;}
  .ccc-x{position:absolute;top:18px;right:18px;z-index:2;width:36px;height:36px;border-radius:10px;border:none;cursor:pointer;
    background:rgba(255,255,255,.14);color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center;transition:background .15s;}
  .ccc-x:hover{background:rgba(255,255,255,.26);}
  .ccc-bd{padding:26px 30px 30px;max-height:min(70vh,680px);overflow-y:auto;}

  .ccc-sec-label{font-size:11.5px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:#0E6655;
    margin:6px 0 14px;display:flex;align-items:center;gap:8px;}
  .ccc-sec-label:not(:first-child){margin-top:26px;}
  .ccc-sec-label::before{content:'';width:18px;height:1.5px;background:#0E6655;opacity:.55;}
  .ccc-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px;}
  .ccc-field{display:flex;flex-direction:column;gap:6px;}
  .ccc-field.full{grid-column:1 / -1;}
  .ccc-field label{font-size:13px;font-weight:700;color:#0C1A16;}
  .ccc-field label .req{color:#C0392B;margin-left:2px;}
  .ccc-field input,.ccc-field select,.ccc-field textarea{font-family:inherit;font-size:14.5px;color:#0C1A16;
    padding:11px 13px;border:1px solid #D3DEDA;border-radius:11px;background:#fff;transition:border-color .15s,box-shadow .15s;width:100%;}
  .ccc-field textarea{resize:vertical;min-height:82px;line-height:1.5;}
  .ccc-field input:focus,.ccc-field select:focus,.ccc-field textarea:focus{outline:none;border-color:#0E6655;box-shadow:0 0 0 3px rgba(14,102,85,.14);}
  .ccc-field.err input,.ccc-field.err select,.ccc-field.err textarea{border-color:#C0392B;box-shadow:0 0 0 3px rgba(192,57,43,.12);}
  .ccc-field .msg{font-size:11.5px;font-weight:600;color:#C0392B;display:none;}
  .ccc-field.err .msg{display:block;}
  .ccc-consent{display:flex;gap:11px;align-items:flex-start;margin-top:22px;padding:14px 16px;background:#F3F7F5;border:1px solid #E6EDEA;border-radius:12px;}
  .ccc-consent input{width:18px;height:18px;margin-top:2px;accent-color:#0E6655;flex-shrink:0;cursor:pointer;}
  .ccc-consent label{font-size:13px;color:#5A6C66;line-height:1.5;font-weight:500;cursor:pointer;}
  .ccc-consent.err label{color:#C0392B;}
  .ccc-foot{display:flex;align-items:center;gap:12px;margin-top:24px;flex-wrap:wrap;}
  .ccc-note{font-size:12px;color:#8FA09A;font-weight:500;display:flex;align-items:center;gap:6px;flex:1;min-width:180px;}
  .ccc-note i{font-size:15px;color:#0E6655;}
  .ccc-btn{font-family:inherit;font-size:14.5px;font-weight:700;cursor:pointer;padding:12px 22px;border-radius:99px;border:1px solid transparent;
    display:inline-flex;align-items:center;gap:8px;transition:all .16s;line-height:1;white-space:nowrap;}
  .ccc-btn i{font-size:17px;}
  .ccc-btn.pri{background:#0E6655;color:#fff;}
  .ccc-btn.pri:hover{background:#094A3D;box-shadow:0 8px 20px rgba(14,102,85,.28);}
  .ccc-btn.gh{background:#fff;color:#0C1A16;border-color:#D3DEDA;}
  .ccc-btn.gh:hover{border-color:#0E6655;color:#094A3D;background:#F3F7F5;}
  .ccc-btn.dn{background:#fff;color:#C0392B;border-color:#E7C9C4;}
  .ccc-btn.dn:hover{background:#FBEEEC;}
  .ccc-btn.sm{padding:9px 15px;font-size:13px;}

  /* success */
  .ccc-done{text-align:center;padding:20px 10px 8px;}
  .ccc-done .tick{width:74px;height:74px;border-radius:50%;margin:0 auto 20px;background:#E7F4F0;color:#0E6655;
    display:flex;align-items:center;justify-content:center;font-size:40px;animation:ccc-pop .3s ease;}
  .ccc-done h4{font-size:23px;font-weight:800;letter-spacing:-.02em;margin-bottom:10px;color:#0C1A16;}
  .ccc-done p{font-size:15px;color:#5A6C66;line-height:1.6;max-width:440px;margin:0 auto 8px;}
  .ccc-done p b{color:#0C1A16;}
  .ccc-steps3{display:flex;gap:10px;justify-content:center;margin:22px auto;max-width:480px;flex-wrap:wrap;}
  .ccc-steps3 .s{flex:1;min-width:120px;background:#F3F7F5;border:1px solid #E6EDEA;border-radius:12px;padding:14px 12px;text-align:center;}
  .ccc-steps3 .s i{font-size:22px;color:#0E6655;}
  .ccc-steps3 .s.cur i{color:#0E6655;}
  .ccc-steps3 .s.next i{color:#B7C4BF;}
  .ccc-steps3 .s b{display:block;font-size:12.5px;font-weight:800;margin-top:7px;color:#0C1A16;}
  .ccc-steps3 .s span{font-size:11px;color:#8FA09A;font-weight:600;}

  /* admin */
  .ccc-admin-note{font-size:12.5px;color:#5A6C66;background:#F3F7F5;border:1px solid #E6EDEA;border-radius:11px;
    padding:11px 14px;margin-bottom:18px;display:flex;gap:9px;line-height:1.5;font-weight:500;}
  .ccc-admin-note i{font-size:17px;color:#0E6655;flex-shrink:0;margin-top:1px;}
  .ccc-empty{text-align:center;padding:40px 20px;color:#8FA09A;}
  .ccc-empty i{font-size:40px;color:#CDD8D4;}
  .ccc-empty p{font-size:14.5px;font-weight:600;margin-top:12px;}
  .ccc-row{border:1px solid #E6EDEA;border-radius:15px;padding:18px;margin-bottom:12px;transition:border-color .15s;}
  .ccc-row:hover{border-color:#CDD8D4;}
  .ccc-row-top{display:flex;align-items:flex-start;gap:13px;}
  .ccc-row-ic{width:44px;height:44px;border-radius:12px;flex-shrink:0;background:#E7F4F0;color:#094A3D;
    display:flex;align-items:center;justify-content:center;font-size:21px;}
  .ccc-row-role{font-size:16px;font-weight:800;letter-spacing:-.01em;color:#0C1A16;}
  .ccc-row-emp{font-size:13px;color:#5A6C66;font-weight:600;}
  .ccc-row-time{margin-left:auto;font-size:11.5px;color:#8FA09A;font-weight:600;white-space:nowrap;}
  .ccc-row-meta{display:flex;flex-wrap:wrap;gap:6px 8px;margin:13px 0;}
  .ccc-chip{font-size:11.5px;font-weight:700;padding:4px 10px;border-radius:99px;background:#F3F7F5;color:#5A6C66;display:inline-flex;align-items:center;gap:5px;}
  .ccc-chip i{font-size:13px;color:#8FA09A;}
  .ccc-chip.sp{background:#E7F4F0;color:#094A3D;}
  .ccc-chip.sp i{color:#0E6655;}
  .ccc-row-desc{font-size:13px;color:#5A6C66;line-height:1.55;margin-bottom:6px;}
  .ccc-row-contact{font-size:12.5px;color:#8FA09A;font-weight:600;display:flex;flex-wrap:wrap;gap:4px 16px;margin-bottom:14px;}
  .ccc-row-contact span{display:inline-flex;align-items:center;gap:5px;}
  .ccc-row-contact i{font-size:14px;}
  .ccc-row-act{display:flex;gap:9px;}
  .ccc-badge-live{font-size:11px;font-weight:800;color:#0E6655;background:#E7F4F0;padding:5px 11px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;}
  @media(max-width:560px){.ccc-grid{grid-template-columns:1fr;}.ccc-hd,.ccc-bd{padding-left:20px;padding-right:20px;}}
  `;
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ─── Build inquiry modal ─── */
  var specOpts = SPECIALTIES.map(function (s) { return '<option value="' + s.v + '">' + s.label + '</option>'; }).join('');

  var inquiry = document.createElement('div');
  inquiry.className = 'ccc-ov';
  inquiry.id = 'ccc-inquiry';
  inquiry.innerHTML =
    '<div class="ccc-modal" role="dialog" aria-modal="true" aria-label="Post an opening">' +
      '<button class="ccc-x" data-ccc-close aria-label="Close"><i class="ti ti-x"></i></button>' +
      '<div class="ccc-hd"><div class="in"><div class="ic"><i class="ti ti-briefcase"></i></div>' +
        '<div><h3>Post a nursing opening</h3><p>Tell us about the role — our team verifies every listing before it goes live.</p></div></div></div>' +
      '<div class="ccc-bd" id="ccc-inq-body">' +
        '<form id="ccc-form" novalidate>' +
          '<div class="ccc-sec-label">Your organisation</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field full" data-k="emp"><label>Hospital / employer name<span class="req">*</span></label><input name="emp" placeholder="e.g. Sanjeevani Multispeciality Hospital"><div class="msg">Please enter your organisation name.</div></div>' +
            '<div class="ccc-field" data-k="orgtype"><label>Organisation type</label><select name="orgtype"><option>Hospital</option><option>Clinic</option><option>Nursing home</option><option>NGO / Non-profit</option><option>Government</option><option>Other</option></select></div>' +
            '<div class="ccc-field" data-k="loc"><label>City / location<span class="req">*</span></label><input name="loc" placeholder="e.g. Bengaluru"><div class="msg">Please enter the job location.</div></div>' +
          '</div>' +
          '<div class="ccc-sec-label">Point of contact</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field" data-k="contact"><label>Contact person<span class="req">*</span></label><input name="contact" placeholder="Full name"><div class="msg">Please enter a contact name.</div></div>' +
            '<div class="ccc-field" data-k="phone"><label>Phone<span class="req">*</span></label><input name="phone" placeholder="+91 ..."><div class="msg">Please enter a phone number.</div></div>' +
            '<div class="ccc-field full" data-k="email"><label>Work email<span class="req">*</span></label><input name="email" type="email" placeholder="name@hospital.org"><div class="msg">Please enter a valid work email.</div></div>' +
          '</div>' +
          '<div class="ccc-sec-label">About the opening</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field full" data-k="role"><label>Role title<span class="req">*</span></label><input name="role" placeholder="e.g. Critical Care Nurse"><div class="msg">Please enter the role title.</div></div>' +
            '<div class="ccc-field" data-k="cat"><label>Specialty<span class="req">*</span></label><select name="cat">' + specOpts + '</select></div>' +
            '<div class="ccc-field" data-k="type"><label>Employment type</label><select name="type"><option>Full-time</option><option>Part-time</option><option>Contract</option><option>Government</option><option>Locum / Per-diem</option></select></div>' +
            '<div class="ccc-field" data-k="vac"><label>Number of vacancies</label><input name="vac" type="number" min="1" value="1"></div>' +
            '<div class="ccc-field" data-k="exp"><label>Experience required</label><select name="exp"><option>Fresher welcome</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option></select></div>' +
            '<div class="ccc-field full" data-k="sal"><label>Salary range (per year)</label><input name="sal" placeholder="e.g. ₹4.0–5.5L — leave blank for \u201con request\u201d"></div>' +
            '<div class="ccc-field full" data-k="desc"><label>Role description</label><textarea name="desc" placeholder="Shifts, ward, key responsibilities, joining timeline…"></textarea></div>' +
          '</div>' +
          '<div class="ccc-consent" data-k="consent"><input type="checkbox" id="ccc-consent" name="consent"><label for="ccc-consent">I confirm this is a genuine vacancy and consent to verification by the Competition Center team before it is published.</label></div>' +
          '<div class="ccc-foot">' +
            '<span class="ccc-note"><i class="ti ti-shield-check"></i>Reviewed within 1 business day. Nothing publishes until verified.</span>' +
            '<button type="button" class="ccc-btn gh" data-ccc-close>Cancel</button>' +
            '<button type="submit" class="ccc-btn pri"><i class="ti ti-send"></i>Submit for review</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  document.body.appendChild(inquiry);

  /* ─── Build admin modal ─── */
  var admin = document.createElement('div');
  admin.className = 'ccc-ov';
  admin.id = 'ccc-admin';
  admin.innerHTML =
    '<div class="ccc-modal admin" role="dialog" aria-modal="true" aria-label="Admin review">' +
      '<button class="ccc-x" data-ccc-close aria-label="Close"><i class="ti ti-x"></i></button>' +
      '<div class="ccc-hd"><div class="in"><div class="ic"><i class="ti ti-clipboard-check"></i></div>' +
        '<div><h3>Admin — verify &amp; publish</h3><p>Review employer submissions. Approving publishes the role to the homepage job board.</p></div></div></div>' +
      '<div class="ccc-bd">' +
        '<div class="ccc-admin-note"><i class="ti ti-info-circle"></i><div>Internal review queue. Approved openings appear instantly on the front-page marketplace and are saved for return visits. Declined submissions are removed.</div></div>' +
        '<div id="ccc-admin-list"></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(admin);

  /* ─── Open / close ─── */
  function open(ov) { ov.classList.add('open'); document.body.style.overflow = 'hidden'; if (ov.id === 'ccc-admin') renderAdmin(); }
  function closeAll() {
    document.querySelectorAll('.ccc-ov.open').forEach(function (o) { o.classList.remove('open'); });
    document.body.style.overflow = '';
    resetForm();
  }
  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-ccc-open]');
    if (opener) { e.preventDefault(); open(opener.getAttribute('data-ccc-open') === 'admin' ? admin : inquiry); return; }
    if (e.target.closest('[data-ccc-close]')) { e.preventDefault(); closeAll(); return; }
    if (e.target.classList && e.target.classList.contains('ccc-ov')) closeAll();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

  /* ─── Form submit ─── */
  var form = document.getElementById('ccc-form');
  var REQUIRED = ['emp', 'loc', 'contact', 'phone', 'email', 'role'];

  function fieldEl(k) { return form.querySelector('[data-k="' + k + '"]'); }
  function clearErr() { form.querySelectorAll('.ccc-field.err,.ccc-consent.err').forEach(function (f) { f.classList.remove('err'); }); }
  function resetForm() {
    if (!form) return;
    form.reset();
    clearErr();
    document.getElementById('ccc-inq-body').innerHTML = form.outerHTML ? document.getElementById('ccc-inq-body').innerHTML : '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErr();
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) { if (el.name) data[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim(); });
    var ok = true;
    REQUIRED.forEach(function (k) { if (!data[k]) { fieldEl(k).classList.add('err'); ok = false; } });
    if (data.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) { fieldEl('email').classList.add('err'); ok = false; }
    if (!data.consent) { form.querySelector('.ccc-consent').classList.add('err'); ok = false; }
    if (!ok) { var first = form.querySelector('.ccc-field.err,.ccc-consent.err'); if (first) first.scrollIntoView({ block: 'center' }); return; }

    var job = {
      id: 'j' + Date.now(),
      role: data.role, emp: data.emp, cat: data.cat, ic: specIcon(data.cat),
      loc: data.loc, type: data.type, sal: data.sal ? data.sal : 'On request',
      tag: 'Newly posted', posted: 'Just now', isNew: true,
      orgtype: data.orgtype, contact: data.contact, email: data.email, phone: data.phone,
      vac: data.vac || '1', exp: data.exp, desc: data.desc,
      submittedAt: Date.now()
    };
    var pending = read(PENDING_KEY); pending.unshift(job); write(PENDING_KEY, pending);
    showSuccess(job);
  });

  function showSuccess(job) {
    document.getElementById('ccc-inq-body').innerHTML =
      '<div class="ccc-done">' +
        '<div class="tick"><i class="ti ti-check"></i></div>' +
        '<h4>Submitted for review</h4>' +
        '<p>Thanks — your opening for <b>' + esc(job.role) + '</b> at <b>' + esc(job.emp) + '</b> is in the verification queue.</p>' +
        '<div class="ccc-steps3">' +
          '<div class="s"><i class="ti ti-circle-check-filled"></i><b>Submitted</b><span>Just now</span></div>' +
          '<div class="s cur"><i class="ti ti-search"></i><b>In review</b><span>Admin verifying</span></div>' +
          '<div class="s next"><i class="ti ti-rocket"></i><b>Published</b><span>On the homepage</span></div>' +
        '</div>' +
        '<p>We\u2019ll confirm at <b>' + esc(job.email) + '</b> within 1 business day. Nothing goes live until our team verifies the details.</p>' +
        '<div class="ccc-foot" style="justify-content:center;margin-top:22px;">' +
          '<button type="button" class="ccc-btn pri" data-ccc-close><i class="ti ti-check"></i>Done</button>' +
        '</div>' +
      '</div>';
  }

  /* ─── Admin render ─── */
  function renderAdmin() {
    var list = document.getElementById('ccc-admin-list');
    var pending = read(PENDING_KEY);
    if (!pending.length) {
      list.innerHTML = '<div class="ccc-empty"><i class="ti ti-inbox"></i><p>No submissions awaiting review.</p></div>';
      return;
    }
    list.innerHTML = pending.map(function (j) {
      return '<div class="ccc-row" data-id="' + j.id + '">' +
        '<div class="ccc-row-top"><div class="ccc-row-ic"><i class="ti ' + j.ic + '"></i></div>' +
          '<div><div class="ccc-row-role">' + esc(j.role) + '</div><div class="ccc-row-emp">' + esc(j.emp) + (j.orgtype ? ' · ' + esc(j.orgtype) : '') + '</div></div>' +
          '<div class="ccc-row-time">' + timeAgo(j.submittedAt) + '</div></div>' +
        '<div class="ccc-row-meta">' +
          '<span class="ccc-chip sp"><i class="ti ti-stethoscope"></i>' + esc(specLabel(j.cat)) + '</span>' +
          '<span class="ccc-chip"><i class="ti ti-map-pin"></i>' + esc(j.loc) + '</span>' +
          '<span class="ccc-chip"><i class="ti ti-briefcase"></i>' + esc(j.type) + '</span>' +
          '<span class="ccc-chip"><i class="ti ti-cash"></i>' + esc(j.sal) + '</span>' +
          '<span class="ccc-chip"><i class="ti ti-users"></i>' + esc(j.vac) + ' vacancy(s)</span>' +
          '<span class="ccc-chip"><i class="ti ti-clock"></i>' + esc(j.exp) + '</span>' +
        '</div>' +
        (j.desc ? '<div class="ccc-row-desc">' + esc(j.desc) + '</div>' : '') +
        '<div class="ccc-row-contact"><span><i class="ti ti-user"></i>' + esc(j.contact) + '</span><span><i class="ti ti-mail"></i>' + esc(j.email) + '</span><span><i class="ti ti-phone"></i>' + esc(j.phone) + '</span></div>' +
        '<div class="ccc-row-act">' +
          '<button class="ccc-btn pri sm" data-approve="' + j.id + '"><i class="ti ti-check"></i>Verify &amp; publish</button>' +
          '<button class="ccc-btn dn sm" data-decline="' + j.id + '"><i class="ti ti-x"></i>Decline</button>' +
        '</div>' +
      '</div>';
    }).join('');

    list.querySelectorAll('[data-approve]').forEach(function (b) {
      b.addEventListener('click', function () { approve(b.getAttribute('data-approve'), b); });
    });
    list.querySelectorAll('[data-decline]').forEach(function (b) {
      b.addEventListener('click', function () { decline(b.getAttribute('data-decline')); });
    });
  }

  function approve(id, btn) {
    var pending = read(PENDING_KEY);
    var job = null, rest = [];
    pending.forEach(function (j) { if (j.id === id) job = j; else rest.push(j); });
    if (!job) return;
    write(PENDING_KEY, rest);
    var live = read(LIVE_KEY); live.unshift(job); write(LIVE_KEY, live);
    // publish into the page's live grid immediately
    if (window.CCC_JOBS && Array.isArray(window.CCC_JOBS)) window.CCC_JOBS.unshift(job);
    if (typeof window.cccRerender === 'function') window.cccRerender();
    // brief confirmation in-row
    var row = document.querySelector('.ccc-row[data-id="' + id + '"] .ccc-row-act');
    if (row) row.innerHTML = '<span class="ccc-badge-live"><i class="ti ti-rosette-discount-check"></i>Published to homepage</span>';
    setTimeout(renderAdmin, 900);
  }
  function decline(id) {
    write(PENDING_KEY, read(PENDING_KEY).filter(function (j) { return j.id !== id; }));
    renderAdmin();
  }

  /* ─── helpers ─── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function timeAgo(t) {
    if (!t) return '';
    var d = Math.floor((Date.now() - t) / 1000);
    if (d < 60) return 'just now';
    if (d < 3600) return Math.floor(d / 60) + 'm ago';
    if (d < 86400) return Math.floor(d / 3600) + 'h ago';
    return Math.floor(d / 86400) + 'd ago';
  }

  /* expose live jobs for the page to merge on load */
  window.cccGetLiveJobs = function () { return read(LIVE_KEY); };
})();
