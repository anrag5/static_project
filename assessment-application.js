/* ═══════════════════════════════════════════════════════════════
   Apply for assessment — candidate application modal.
   Requires modals.css for styling. Opened by [data-assess-open].
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var KEY = 'ccc_assessment_apps';
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var SPECS = ['Critical Care', 'Pediatric & NICU', 'Maternal & Child Health', 'Emergency & Trauma', 'Surgical / Operating Theatre', 'Community Health'];
  var QUALS = ['GNM (General Nursing & Midwifery)', 'B.Sc Nursing', 'Post Basic B.Sc Nursing', 'M.Sc Nursing', 'ANM', 'Other'];
  var specOpts = SPECS.map(function (s) { return '<option>' + s + '</option>'; }).join('');
  var qualOpts = QUALS.map(function (s) { return '<option>' + s + '</option>'; }).join('');

  var ov = document.createElement('div');
  ov.className = 'ccc-ov';
  ov.id = 'ccc-assess';
  ov.innerHTML =
    '<div class="ccc-modal" role="dialog" aria-modal="true" aria-label="Apply for assessment">' +
      '<button class="ccc-x" data-assess-close aria-label="Close"><i class="ti ti-x"></i></button>' +
      '<div class="ccc-hd"><div class="in"><div class="ic"><i class="ti ti-clipboard-check"></i></div>' +
        '<div><h3>Apply for assessment</h3><p>Register for the CBT + SBT examination and book your assessment slot.</p></div></div></div>' +
      '<div class="ccc-bd" id="ccc-assess-body">' +
        '<form id="ccc-assess-form" novalidate>' +
          '<div class="ccc-sec-label">Candidate details</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field" data-k="name"><label>Full name<span class="req">*</span></label><input name="name" placeholder="As per your ID"><div class="msg">Please enter your name.</div></div>' +
            '<div class="ccc-field" data-k="phone"><label>Phone<span class="req">*</span></label><input name="phone" placeholder="+91 ..."><div class="msg">Please enter a phone number.</div></div>' +
            '<div class="ccc-field full" data-k="email"><label>Email<span class="req">*</span></label><input name="email" type="email" placeholder="name@email.com"><div class="msg">Please enter a valid email.</div></div>' +
            '<div class="ccc-field" data-k="qual"><label>Qualification</label><select name="qual">' + qualOpts + '</select></div>' +
            '<div class="ccc-field" data-k="reg"><label>Nursing council reg. no.</label><input name="reg" placeholder="e.g. KSNC-XXXXX"></div>' +
          '</div>' +
          '<div class="ccc-sec-label">Assessment</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field full" data-k="spec"><label>Specialty / track<span class="req">*</span></label><select name="spec">' + specOpts + '</select></div>' +
            '<div class="ccc-field" data-k="date"><label>Preferred exam date<span class="req">*</span></label><input name="date" type="date"><div class="msg">Please choose a date.</div></div>' +
            '<div class="ccc-field" data-k="exp"><label>Clinical experience</label><select name="exp"><option>Fresher</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option></select></div>' +
            '<div class="ccc-field full" data-k="notes"><label>Anything we should know? (optional)</label><textarea name="notes" placeholder="Accessibility needs, preferred centre, etc."></textarea></div>' +
          '</div>' +
          '<div class="ccc-consent" data-k="consent"><input type="checkbox" id="ccc-assess-consent" name="consent"><label for="ccc-assess-consent">I confirm the details are correct and agree to the assessment rules of B.V.V.S. Simulation Competency Certification Centre.</label></div>' +
          '<div class="ccc-foot">' +
            '<span class="ccc-note"><i class="ti ti-shield-check"></i>Pass both CBT &amp; SBT to earn a Certificate of Competency.</span>' +
            '<button type="button" class="ccc-btn gh" data-assess-close>Cancel</button>' +
            '<button type="submit" class="ccc-btn pri"><i class="ti ti-send"></i>Submit application</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  document.body.appendChild(ov);

  var bodyHTML = document.getElementById('ccc-assess-body').innerHTML;
  var REQUIRED = ['name', 'phone', 'email', 'date'];

  function open() { ov.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { ov.classList.remove('open'); document.body.style.overflow = ''; document.getElementById('ccc-assess-body').innerHTML = bodyHTML; bind(); }

  function bind() {
    var f = document.getElementById('ccc-assess-form');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.querySelectorAll('.ccc-field.err,.ccc-consent.err').forEach(function (x) { x.classList.remove('err'); });
      var data = {};
      Array.prototype.forEach.call(f.elements, function (el) { if (el.name) data[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim(); });
      var ok = true;
      REQUIRED.forEach(function (k) { if (!data[k]) { var fe = f.querySelector('[data-k="' + k + '"]'); if (fe) fe.classList.add('err'); ok = false; } });
      if (data.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) { f.querySelector('[data-k="email"]').classList.add('err'); ok = false; }
      if (!data.consent) { f.querySelector('.ccc-consent').classList.add('err'); ok = false; }
      if (!ok) { var first = f.querySelector('.ccc-field.err,.ccc-consent.err'); if (first) first.scrollIntoView({ block: 'center' }); return; }
      var app = { id: 'ap' + Date.now(), submittedAt: Date.now() };
      Object.keys(data).forEach(function (k) { app[k] = data[k]; });
      var all = read(); all.unshift(app); write(all);
      success(app);
    });
  }
  bind();

  function success(a) {
    var dateStr = a.date;
    try { dateStr = new Date(a.date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) {}
    document.getElementById('ccc-assess-body').innerHTML =
      '<div class="ccc-done">' +
        '<div class="tick"><i class="ti ti-check"></i></div>' +
        '<h4>Application received</h4>' +
        '<p>Thanks <b>' + esc(a.name) + '</b> — your application for the <b>' + esc(a.spec) + '</b> assessment on <b>' + esc(dateStr) + '</b> is in.</p>' +
        '<div class="ccc-steps3">' +
          '<div class="s"><i class="ti ti-circle-check-filled"></i><b>Applied</b><span>Just now</span></div>' +
          '<div class="s"><i class="ti ti-device-desktop"></i><b>CBT</b><span>Proctored theory</span></div>' +
          '<div class="s next"><i class="ti ti-stethoscope"></i><b>SBT</b><span>On-site practical</span></div>' +
        '</div>' +
        '<p>We\u2019ll email your admit card and slot confirmation to <b>' + esc(a.email) + '</b>.</p>' +
        '<div class="ccc-foot" style="justify-content:center;margin-top:22px;">' +
          '<button type="button" class="ccc-btn pri" data-assess-close><i class="ti ti-check"></i>Done</button>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-assess-open]')) { e.preventDefault(); open(); return; }
    if (e.target.closest('[data-assess-close]')) { e.preventDefault(); close(); return; }
    if (e.target === ov) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });
})();
