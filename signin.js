/* ═══════════════════════════════════════════════════════════════
   Sign in — candidate / employer sign-in modal.
   Requires modals.css for styling. Opened by [data-signin-open].
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var ov = document.createElement('div');
  ov.className = 'ccc-ov';
  ov.id = 'ccc-signin';
  ov.innerHTML =
    '<div class="ccc-modal narrow" role="dialog" aria-modal="true" aria-label="Sign in">' +
      '<button class="ccc-x" data-signin-close aria-label="Close"><i class="ti ti-x"></i></button>' +
      '<div class="ccc-hd"><div class="in"><div class="ic"><i class="ti ti-login-2"></i></div>' +
        '<div><h3>Sign in</h3><p>Access your candidate dashboard, results &amp; certificates.</p></div></div></div>' +
      '<div class="ccc-bd" id="ccc-signin-body">' +
        '<form id="ccc-signin-form" novalidate>' +
          '<div class="ccc-grid" style="grid-template-columns:1fr">' +
            '<div class="ccc-field" data-k="email"><label>Email or candidate ID<span class="req">*</span></label><input name="email" placeholder="name@email.com or CCC-2026-XXXX"><div class="msg">Please enter your email or candidate ID.</div></div>' +
            '<div class="ccc-field" data-k="pass"><label>Password<span class="req">*</span></label>' +
              '<div class="ccc-passwrap"><input name="pass" type="password" placeholder="Your password"><button type="button" class="ccc-eye" aria-label="Show password"><i class="ti ti-eye"></i></button></div>' +
              '<div class="msg">Please enter your password.</div></div>' +
          '</div>' +
          '<div class="ccc-rowline"><label><input type="checkbox" name="remember" checked>Remember me</label><a href="#" data-signin-forgot>Forgot password?</a></div>' +
          '<div class="ccc-foot block">' +
            '<button type="submit" class="ccc-btn pri block"><i class="ti ti-login-2"></i>Sign in</button>' +
          '</div>' +
          '<div class="ccc-or">or continue with</div>' +
          '<div class="ccc-sso">' +
            '<button type="button"><i class="ti ti-brand-google"></i>Google</button>' +
            '<button type="button"><i class="ti ti-id-badge-2"></i>ABHA / Health ID</button>' +
          '</div>' +
          '<div class="ccc-alt">New here? <a href="#" data-signin-register>Create a candidate account</a></div>' +
        '</form>' +
      '</div>' +
    '</div>';
  document.body.appendChild(ov);

  var bodyHTML = document.getElementById('ccc-signin-body').innerHTML;

  function open() { ov.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { ov.classList.remove('open'); document.body.style.overflow = ''; document.getElementById('ccc-signin-body').innerHTML = bodyHTML; bind(); }

  function bind() {
    var f = document.getElementById('ccc-signin-form');
    if (!f) return;
    f.querySelector('.ccc-eye').addEventListener('click', function () {
      var inp = f.querySelector('input[name="pass"]');
      var showing = inp.type === 'text';
      inp.type = showing ? 'password' : 'text';
      this.innerHTML = showing ? '<i class="ti ti-eye"></i>' : '<i class="ti ti-eye-off"></i>';
    });
    f.querySelector('[data-signin-forgot]').addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('ccc-signin-body').innerHTML =
        '<div class="ccc-done"><div class="tick"><i class="ti ti-mail-fast"></i></div>' +
        '<h4>Reset link on its way</h4><p>If an account exists, we\u2019ll email a password-reset link. Check your inbox in a few minutes.</p>' +
        '<div class="ccc-foot" style="justify-content:center;margin-top:20px;"><button type="button" class="ccc-btn pri" data-signin-close><i class="ti ti-check"></i>Done</button></div></div>';
    });
    f.querySelector('[data-signin-register]').addEventListener('click', function (e) { e.preventDefault(); window.location.href = 'get-certificate.html'; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      f.querySelectorAll('.ccc-field.err').forEach(function (x) { x.classList.remove('err'); });
      var email = f.email.value.trim(), pass = f.pass.value.trim(), ok = true;
      if (!email) { f.querySelector('[data-k="email"]').classList.add('err'); ok = false; }
      if (!pass) { f.querySelector('[data-k="pass"]').classList.add('err'); ok = false; }
      if (!ok) return;
      success(email);
    });
  }
  bind();

  function success(email) {
    document.getElementById('ccc-signin-body').innerHTML =
      '<div class="ccc-done">' +
        '<div class="tick"><i class="ti ti-check"></i></div>' +
        '<h4>Welcome back</h4>' +
        '<p>Signed in as <b>' + esc(email) + '</b>. Redirecting you to your dashboard\u2026</p>' +
        '<div class="ccc-foot" style="justify-content:center;margin-top:20px;">' +
          '<button type="button" class="ccc-btn pri" data-signin-close><i class="ti ti-layout-dashboard"></i>Continue</button>' +
        '</div>' +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-signin-open]')) { e.preventDefault(); open(); return; }
    if (e.target.closest('[data-signin-close]')) { e.preventDefault(); close(); return; }
    if (e.target === ov) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });
})();
