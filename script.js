(function () {
  'use strict';

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var primaryNav = document.getElementById('primaryNav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Prevent picking a date in the past
  var dateInput = document.getElementById('preferredDate');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }

  // Booking form — submits to Formspree via fetch; falls back to a normal
  // form POST (using the form's action/method) if JS or the request fails.
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('formStatus');

  if (form && status) {
    form.addEventListener('submit', function (e) {
      if (!form.checkValidity()) {
        e.preventDefault();
        form.reportValidity();
        return;
      }

      e.preventDefault();

      var name = form.elements['name'].value.trim();
      var submitBtn = form.querySelector('button[type="submit"]');

      status.textContent = 'Sending your inquiry…';
      if (submitBtn) submitBtn.disabled = true;

      fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            status.textContent = 'Thank you, ' + name + '! Your inquiry has been received — Amara will reply within 48 hours.';
            form.reset();
          } else {
            status.textContent = 'Something went wrong sending your inquiry. Please email hello@amaraslens.com directly.';
          }
        })
        .catch(function () {
          status.textContent = 'Something went wrong sending your inquiry. Please email hello@amaraslens.com directly.';
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }
})();
