/* 王进 · Jin Wang — personal homepage (ocean-glass edition)
   Theme, glass navigation, paper filter, footer landscapes and the Meet me story.
   Interaction patterns follow the public w-r-s homepage; original implementation. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     Theme
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     Glass highlight for pointer devices
     ------------------------------------------------------------------------ */
  var glassSurfaces = document.querySelectorAll('.glass-nav, .theme-toggle, #tagFilter, .mountain-actions .mountain-cta, #backToTop');
  glassSurfaces.forEach(function (surface) {
    surface.addEventListener('pointermove', function (event) {
      if (event.pointerType !== 'mouse' || reduced.matches) return;
      var rect = surface.getBoundingClientRect();
      surface.style.setProperty('--shine-x', (event.clientX - rect.left) + 'px');
      surface.style.setProperty('--shine-y', (event.clientY - rect.top) + 'px');
    });
  });

  /* ------------------------------------------------------------------------
     Navigation: sliding pill, scroll spy, reading progress, back to top
     ------------------------------------------------------------------------ */
  var nav = document.querySelector('.glass-nav');
  var indicator = nav ? nav.querySelector('.glass-nav-indicator') : null;
  var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a')) : [];
  var progress = document.querySelector('.reading-progress');
  var backToTop = document.getElementById('backToTop');
  var queued = false;

  function selectLink(link) {
    navLinks.forEach(function (item) {
      if (item === link) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
    if (indicator && link) {
      indicator.style.width = link.offsetWidth + 'px';
      indicator.style.transform = 'translateX(' + link.offsetLeft + 'px)';
    }
  }

  function updateScrollUI() {
    queued = false;

    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0) + ')';
    }

    if (navLinks.length) {
      var active = navLinks[0];
      navLinks.forEach(function (link) {
        var target = document.querySelector(link.hash);
        if (target && target.getBoundingClientRect().top <= 180) active = link;
      });
      selectLink(active);
    }

    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 420);
  }

  function scheduleUpdate() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  navLinks.forEach(function (link) { link.addEventListener('click', function () { selectLink(link); }); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateScrollUI);
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Publications filter
     ------------------------------------------------------------------------ */
  var filter = document.getElementById('tagFilter');
  var pubRows = Array.prototype.slice.call(document.querySelectorAll('#publications tr[data-tags]'));

  if (filter) {
    filter.addEventListener('click', function (event) {
      var btn = event.target.closest('button[data-tag]');
      if (!btn) return;
      var tag = btn.getAttribute('data-tag');
      Array.prototype.forEach.call(filter.querySelectorAll('button[data-tag]'), function (b) {
        var active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      pubRows.forEach(function (row) {
        var tags = (row.getAttribute('data-tags') || '').split(/\s+/);
        row.hidden = tag !== 'all' && tags.indexOf(tag) === -1;
      });
      if (!reduced.matches) {
        pubRows.forEach(function (row) {
          if (!row.hidden && row.animate) {
            row.animate(
              [{ opacity: 0.35, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }],
              { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' }
            );
          }
        });
      }
    });
  }

  /* Make the whole experience row clickable while keeping its title link and
     other controls keyboard-accessible. Clicks on links or text selections
     keep their native behavior. */
  Array.prototype.forEach.call(document.querySelectorAll('.experience-item[data-detail-href]'), function (item) {
    item.addEventListener('click', function (event) {
      if (event.target.closest('a, button, summary, input, select, textarea, label')) return;
      var selection = window.getSelection ? String(window.getSelection()) : '';
      if (selection.length) return;
      window.location.href = item.getAttribute('data-detail-href');
    });
  });

  /* ------------------------------------------------------------------------
     Footer: rotate landscapes and a few short mottos between visits
     ------------------------------------------------------------------------ */
  var landscapes = ['forest.webp', 'whale.webp', 'bamboo.webp', 'fjord.webp'];
  var mountain = document.getElementById('random-mountain-picture');
  if (mountain) {
    try {
      var seenLandscape = localStorage.getItem('wj-landscape-last') || '';
      var available = landscapes.filter(function (name) { return name !== seenLandscape; });
      var chosen = available[Math.floor(Math.random() * available.length)] || landscapes[0];
      mountain.src = 'assets/landscapes/' + chosen;
      localStorage.setItem('wj-landscape-last', chosen);
    } catch (e) { /* keep the initial forest image */ }
    mountain.addEventListener('error', function () {
      mountain.hidden = true;
      var fallback = document.querySelector('.mountain-fallback');
      if (fallback) fallback.hidden = false;
    });
  }

  var mottos = [
    '让每一帧条纹，都更接近真实的三维世界。',
    '把研究做成系统，也把系统带到真实业务里。',
    '保持好奇，继续探索。'
  ];
  var motto = document.getElementById('footer-motto');
  if (motto) {
    try {
      var previousMotto = localStorage.getItem('wj-motto-last') || '';
      var candidates = mottos.filter(function (line) { return line !== previousMotto; });
      var nextMotto = candidates[Math.floor(Math.random() * candidates.length)] || mottos[0];
      motto.textContent = nextMotto;
      localStorage.setItem('wj-motto-last', nextMotto);
    } catch (e) { /* keep default */ }
  }

  /* ------------------------------------------------------------------------
     Meet me — four-scene self-advancing story
     ------------------------------------------------------------------------ */
  var story = document.getElementById('intro-story');
  var opener = document.getElementById('intro-play');
  if (story && opener) {
    var scenes = Array.prototype.slice.call(story.querySelectorAll('.work-scene'));
    var backdrops = Array.prototype.slice.call(story.querySelectorAll('.intro-backdrop'));
    var bars = Array.prototype.slice.call(story.querySelectorAll('.intro-track i'));
    var sky = story.querySelector('.intro-sky');
    var pauseBtn = story.querySelector('[data-action="pause"]');
    var durations = scenes.map(function (scene) { return Math.max(4, Number(scene.getAttribute('data-seconds')) || 10); });
    var totalSeconds = durations.reduce(function (sum, n) { return sum + n; }, 0);
    var totalLabel = story.querySelector('#intro-total');
    var timeLabel = opener.querySelector('time');

    if (totalLabel) totalLabel.textContent = totalSeconds + 's';
    if (timeLabel) { timeLabel.textContent = Math.floor(totalSeconds / 60) + ':' + String(totalSeconds % 60).padStart(2, '0'); timeLabel.setAttribute('datetime', 'PT' + totalSeconds + 'S'); }

    var current = 0;
    var elapsed = 0;
    var playing = false;
    var raf = 0;
    var last = 0;

    function render() {
      bars.forEach(function (bar, i) {
        var done = i < current ? 1 : i === current ? Math.min(1, elapsed / durations[current]) : 0;
        bar.style.setProperty('--done', String(done));
      });
    }

    function show(index) {
      current = (index + scenes.length) % scenes.length;
      scenes.forEach(function (scene, i) { scene.hidden = i !== current; });
      backdrops.forEach(function (backdrop, i) {
        var active = i === current;
        backdrop.style.setProperty('--duration', durations[current] + 's');
        backdrop.classList.toggle('is-active', active);
      });
      elapsed = 0;
      render();
    }

    function setPlaying(state) {
      if (state === playing) return;
      playing = state;
      if (sky) sky.classList.toggle('is-paused', !playing);
      if (pauseBtn) pauseBtn.textContent = playing ? '暂停' : '继续';
      if (playing) {
        if (elapsed >= durations[current]) elapsed = 0;
        last = performance.now();
        raf = window.requestAnimationFrame(tick);
      } else {
        window.cancelAnimationFrame(raf);
      }
    }

    function tick(now) {
      if (!playing) return;
      var dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      elapsed += dt;

      if (elapsed >= durations[current]) {
        if (current < scenes.length - 1) {
          show(current + 1);
          last = now;
        } else {
          elapsed = durations[current];
          render();
          setPlaying(false);
          return;
        }
      }
      render();
      raf = window.requestAnimationFrame(tick);
    }

    function step(direction) {
      window.cancelAnimationFrame(raf);
      show(current + direction);
      last = performance.now();
      if (playing) raf = window.requestAnimationFrame(tick);
    }

    function openStory() {
      if (typeof story.showModal === 'function') {
        if (!story.open) story.showModal();
      } else {
        story.setAttribute('open', '');
      }
      root.style.overflow = 'hidden';
      show(0);
      // Force a fresh backdrop fade-in when re-opening the dialog.
      var activeBackdrop = backdrops[current];
      if (activeBackdrop) {
        activeBackdrop.classList.remove('is-active');
        window.requestAnimationFrame(function () { activeBackdrop.classList.add('is-active'); });
      }
      playing = false;
      if (reduced.matches) {
        if (pauseBtn) pauseBtn.textContent = '继续';
        if (sky) sky.classList.add('is-paused');
      } else {
        setPlaying(true);
      }
    }

    opener.addEventListener('click', openStory);
    pauseBtn.addEventListener('click', function () { setPlaying(!playing); });
    story.querySelector('[data-action="prev"]').addEventListener('click', function () { step(-1); });
    story.querySelector('[data-action="next"]').addEventListener('click', function () { step(1); });
    story.querySelector('[data-action="close"]').addEventListener('click', function () { if (story.open) story.close(); });

    story.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      else if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
      else if (event.key === ' ' && event.target === story) { event.preventDefault(); setPlaying(!playing); }
    });

    story.addEventListener('close', function () {
      setPlaying(false);
      root.style.overflow = '';
    });
  }
})();
