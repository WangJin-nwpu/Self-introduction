/* 王进 · Jin Wang — personal homepage
   Theme switch, scroll progress, section highlighting and reveal-on-scroll. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Theme switch
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    if (themeToggle) {
      var next = theme === 'dark' ? '浅色' : '深色';
      themeToggle.setAttribute('aria-label', '切换到' + next + '模式');
      themeToggle.setAttribute('title', '切换到' + next + '模式');
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e181f' : '#f7f3ea');
    if (persist) {
      try { localStorage.setItem('wj-theme', theme); } catch (e) { /* storage can be unavailable */ }
    }
  }

  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ------------------------------------------------------------------------
     Reveal on scroll
     ------------------------------------------------------------------------ */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });

    revealItems.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ------------------------------------------------------------------------
     Reading progress + current section in the navigation
     ------------------------------------------------------------------------ */
  var progress = document.getElementById('scroll-progress');
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id], footer[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[href^="#"]'));
  var scheduled = false;

  function updateScrollUI() {
    scheduled = false;

    if (progress) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    }

    if (navLinks.length) {
      var currentId = 'about';
      var marker = window.scrollY + Math.min(window.innerHeight * 0.34, 260);
      sections.forEach(function (section) {
        if (section.offsetTop <= marker) currentId = section.id;
      });
      // The footer is the contact area, not one of the navigation sections.
      if (currentId === 'contact') currentId = '';

      navLinks.forEach(function (link) {
        var isActive = link.getAttribute('href') === '#' + currentId;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }

  function requestScrollUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  updateScrollUI();
})();
