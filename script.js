// Ahmad Hassan — portfolio site interactions (v3)
// Plain vanilla JS, no libraries. Subtle reveals only.

'use strict';

// Mobile nav
var navToggle = document.querySelector('.nav-toggle');
var navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', function () {
    var open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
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
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

// Reveal on scroll (fades in once; disabled under reduced motion via CSS)
var revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(function (el) { io.observe(el); });
} else {
  revealEls.forEach(function (el) { el.classList.add('visible'); });
}

// Portfolio: filters + "show all"
var grid = document.querySelector('.portfolio-grid');
var filterBtns = document.querySelectorAll('.filter-btn');
var workCards = document.querySelectorAll('.work-card');
var showAllBtn = document.getElementById('show-all-btn');

function applyFilter(f) {
  var shown = 0;
  workCards.forEach(function (card) {
    var match = f === 'all' || card.getAttribute('data-category') === f;
    card.classList.toggle('hidden', !match);
    if (match) shown++;
  });
  // When a specific filter is active, all matches are visible; the
  // "show all" control only applies to the unfiltered view.
  if (showAllBtn) {
    showAllBtn.style.display = f === 'all' ? '' : 'none';
  }
  return shown;
}

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    applyFilter(btn.getAttribute('data-filter'));
  });
});

if (showAllBtn && grid) {
  showAllBtn.addEventListener('click', function () {
    var expanded = grid.classList.toggle('show-all');
    showAllBtn.textContent = expanded ? 'Show fewer projects' : 'Show all 13 projects';
    showAllBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    if (!expanded) {
      document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Portfolio: mobile show/hide toggle (mobile only — desktop always shows)
(function () {
  var section = document.getElementById('portfolio');
  var btn = document.getElementById('portfolio-toggle');
  if (!section || !btn) return;
  var mq = window.matchMedia('(max-width: 768px)');
  function sync() {
    if (mq.matches) {
      var collapsed = section.classList.contains('portfolio-collapsed');
      btn.textContent = collapsed ? 'Show Portfolio' : 'Hide Portfolio';
      btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    }
  }
  // Start collapsed on mobile
  if (mq.matches) section.classList.add('portfolio-collapsed');
  sync();
  btn.addEventListener('click', function () {
    section.classList.toggle('portfolio-collapsed');
    sync();
    if (!section.classList.contains('portfolio-collapsed')) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  });
  if (mq.addEventListener) mq.addEventListener('change', function () {
    if (!mq.matches) section.classList.remove('portfolio-collapsed');
    sync();
  });
})();

// About video: sound toggle + pause when scrolled out of view
(function () {
  var video = document.getElementById('about-video');
  var btn = document.getElementById('sound-toggle');
  if (!video || !btn) return;
  btn.addEventListener('click', function () {
    video.muted = !video.muted;
    btn.classList.toggle('on', !video.muted);
    btn.setAttribute('aria-pressed', String(!video.muted));
    btn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Turn sound off');
    btn.querySelector('.st-label').textContent = video.muted ? 'Sound off' : 'Sound on';
    if (!video.muted) video.play().catch(function () {});
  });
  if ('IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { video.play().catch(function () {}); }
        else { video.pause(); }
      });
    }, { threshold: 0.25 });
    vio.observe(video);
  }
})();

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

// Video modal (Google Drive preview; vertical videos keep 9:16)
var modal = document.getElementById('video-modal');
var modalBox = modal ? modal.querySelector('.modal-box') : null;
var modalTitle = document.getElementById('modal-title');
var modalFrame = document.getElementById('modal-frame');
var modalDriveLink = document.getElementById('modal-drive-link');
var modalCat = document.getElementById('modal-cat');
var lastFocused = null;

function openVideo(card) {
  if (!modal) return;
  lastFocused = document.activeElement;
  modalTitle.textContent = card.getAttribute('data-title');
  modalCat.textContent = card.getAttribute('data-cat-label');
  modalFrame.src = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/preview';
  modalDriveLink.href = 'https://drive.google.com/file/d/' + card.getAttribute('data-drive-id') + '/view?usp=sharing';
  if (modalBox) modalBox.classList.toggle('vertical', card.classList.contains('vertical'));
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  var closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) closeBtn.focus();
}
function closeVideo() {
  if (!modal) return;
  modal.classList.remove('open');
  modalFrame.src = '';
  document.body.style.overflow = '';
  if (lastFocused && lastFocused.focus) lastFocused.focus();
}
workCards.forEach(function (card) {
  card.addEventListener('click', function () { openVideo(card); });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(card); }
  });
});
var modalClose = document.querySelector('.modal-close');
if (modalClose) modalClose.addEventListener('click', closeVideo);
var modalBackdrop = document.querySelector('.modal-backdrop');
if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideo);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeVideo();
});

// Contact form: Web3Forms (verified working — same access key, same
// FormData POST to api.web3forms.com/submit, same success/error states).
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
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (!data.success) throw new Error(data.message || 'send failed');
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

// Hero timeline: the bar starts empty and its clips appear as the gold
// playhead sweeps left to right; at the end everything resets to an empty
// bar and the loop repeats (~8s per cycle). Pauses when the hero is
// off-screen; under reduced motion (or without JS) all clips stay visible.
(function () {
  var tl = document.querySelector('.edit-timeline');
  if (!tl) return;
  var head = tl.querySelector('.tl-playhead');
  var clips = Array.prototype.slice.call(tl.querySelectorAll('.tl-clip'));
  var hero = document.querySelector('.hero');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !head || !clips.length) return;
  tl.classList.add('anim');
  var CYCLE = 8000, SWEEP_END = 0.88;
  var start = performance.now(), raf = null;
  function frame(now) {
    var t = ((now - start) % CYCLE) / CYCLE; // 0..1 through the cycle
    if (t < SWEEP_END) {
      var p = t / SWEEP_END; // 0..1 across the sweep
      var w = tl.clientWidth;
      var x = 7 + p * (w - 16); // px position of the playhead
      head.style.left = x + 'px';
      head.style.opacity = '1';
      clips.forEach(function (c) {
        c.classList.toggle('on', x >= c.offsetLeft + c.offsetWidth * 0.25);
      });
    } else {
      head.style.opacity = '0';
      clips.forEach(function (c) { c.classList.remove('on'); });
    }
    raf = requestAnimationFrame(frame);
  }
  function startLoop() {
    if (raf === null) { start = performance.now(); raf = requestAnimationFrame(frame); }
  }
  function stopLoop() {
    if (raf !== null) { cancelAnimationFrame(raf); raf = null; }
  }
  if ('IntersectionObserver' in window && hero) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) startLoop(); else stopLoop(); });
    }, { threshold: 0 });
    io.observe(hero);
  } else {
    startLoop();
  }
})();
