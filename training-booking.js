/* ═══════════════════════════════════════════════════════════════
   Competency Certificate Centre — Student training booking
   Self-contained module. Load AFTER employer-inquiry.js so it can
   reuse the shared .ccc-* modal styles (teal System B identity).

   Any [data-train-open] element opens the booking form. A basic
   student form collects contact details, the skill area they want
   to train on, and a preferred date/session, then confirms.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KEY = 'ccc_training_bookings';
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(a) { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var AREAS = [
    'Critical Care (ICU / HDU)',
    'Pediatric & NICU',
    'Maternal & Child Health',
    'Emergency & Trauma',
    'Surgical / Operating Theatre',
    'Community Health',
    'General nursing skills'
  ];
  var SESSIONS = ['Morning (9:00 – 12:30)', 'Afternoon (13:30 – 17:00)', 'Full day'];
  var areaOpts = AREAS.map(function (a) { return '<option>' + a + '</option>'; }).join('');
  var sessOpts = SESSIONS.map(function (s) { return '<option>' + s + '</option>'; }).join('');

  /* ─── Build modal (reuses .ccc-* styles from employer-inquiry.js) ─── */
  var ov = document.createElement('div');
  ov.className = 'ccc-ov';
  ov.id = 'ccc-training';
  ov.innerHTML =
    '<div class="ccc-modal" role="dialog" aria-modal="true" aria-label="Book a training">' +
      '<button class="ccc-x" data-train-close aria-label="Close"><i class="ti ti-x"></i></button>' +
      '<div class="ccc-hd"><div class="in"><div class="ic"><i class="ti ti-calendar-plus"></i></div>' +
        '<div><h3>Book a training session</h3><p>Reserve a hands-on slot at the Simulation Centre — we\u2019ll confirm your seat by email.</p></div></div></div>' +
      '<div class="ccc-bd" id="ccc-train-body">' +
        '<form id="ccc-train-form" novalidate>' +
          '<div class="ccc-sec-label">Your details</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field" data-k="name"><label>Full name<span class="req">*</span></label><input name="name" placeholder="e.g. Sujata Rao"><div class="msg">Please enter your name.</div></div>' +
            '<div class="ccc-field" data-k="phone"><label>Phone<span class="req">*</span></label><input name="phone" placeholder="+91 ..."><div class="msg">Please enter a phone number.</div></div>' +
            '<div class="ccc-field full" data-k="email"><label>Email<span class="req">*</span></label><input name="email" type="email" placeholder="name@email.com"><div class="msg">Please enter a valid email.</div></div>' +
            '<div class="ccc-field full" data-k="college"><label>College / hospital (if any)</label><input name="college" placeholder="e.g. District Nursing College, Bagalkot"></div>' +
          '</div>' +
          '<div class="ccc-sec-label">What you want to train on</div>' +
          '<div class="ccc-grid">' +
            '<div class="ccc-field full" data-k="area"><label>Skill area<span class="req">*</span></label><select name="area">' + areaOpts + '</select></div>' +
            '<div class="ccc-field" data-k="date"><label>Preferred date<span class="req">*</span></label><input name="date" type="date"><div class="msg">Please choose a date.</div></div>' +
            '<div class="ccc-field" data-k="session"><label>Preferred session</label><select name="session">' + sessOpts + '</select></div>' +
            '<div class="ccc-field" data-k="level"><label>Experience level</label><select name="level"><option>Student / fresher</option><option>1–3 years</option><option>3+ years</option></select></div>' +
            '<div class="ccc-field" data-k="attendees"><label>No. of attendees</label><input name="attendees" type="number" min="1" value="1"></div>' +
            '<div class="ccc-field full" data-k="notes"><label>Anything specific? (optional)</label><textarea name="notes" placeholder="Particular procedures or stations you want to focus on…"></textarea></div>' +
          '</div>' +
          '<div class="ccc-consent" data-k="consent"><input type="checkbox" id="ccc-train-consent" name="consent"><label for="ccc-train-consent">I\u2019d like BVV Sangha — National Reference Simulation Centre & Competency Certification Centre to contact me to confirm this training booking.</label></div>' +
          '<div class="ccc-foot">' +
            '<span class="ccc-note"><i class="ti ti-info-circle"></i>Slots are confirmed subject to availability. No payment needed to request.</span>' +
            '<button type="button" class="ccc-btn gh" data-train-close>Cancel</button>' +
            '<button type="submit" class="ccc-btn pri"><i class="ti ti-calendar-check"></i>Request booking</button>' +
          '</div>' +
        '</form>' +
      '</div>' +
    '</div>';
  document.body.appendChild(ov);

  var form = document.getElementById('ccc-train-form');
  var bodyHTML = document.getElementById('ccc-train-body').innerHTML;
  var REQUIRED = ['name', 'phone', 'email', 'date'];
  function fieldEl(k) { return document.querySelector('#ccc-train-form [data-k="' + k + '"]'); }

  function open() { ov.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { ov.classList.remove('open'); document.body.style.overflow = ''; reset(); }
  function reset() {
    document.getElementById('ccc-train-body').innerHTML = bodyHTML;
    bind();
  }

  function bind() {
    var f = document.getElementById('ccc-train-form');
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

      var booking = { id: 'tb' + Date.now(), submittedAt: Date.now() };
      Object.keys(data).forEach(function (k) { booking[k] = data[k]; });
      var all = read(); all.unshift(booking); write(all);
      success(booking);
    });
  }
  bind();

  function success(b) {
    var dateStr = b.date;
    try { dateStr = new Date(b.date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) {}
    document.getElementById('ccc-train-body').innerHTML =
      '<div class="ccc-done">' +
        '<div class="tick"><i class="ti ti-calendar-check"></i></div>' +
        '<h4>Training requested</h4>' +
        '<p>Thanks <b>' + esc(b.name) + '</b> — we\u2019ve received your request for <b>' + esc(b.area) + '</b> on <b>' + esc(dateStr) + '</b>.</p>' +
        '<div class="ccc-steps3">' +
          '<div class="s"><i class="ti ti-circle-check-filled"></i><b>Requested</b><span>Just now</span></div>' +
          '<div class="s cur"><i class="ti ti-phone-check"></i><b>Confirming</b><span>We\u2019ll call you</span></div>' +
          '<div class="s next"><i class="ti ti-heart-rate-monitor"></i><b>Training day</b><span>At the centre</span></div>' +
        '</div>' +
        '<p>Our team will confirm your slot at <b>' + esc(b.email) + '</b> or <b>' + esc(b.phone) + '</b> shortly.</p>' +
        '<div class="ccc-foot" style="justify-content:center;margin-top:22px;">' +
          '<button type="button" class="ccc-btn pri" data-train-close><i class="ti ti-check"></i>Done</button>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    var opener = e.target.closest('[data-train-open]');
    if (opener) { e.preventDefault(); open(); return; }
    if (e.target.closest('[data-train-close]')) { e.preventDefault(); close(); return; }
    if (e.target === ov) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });
})();
