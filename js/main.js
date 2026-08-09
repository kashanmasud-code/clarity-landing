(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var toggle = nav ? nav.querySelector('.nav__toggle') : null;
  var mobilePanel = nav ? nav.querySelector('.nav__mobile') : null;

  // Sticky nav background swap on scroll
  if (nav) {
    var onScroll = function () {
      if (window.scrollY > 8) {
        nav.classList.add('is-scrolled');
      } else {
        nav.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu toggle
  if (nav && toggle && mobilePanel) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu after tapping a link
    mobilePanel.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();
