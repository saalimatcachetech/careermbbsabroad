(function () {
  'use strict';

  /* ---- Data ---- */
  var countries = [
    { flag: '🇷🇺', name: 'Russia',      desc: 'Top-ranked universities, low cost of living, decades of Indian student success.', fee: 'From ₹3.5 Lakh/year' },
    { flag: '🇰🇿', name: 'Kazakhstan',  desc: 'Modern campuses, FMGE-friendly curriculum, and proximity to India.',              fee: 'From ₹3 Lakh/year' },
    { flag: '🇬🇪', name: 'Georgia',     desc: 'European-standard education with English instruction and safe environment.',     fee: 'From ₹4 Lakh/year' },
    { flag: '🇵🇭', name: 'Philippines', desc: 'US-style medical curriculum, English-speaking, strong clinical exposure.',       fee: 'From ₹3.5 Lakh/year' },
    { flag: '🇺🇿', name: 'Uzbekistan',  desc: 'Growing hub for Indian students with affordable fees and quality infrastructure.', fee: 'From ₹2.8 Lakh/year' },
    { flag: '🇰🇬', name: 'Kyrgyzstan',  desc: 'Budget-friendly option with recognized degrees and simplified admission.',       fee: 'From ₹2.5 Lakh/year' }
  ];

  var services = [
    { num: '01', title: 'Career Counseling',    desc: 'One-on-one sessions to match your profile, budget, and goals with the right university.' },
    { num: '02', title: 'University Selection', desc: 'Curated list of NMC-compliant, WHO-listed institutions with proven track records.' },
    { num: '03', title: 'Admission Processing', desc: 'Complete application handling — documents, invitation letters, and enrollment.' },
    { num: '04', title: 'Visa & Travel',        desc: 'Visa documentation, interview prep, flight booking, and airport pickup.' },
    { num: '05', title: 'FMGE / NExT Prep',     desc: 'Guidance on licensing exams to help you practice in India after graduation.' },
    { num: '06', title: 'Parent Support',       desc: 'Regular updates, safety briefings, and direct university contact for peace of mind.' }
  ];

  var steps = [
    { title: 'Free Consultation',       desc: 'Share your NEET score, budget, and preferences with our counselor.' },
    { title: 'University Shortlisting', desc: 'Receive a personalized list of best-fit universities and fee breakdowns.' },
    { title: 'Application & Admission', desc: 'We submit your application and secure your admission letter.' },
    { title: 'Visa Processing',         desc: 'Complete visa documentation and embassy appointment support.' },
    { title: 'Fly & Begin MBBS',        desc: 'Travel arrangements, hostel setup, and orientation at your university.' }
  ];

  /* ---- Render dynamic sections ---- */
  function renderCountries() {
    var grid = document.getElementById('countryGrid');
    if (!grid) return;
    grid.innerHTML = countries.map(function (c) {
      return '<article class="country-card reveal">' +
        '<div class="flag">' + c.flag + '</div>' +
        '<h3>' + c.name + '</h3>' +
        '<p>' + c.desc + '</p>' +
        '<span class="fee">' + c.fee + '</span>' +
      '</article>';
    }).join('');
  }

  function renderServices() {
    var list = document.getElementById('servicesList');
    if (!list) return;
    list.innerHTML = services.map(function (s) {
      return '<div class="service-block reveal">' +
        '<span class="num">' + s.num + '</span>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
      '</div>';
    }).join('');
  }

  function renderSteps() {
    var ol = document.getElementById('processSteps');
    if (!ol) return;
    ol.innerHTML = steps.map(function (s) {
      return '<li class="reveal"><strong>' + s.title + '</strong><p>' + s.desc + '</p></li>';
    }).join('');
  }

  /* ---- Mobile menu ---- */
  function initMenu() {
    var btn = document.getElementById('menuBtn');
    var nav = document.getElementById('siteNav');
    if (!btn || !nav) return;

    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', open);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        btn.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Header scroll shadow ---- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    if (!header) return;
    window.addEventListener('scroll', function () {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ---- Scroll reveal ---- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ---- Form handling ---- */
  function initForm() {
    var form = document.getElementById('inquiryForm');
    var success = document.getElementById('formSuccess');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var phone = form.querySelector('[name="phone"]');
      var name  = form.querySelector('[name="name"]');

      phone.classList.remove('error');
      name.classList.remove('error');

      if (!name.value.trim()) { name.classList.add('error'); name.focus(); return; }
      if (!/^\d{10}$/.test(phone.value.replace(/\D/g, ''))) {
        phone.classList.add('error');
        phone.focus();
        return;
      }

      /* Build WhatsApp message with form data */
      var msg = 'Hi Career MBBS Abroad,%0A%0A';
      msg += 'Name: ' + encodeURIComponent(name.value.trim()) + '%0A';
      msg += 'Phone: ' + encodeURIComponent(phone.value.trim()) + '%0A';
      var email = form.querySelector('[name="email"]').value;
      if (email) msg += 'Email: ' + encodeURIComponent(email) + '%0A';
      var neet = form.querySelector('[name="neet"]').value;
      if (neet) msg += 'NEET Score: ' + encodeURIComponent(neet) + '%0A';
      var country = form.querySelector('[name="country"]').value;
      if (country) msg += 'Country: ' + encodeURIComponent(country) + '%0A';
      var message = form.querySelector('[name="message"]').value;
      if (message) msg += 'Message: ' + encodeURIComponent(message) + '%0A';

      /* Open WhatsApp with pre-filled message (optional — also show success) */
      window.open('https://wa.me/919220876980?text=' + msg, '_blank');

      success.hidden = false;
      form.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* ---- Smooth active nav highlight ---- */
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var links = document.querySelectorAll('.site-nav a:not(.nav-cta)');
    if (!sections.length) return;

    window.addEventListener('scroll', function () {
      var scrollY = window.scrollY + 100;
      sections.forEach(function (sec) {
        var top = sec.offsetTop;
        var h = sec.offsetHeight;
        var id = sec.getAttribute('id');
        if (scrollY >= top && scrollY < top + h) {
          links.forEach(function (l) {
            l.style.color = l.getAttribute('href') === '#' + id ? 'var(--teal)' : '';
          });
        }
      });
    }, { passive: true });
  }

  /* ---- Init ---- */
  document.addEventListener('DOMContentLoaded', function () {
    renderCountries();
    renderServices();
    renderSteps();
    initMenu();
    initHeader();
    initReveal();
    initForm();
    initActiveNav();
  });
})();
