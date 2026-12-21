/* Shared behavior for experience detail pages:
   theme toggle, glass nav indicator, reading progress, back-to-top, gallery lightbox. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Theme */
  var toggle = document.querySelector('.theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');
  function themeLabel() {
    if (!toggle) return;
    var dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    toggle.setAttribute('aria-pressed', String(dark));
    if (themeColor) themeColor.setAttribute('content', dark ? '#101010' : '#ffffff');
  }
  themeLabel();
  if (toggle) {
    toggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('wj-theme', root.dataset.theme); } catch (e) { /* ignore */ }
      themeLabel();
    });
  }

  /* Navigation indicator */
  var nav = document.querySelector('.glass-nav');
  var indicator = nav ? nav.querySelector('.glass-nav-indicator') : null;
  var activeLink = nav ? nav.querySelector('a[aria-current="location"]') : null;
  function placeIndicator() {
    if (!indicator || !activeLink) return;
    indicator.style.width = activeLink.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + activeLink.offsetLeft + 'px)';
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeIndicator);
  placeIndicator();

  /* Reading progress + back-to-top */
  var progress = document.querySelector('.reading-progress');
  var backToTop = document.getElementById('backToTop');
  var queued = false;
  function updateScrollUI() {
    queued = false;
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ')';
    }
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 390);
  }
  function scheduleScroll() {
    if (!queued) { queued = true; window.requestAnimationFrame(updateScrollUI); }
  }
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', function () { placeIndicator(); scheduleScroll(); });
  updateScrollUI();
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  }

  /* Gallery lightbox */
  var dialog = document.getElementById('lightbox');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  if (dialog && triggers.length) {
    var lbImg = dialog.querySelector('.lightbox-figure img');
    var lbCaption = dialog.querySelector('.lightbox-caption');
    var lbCount = dialog.querySelector('.lightbox-count');
    var prevBtn = dialog.querySelector('[data-lb-action="prev"]');
    var nextBtn = dialog.querySelector('[data-lb-action="next"]');
    var current = 0;
    var opener = null;

    function itemFor(btn) {
      var img = btn.querySelector('img');
      return {
        src: btn.getAttribute('data-full') || (img && img.currentSrc) || (img && img.src) || '',
        alt: (img && img.alt) || '',
        caption: btn.getAttribute('data-caption') || (img && img.alt) || ''
      };
    }
    var items = triggers.map(itemFor);

    function render() {
      var item = items[current];
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      lbCaption.textContent = item.caption;
      if (lbCount) lbCount.textContent = (current + 1) + ' / ' + items.length;
      if (prevBtn) prevBtn.disabled = items.length < 2;
      if (nextBtn) nextBtn.disabled = items.length < 2;
    }
    function show(index) {
      current = (index + items.length) % items.length;
      render();
    }
    function openLightbox(index, btn) {
      current = index;
      opener = btn || null;
      render();
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }
    triggers.forEach(function (btn, i) {
      btn.addEventListener('click', function () { openLightbox(i, btn); });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { show(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(current + 1); });
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
      var action = event.target.closest && event.target.closest('[data-lb-action]');
      if (!action) return;
      if (action.getAttribute('data-lb-action') === 'close') dialog.close();
    });
    dialog.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
      else if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
    });
    dialog.addEventListener('close', function () {
      lbImg.removeAttribute('src');
      if (opener && typeof opener.focus === 'function') opener.focus();
    });
  }
})();
