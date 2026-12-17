// Ahmad Hassan — portfolio site interactions

// Subtle custom cursor (desktop, fine pointers only)
(function () {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var dot = document.querySelector('.cursor-dot');
  var ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;
  document.body.classList.add('custom-cursor');
  var mx = -100, my = -100, rx = -100, ry = -100;
  document.addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });
  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(loop);
  })();
  document.querySelectorAll('a, button, .work-card, select, input, textarea').forEach(function (el) {
    el.addEventListener('mouseenter', function () { ring.classList.add('grow'); });
    el.addEventListener('mouseleave', function () { ring.classList.remove('grow'); });
  });
})();

// Stagger reveal delays inside grids
document.querySelectorAll('.services-grid .reveal, .portfolio-grid .reveal').forEach(function (el, i) {
  el.style.transitionDelay = ((i % 3) * 90) + 'ms';
});

// Mobile nav
var navToggle = document.querySelector('.nav-toggle');
var navLinks = document.querySelector('.nav-links');
if (navToggle) {
  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { navLinks.classList.remove('open'); });
  });
}

// Active nav link on scroll
var sections = document.querySelectorAll('section[id], header[id]');
var navAnchors = document.querySelectorAll('.nav-links a');
function setActiveNav() {
  var pos = window.scrollY + 120;
  var current = 'home';
  sections.forEach(function (s) {
    if (s.offsetTop <= pos) current = s.id;
  });
  navAnchors.forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}
window.addEventListener('scroll', setActiveNav);
setActiveNav();

// Reveal on scroll
var revealEls = document.querySelectorAll('.reveal');
var io = new IntersectionObserver(function (entries) {
  entries.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
revealEls.forEach(function (el) { io.observe(el); });

// Portfolio filters
var filterBtns = document.querySelectorAll('.filter-btn');
var workCards = document.querySelectorAll('.work-card');
filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var f = btn.getAttribute('data-filter');
    workCards.forEach(function (card) {
      var show = f === 'all' || card.getAttribute('data-category') === f;
      card.classList.toggle('hidden', !show);
    });
  });
});

// Portfolio toggle (mobile): "Want to See Portfolio" expands / collapses the section
var portfolioWrap = document.querySelector('.portfolio-wrap');
var portfolioToggle = document.querySelector('.portfolio-toggle');
if (portfolioWrap && portfolioToggle) {
  portfolioToggle.addEventListener('click', function () {
    var collapsed = portfolioWrap.classList.toggle('collapsed');
    portfolioToggle.textContent = collapsed
      ? 'Want to See Portfolio  \u2193'
      : 'Hide Portfolio  \u2191';
    if (!collapsed) {
      portfolioWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// Video modal (Google Drive preview)
var modal = document.getElementById('video-modal');
var modalTitle = document.getElementById('modal-title');
var modalFrame = document.getElementById('modal-frame');
var modalDriveLink = document.getElementById('modal-drive-link');
var modalCat = document.getElementById('modal-cat');

function openVideo(card) {
  modalTitle.textContent = card.getAttribute('data-title');
  modalCat.textContent = card.getAttribute('data-cat-label');
  modalFrame.src = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/preview';
  modalDriveLink.href = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/view?usp=sharing';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  modal.classList.remove('open');
  modalFrame.src = '';
  document.body.style.overflow = '';
}
workCards.forEach(function (card) {
  card.addEventListener('click', function () { openVideo(card); });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(card); }
  });
});
document.querySelector('.modal-close').addEventListener('click', closeVideo);
document.querySelector('.modal-backdrop').addEventListener('click', closeVideo);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeVideo();
});

// Testimonials: auto-rotating carousel, one at a time, looping
(function () {
  var cards = document.querySelectorAll('#testi-stage .testi-card');
  var dotsWrap = document.getElementById('testi-dots');
  if (!cards.length || !dotsWrap) return;
  var idx = 0, timer = null;
  cards.forEach(function (_, i) {
    var d = document.createElement('button');
    d.className = 'testi-dot' + (i === 0 ? ' active' : '');
    d.type = 'button';
    d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
    d.addEventListener('click', function () { show(i); restart(); });
    dotsWrap.appendChild(d);
  });
  var dots = dotsWrap.querySelectorAll('.testi-dot');
  function show(i) {
    idx = (i + cards.length) % cards.length;
    cards.forEach(function (c, j) { c.classList.toggle('active', j === idx); });
    dots.forEach(function (d, j) { d.classList.toggle('active', j === idx); });
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { show(idx + 1); }, 5000);
  }
  document.getElementById('testi-prev').addEventListener('click', function () { show(idx - 1); restart(); });
  document.getElementById('testi-next').addEventListener('click', function () { show(idx + 1); restart(); });
  var stage = document.getElementById('testi-stage');
  stage.addEventListener('mouseenter', function () { clearInterval(timer); });
  stage.addEventListener('mouseleave', restart);
  restart();
})();

// Contact form: send via FormSubmit AJAX so the visitor stays on the page
// and gets a clear success / failure message. Delivery to Gmail still
// requires the one-time FormSubmit activation for this address.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var btn = document.getElementById('form-submit-btn');
  var okBox = document.getElementById('form-success');
  var errBox = document.getElementById('form-error');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    okBox.classList.remove('show');
    errBox.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Sending…';
    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      project_type: form.project_type.value,
      message: form.message.value.trim(),
      _subject: 'New project enquiry — Ahmad Hassan website',
      _template: 'table',
      _captcha: 'false',
      _honey: ''
    };
    fetch('https://formsubmit.co/ajax/ahmadhassan.freelancing@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (res) { if (!res.ok) throw new Error('send failed'); return res.json(); })
      .then(function () {
        form.reset();
        okBox.classList.add('show');
        okBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        errBox.style.display = 'block';
        errBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      });
  });
})();

// Footer year
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
