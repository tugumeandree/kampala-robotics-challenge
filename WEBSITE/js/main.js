/*
 * Kampala Robotics Challenge 2027 — page behaviour.
 * Plain script (no modules or build step) so the site also works when
 * index.html is opened straight from disk.
 * The page is fully readable without JavaScript; these are enhancements.
 */
(function () {
  'use strict';

  var DAY_MS = 24 * 60 * 60 * 1000;

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    var button = document.querySelector('[data-menu-button]');
    var menu = document.getElementById('mobile-nav');
    if (!button || !menu) return;

    function setOpen(open) {
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
    }

    button.addEventListener('click', function () {
      setOpen(button.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !menu.hidden) {
        setOpen(false);
        button.focus();
      }
    });

    // Close if the viewport grows past the mobile breakpoint.
    window.matchMedia('(min-width: 781px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---------- Mission filters ---------- */
  function initMissionFilters() {
    var buttons = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('.mission[data-type]');
    var status = document.querySelector('[data-filter-status]');
    if (!buttons.length) return;

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var chosen = button.dataset.filter;
        var shown = 0;

        buttons.forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === button));
        });

        cards.forEach(function (card) {
          var match = chosen === 'all' || card.dataset.type === chosen;
          card.hidden = !match;
          if (match) shown++;
        });

        if (status) {
          status.textContent = 'Showing ' + shown + ' of ' + cards.length + ' missions';
        }
      });
    });
  }

  /* ---------- Highlight the nav link for the section in view ---------- */
  function initActiveNav() {
    if (!('IntersectionObserver' in window)) return;

    var links = document.querySelectorAll('.nav a[href^="#"]');
    var byId = {};
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute('href').slice(1));
      if (section) byId[section.id] = link;
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) { link.removeAttribute('aria-current'); });
        var active = byId[entry.target.id];
        if (active) active.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(byId).forEach(function (id) {
      observer.observe(document.getElementById(id));
    });
  }

  /* ---------- Countdown to the grand finale ---------- */
  function initCountdown() {
    var el = document.querySelector('[data-countdown]');
    if (!el) return;

    var target = new Date(el.dataset.countdown);
    var days = Math.ceil((target - Date.now()) / DAY_MS);

    if (isNaN(days) || days < 0) return;
    el.textContent = days === 0 ? '· Today!' : '· ' + days + (days === 1 ? ' day' : ' days') + ' to go';
  }

  /* ---------- Mark past, current and next stages on the timeline ---------- */
  function initTimeline() {
    var rows = document.querySelectorAll('.timeline__row[data-start]');
    var now = kampalaToday();
    var nextMarked = false;

    rows.forEach(function (row) {
      var start = row.dataset.start;
      var end = row.dataset.end || start;
      var label = null;

      if (end < now) {
        row.classList.add('is-past');
      } else if (start <= now) {
        label = 'Happening now';
        nextMarked = true;
      } else if (!nextMarked) {
        label = 'Up next';
        nextMarked = true;
      }

      if (label) {
        var badge = document.createElement('span');
        badge.className = 'timeline__status';
        badge.textContent = label;
        row.querySelector('strong').after(badge);
      }
    });
  }

  // Today's date in Kampala (UTC+3, no daylight saving) as YYYY-MM-DD.
  function kampalaToday() {
    return new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString().slice(0, 10);
  }

  initMobileMenu();
  initMissionFilters();
  initActiveNav();
  initCountdown();
  initTimeline();
})();
