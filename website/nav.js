/* Mobile nav toggle + solid-on-scroll for the overlay banner nav. */
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.nav-toggle');
    if (t) { e.preventDefault(); t.closest('.nav').classList.toggle('open'); return; }
    var lnk = e.target.closest('.nav.open .nav-links a, .nav.open .nav-actions a, .nav.open .nav-actions button');
    if (lnk) { var nav = lnk.closest('.nav'); if (nav) nav.classList.remove('open'); }
  });
  var nav = document.querySelector('.nav');
  if (nav) {
    var hasBanner = !!document.querySelector('.banner, .pbanner');
    if (!hasBanner) {
      nav.classList.add('scrolled');
    } else {
      var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 20); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }
})();
