(function () {
  'use strict';

  /* ---- Data ---- */
  var countries = [
    { flag: '🇷🇺', name: 'Russia',      slug: 'mbbs-in-russia.html',      desc: 'Top-ranked universities, low cost of living, decades of Indian student success.', fee: 'From ₹3.5 Lakh/year' },
    { flag: '🇰🇿', name: 'Kazakhstan',  slug: 'mbbs-in-kazakhstan.html',  desc: 'Modern campuses, FMGE-friendly curriculum, and proximity to India.',              fee: 'From ₹3 Lakh/year' },
    { flag: '🇬🇪', name: 'Georgia',     slug: 'mbbs-in-georgia.html',     desc: 'European-standard education with English instruction and safe environment.',     fee: 'From ₹4 Lakh/year' },
    { flag: '🇵🇭', name: 'Philippines', slug: 'mbbs-in-philippines.html', desc: 'US-style medical curriculum, English-speaking, strong clinical exposure.',       fee: 'From ₹3.5 Lakh/year' },
    { flag: '🇺🇿', name: 'Uzbekistan',  slug: 'mbbs-in-uzbekistan.html',  desc: 'Growing hub for Indian students with affordable fees and quality infrastructure.', fee: 'From ₹2.8 Lakh/year' },
    { flag: '🇰🇬', name: 'Kyrgyzstan',  slug: 'mbbs-in-kyrgyzstan.html',  desc: 'Budget-friendly option with recognized degrees and simplified admission.',       fee: 'From ₹2.5 Lakh/year' }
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

  var galleryFilters = [
    { id: 'all', label: 'All Photos' },
    { id: 'departure', label: 'Airport Send-off' },
    { id: 'counseling', label: 'Counseling' },
    { id: 'campus', label: 'Campus Life' },
    { id: 'clinical', label: 'Clinical Training' },
    { id: 'life', label: 'Student Life' }
  ];

  var galleryItems = [
    { src: 'images/gallery/gallery-07.png', caption: 'One-on-one counseling with Dr. Noman — passport and visa guidance', category: 'counseling' },
    { src: 'images/gallery/gallery-09.png', caption: 'Dr. Noman with students and families at the airport before departure', category: 'departure', wide: true },
    { src: 'images/gallery/gallery-08.png', caption: 'Students ready to fly — luggage loaded and dreams set on MBBS abroad', category: 'departure' },
    { src: 'images/gallery/gallery-10.png', caption: 'Our students at university campus in Russia in white medical coats', category: 'campus' },
    { src: 'images/gallery/gallery-05.png', caption: 'Hands-on anatomy lab session at an international medical university', category: 'clinical' },
    { src: 'images/gallery/gallery-06.png', caption: 'Anatomy practical training with specimens and medical equipment', category: 'clinical' },
    { src: 'images/gallery/gallery-12.png', caption: 'Dr. Noman teaching with anatomical models at the university', category: 'clinical' },
    { src: 'images/gallery/gallery-04.png', caption: 'Orientation session for Indian students at a top medical university abroad', category: 'campus' },
    { src: 'images/gallery/gallery-02.png', caption: 'Student batch arriving at international airport — customs zone', category: 'departure', wide: true },
    { src: 'images/gallery/gallery-03.png', caption: 'Group send-off at boarding gate — wishing our students success', category: 'departure' },
    { src: 'images/gallery/gallery-01.png', caption: 'Students and families at the airport before flying for MBBS abroad', category: 'departure' },
    { src: 'images/gallery/gallery-11.png', caption: 'Another successful batch departing for their medical journey', category: 'departure' },
    { src: 'images/gallery/gallery-14.png', caption: 'Dr. Noman personally accompanying students at the airport', category: 'departure' },
    { src: 'images/gallery/gallery-13.png', caption: 'Student life abroad — sharing meals and building community in the hostel', category: 'life' }
  ];

  var videos = [
    {
      id: 'TR7Owu2SYwE',
      title: 'MBBS Abroad Guidance',
      desc: 'Expert advice on choosing the right country and university for your medical career.',
      thumb: 'images/gallery/gallery-07.png',
      featured: true
    },
    {
      id: 'bojgS4I-Mkw',
      title: 'Student Departure Highlights',
      desc: 'Watch our students prepare for their journey to top medical universities.',
      thumb: 'images/gallery/gallery-09.png'
    },
    {
      id: '4Li9AQo2g_M',
      title: 'Life as an MBBS Student Abroad',
      desc: 'Campus tours, hostel life, and what to expect when you study medicine overseas.',
      thumb: 'images/gallery/gallery-10.png'
    },
    {
      id: 'lYiMY57IJTM',
      title: 'University & Admission Process',
      desc: 'Step-by-step walkthrough of admissions, documents, and visa processing.',
      thumb: 'images/gallery/gallery-04.png'
    },
    {
      id: 'H5ASDoKdHtg',
      title: 'Clinical Training Abroad',
      desc: 'See how our students gain hands-on medical experience at international universities.',
      thumb: 'images/gallery/gallery-05.png'
    },
    {
      id: 'n4zUNexKYCU',
      title: 'Why Choose Career MBBS Abroad',
      desc: 'Transparent counseling, verified universities, and end-to-end support you can trust.',
      thumb: 'images/gallery/gallery-08.png'
    }
  ];

  var activeGalleryFilter = 'all';
  var lightboxIndex = 0;
  var filteredGallery = galleryItems.slice();

  var playIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';

  var categoryLabels = {
    departure: 'Departure',
    counseling: 'Counseling',
    campus: 'Campus',
    clinical: 'Clinical',
    life: 'Student Life'
  };

  /* ---- Render dynamic sections ---- */
  function renderCountries() {
    var grid = document.getElementById('countryGrid');
    if (!grid) return;
    grid.innerHTML = countries.map(function (c) {
      return '<a href="' + c.slug + '" class="country-card reveal">' +
        '<div class="flag">' + c.flag + '</div>' +
        '<h3>MBBS in ' + c.name + '</h3>' +
        '<p>' + c.desc + '</p>' +
        '<span class="fee">' + c.fee + '</span>' +
      '</a>';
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

  function getFilteredGallery() {
    if (activeGalleryFilter === 'all') return galleryItems.slice();
    return galleryItems.filter(function (item) { return item.category === activeGalleryFilter; });
  }

  function renderGalleryFilters() {
    var el = document.getElementById('galleryFilters');
    if (!el) return;
    el.innerHTML = galleryFilters.map(function (f) {
      return '<button type="button" class="gallery-filter' + (f.id === activeGalleryFilter ? ' active' : '') +
        '" data-filter="' + f.id + '" role="tab" aria-selected="' + (f.id === activeGalleryFilter) + '">' +
        f.label + '</button>';
    }).join('');
  }

  function renderGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;
    filteredGallery = getFilteredGallery();
    grid.innerHTML = filteredGallery.map(function (item, i) {
      var cls = 'gallery-item reveal' + (item.wide ? ' wide' : '');
      return '<button type="button" class="' + cls + '" data-index="' + i + '" aria-label="' + item.caption + '">' +
        '<img src="' + item.src + '" alt="' + item.caption + '" loading="lazy">' +
        '<span class="gallery-item-tag">' + (categoryLabels[item.category] || item.category) + '</span>' +
        '<span class="gallery-item-overlay"><span>' + item.caption + '</span></span>' +
      '</button>';
    }).join('');
    initReveal();
  }

  function renderVideoFeature(video) {
    var el = document.getElementById('videoFeature');
    if (!el || !video) return;
    el.innerHTML =
      '<div class="video-feature-inner">' +
        '<div class="video-feature-player">' +
          '<iframe src="https://www.youtube-nocookie.com/embed/' + video.id + '?rel=0" ' +
            'title="' + video.title + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>' +
        '</div>' +
        '<div class="video-feature-info">' +
          '<span class="tag">Featured Video</span>' +
          '<h3>' + video.title + '</h3>' +
          '<p>' + video.desc + '</p>' +
        '</div>' +
      '</div>';
  }

  function renderVideos() {
    var grid = document.getElementById('videoGrid');
    if (!grid) return;
    var featured = videos.find(function (v) { return v.featured; }) || videos[0];
    var rest = videos.filter(function (v) { return v.id !== featured.id; });
    renderVideoFeature(featured);
    grid.innerHTML = rest.map(function (v) {
      return '<article class="video-card reveal" data-video-id="' + v.id + '" tabindex="0" role="button" aria-label="Play ' + v.title + '">' +
        '<div class="video-card-thumb">' +
          '<img src="' + v.thumb + '" alt="' + v.title + '" loading="lazy">' +
          '<span class="video-card-play">' + playIcon + '</span>' +
        '</div>' +
        '<div class="video-card-body">' +
          '<h4>' + v.title + '</h4>' +
          '<p>' + v.desc + '</p>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function openLightbox(index) {
    var box = document.getElementById('lightbox');
    var img = document.getElementById('lightboxImg');
    var cap = document.getElementById('lightboxCaption');
    if (!box || !img || !filteredGallery[index]) return;
    lightboxIndex = index;
    img.src = filteredGallery[index].src;
    img.alt = filteredGallery[index].caption;
    cap.textContent = filteredGallery[index].caption;
    box.hidden = false;
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var box = document.getElementById('lightbox');
    if (!box) return;
    box.hidden = true;
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    if (!filteredGallery.length) return;
    lightboxIndex = (lightboxIndex + dir + filteredGallery.length) % filteredGallery.length;
    openLightbox(lightboxIndex);
  }

  function playVideo(id) {
    var video = videos.find(function (v) { return v.id === id; });
    if (!video) return;
    renderVideoFeature(video);
    var section = document.getElementById('videos');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function initGallery() {
    renderGalleryFilters();
    renderGallery();

    var filters = document.getElementById('galleryFilters');
    if (filters) {
      filters.addEventListener('click', function (e) {
        var btn = e.target.closest('.gallery-filter');
        if (!btn) return;
        activeGalleryFilter = btn.getAttribute('data-filter');
        renderGalleryFilters();
        renderGallery();
      });
    }

    var grid = document.getElementById('galleryGrid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var item = e.target.closest('.gallery-item');
        if (!item) return;
        openLightbox(parseInt(item.getAttribute('data-index'), 10));
      });
    }

    var closeBtn = document.getElementById('lightboxClose');
    var prevBtn = document.getElementById('lightboxPrev');
    var nextBtn = document.getElementById('lightboxNext');
    var box = document.getElementById('lightbox');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });
    if (box) {
      box.addEventListener('click', function (e) {
        if (e.target === box) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (document.getElementById('lightbox').hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function initVideos() {
    renderVideos();
    var grid = document.getElementById('videoGrid');
    if (!grid) return;
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('.video-card');
      if (!card) return;
      playVideo(card.getAttribute('data-video-id'));
    });
    grid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var card = e.target.closest('.video-card');
      if (!card) return;
      e.preventDefault();
      playVideo(card.getAttribute('data-video-id'));
    });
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
  function normalizePhone(raw) {
    var digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
    if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
    return digits;
  }

  function getFormData(form) {
    return {
      name: form.querySelector('[name="name"]').value.trim(),
      phone: normalizePhone(form.querySelector('[name="phone"]').value.trim()),
      email: form.querySelector('[name="email"]').value.trim(),
      neet: form.querySelector('[name="neet"]').value.trim(),
      country: form.querySelector('[name="country"]').value,
      message: form.querySelector('[name="message"]').value.trim()
    };
  }

  function sendInquiry(data) {
    return fetch('/.netlify/functions/submit-inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) { return res.json(); });
  }

  function sendNetlifyForm(form) {
    return fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    });
  }

  function initForm() {
    var form = document.getElementById('inquiryForm');
    var success = document.getElementById('formSuccess');
    var error = document.getElementById('formError');
    var submitBtn = document.getElementById('submitBtn');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var phoneEl = form.querySelector('[name="phone"]');
      var nameEl  = form.querySelector('[name="name"]');

      phoneEl.classList.remove('error');
      nameEl.classList.remove('error');
      if (success) success.hidden = true;
      if (error) error.hidden = true;

      if (!nameEl.value.trim()) {
        nameEl.classList.add('error');
        nameEl.focus();
        return;
      }

      var phone = normalizePhone(phoneEl.value.trim());
      if (phone.length !== 10) {
        phoneEl.classList.add('error');
        phoneEl.focus();
        return;
      }
      phoneEl.value = phone;

      var data = getFormData(form);
      var originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      Promise.all([
        sendInquiry(data),
        sendNetlifyForm(form)
      ]).then(function () {
        if (success) {
          success.hidden = false;
          success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        form.reset();
      }).catch(function () {
        if (error) error.hidden = false;
      }).finally(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      });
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
    initGallery();
    initVideos();
    initMenu();
    initHeader();
    initReveal();
    initForm();
    initActiveNav();
  });
})();
