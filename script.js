// Ahmad Hassan — portfolio site interactions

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

// Contact form: show a thank-you note after FormSubmit redirects back with ?sent=1
var params = new URLSearchParams(window.location.search);
if (params.get('sent') === '1') {
  var ok = document.getElementById('form-success');
  if (ok) {
    ok.classList.add('show');
    ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

// Footer year
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
