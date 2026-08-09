/* =========================================================================
   SCRIPT.JS — Logika interaktif website ulang tahun (versi paged, no scroll)
   Semua teks/isi diambil dari CONFIG (config.js). Jangan hardcode teks di sini.
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================================
     0. HELPERS
     ================================================================ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const rand = (a, b) => a + Math.random() * (b - a);

  function toast(msg, life = 2600) {
    const el = $('#popup-toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), life);
  }

  function fireConfetti(opts = {}) {
    if (typeof confetti === 'function') {
      confetti(Object.assign({ particleCount: 90, spread: 75, origin: { y: 0.6 } }, opts));
    }
  }

  function revealOnScroll(selector, root, activeClass = 'in') {
    const items = $$(selector, root);
    if (!items.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add(activeClass); });
    }, { root, threshold: 0.3 });
    items.forEach(i => obs.observe(i));
  }

  /* ================================================================
     1. LOADING SCREEN
     ================================================================ */
  window.addEventListener('load', () => {
    setTimeout(() => $('#loading-screen').classList.add('hidden'), 900);
  });
  setTimeout(() => $('#loading-screen').classList.add('hidden'), 3500);

  /* ================================================================
     2. PAGER CONTROLLER — one full-screen page at a time, button-driven
     ================================================================ */
  const PAGE_ORDER = [
    'page-welcome', 'page-surprise', 'page-gallery', 'page-reasons',
    'page-timeline', 'page-letter', 'page-wishes', 'page-interactive',
    'page-lovemeter', 'page-fun', 'page-firework', 'page-final'
  ];
  const pageEls = {};
  PAGE_ORDER.forEach(id => { pageEls[id] = document.getElementById(id); });

  let currentIndex = 0;
  const visited = new Set();
  const pageActivators = {};   // id -> function(isFirstVisit)
  const pageDeactivators = {}; // id -> function()

  function updateNavDock() {
    const id = PAGE_ORDER[currentIndex];
    const hideNav = pageEls[id].dataset.hideNav === 'true';
    $('#nav-dock').classList.toggle('hidden', hideNav);
    $('#nav-progress').textContent = `${currentIndex + 1} ${CONFIG.nav.progressLabel} ${PAGE_ORDER.length}`;
    $('#nav-prev').disabled = currentIndex === 0;
    $('#nav-next').disabled = currentIndex === PAGE_ORDER.length - 1;
  }

  function goTo(index) {
    index = Math.max(0, Math.min(PAGE_ORDER.length - 1, index));
    if (index === currentIndex) return;
    const oldId = PAGE_ORDER[currentIndex];
    const newId = PAGE_ORDER[index];
    const oldEl = pageEls[oldId];
    const newEl = pageEls[newId];

    if (typeof gsap !== 'undefined') {
      gsap.fromTo(newEl, { autoAlpha: 0, scale: 1.05 }, { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'power2.out' });
      gsap.to(oldEl, { autoAlpha: 0, scale: 0.96, duration: 0.6, ease: 'power2.in' });
      newEl.classList.add('active');
      oldEl.classList.remove('active');
    } else {
      newEl.classList.add('active');
      oldEl.classList.remove('active');
    }

    currentIndex = index;
    updateNavDock();

    const firstVisit = !visited.has(newId);
    visited.add(newId);
    if (pageActivators[newId]) pageActivators[newId](firstVisit);
    if (pageDeactivators[oldId]) pageDeactivators[oldId]();
  }

  function goToId(id) { goTo(PAGE_ORDER.indexOf(id)); }

  $('#nav-prev').addEventListener('click', () => goTo(currentIndex - 1));
  $('#nav-next').addEventListener('click', () => goTo(currentIndex + 1));

  // Keyboard arrows
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goTo(currentIndex + 1);
    if (e.key === 'ArrowLeft') goTo(currentIndex - 1);
  });

  // Basic swipe support (mobile)
  (function swipe() {
    let startX = null;
    document.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    document.addEventListener('touchend', (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 60) goTo(currentIndex + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  })();

  // Wire every generic "Lanjut" button (.page-next-btn) to advance from its own page
  $$('.page-next-btn').forEach(btn => {
    btn.textContent = CONFIG.nav.next + ' ❤️';
    const pageEl = btn.closest('.page');
    btn.addEventListener('click', () => goTo(PAGE_ORDER.indexOf(pageEl.id) + 1));
  });

  // init first page + nav
  pageEls[PAGE_ORDER[0]].classList.add('active');
  visited.add(PAGE_ORDER[0]);
  updateNavDock();

  /* ================================================================
     3. CURSOR GLOW + MOUSE TRAIL + CAT CHASE
     ================================================================ */
  const cursorGlow = $('#cursor-glow');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursorGlow.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%,-50%)`;
    maybeSpawnTrail(e.clientX, e.clientY);
  });

  const trailEmojis = ['❤️', '✨', '🌸'];
  let lastTrail = 0;
  function maybeSpawnTrail(x, y) {
    const now = performance.now();
    if (now - lastTrail < 90) return;
    lastTrail = now;
    const el = document.createElement('span');
    el.textContent = trailEmojis[Math.floor(Math.random() * trailEmojis.length)];
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:9997;
      font-size:14px;transform:translate(-50%,-50%);transition:opacity .8s ease, transform .8s ease;opacity:.9;`;
    document.body.appendChild(el);
    requestAnimationFrame(() => {
      el.style.opacity = '0';
      el.style.transform = `translate(-50%,-50%) translateY(-18px) scale(0.6)`;
    });
    setTimeout(() => el.remove(), 850);
  }

  let catEl = null, catActive = false;
  function spawnCat() {
    if (catActive) return;
    catActive = true;
    catEl = document.createElement('div');
    catEl.className = 'cat-runner';
    catEl.textContent = '🐱';
    catEl.style.left = rand(40, window.innerWidth - 40) + 'px';
    catEl.style.top = rand(120, window.innerHeight - 120) + 'px';
    document.body.appendChild(catEl);
    let ticks = 0;
    const iv = setInterval(() => {
      ticks++;
      const cx = parseFloat(catEl.style.left), cy = parseFloat(catEl.style.top);
      const nx = cx + (mouseX - cx) * 0.18;
      const ny = cy + (mouseY - cy) * 0.18;
      catEl.style.left = nx + 'px';
      catEl.style.top = ny + 'px';
      if (ticks > 30) {
        clearInterval(iv);
        catEl.textContent = '😴';
        setTimeout(() => { catEl && catEl.remove(); catEl = null; catActive = false; }, 1800);
      }
    }, 120);
  }
  setInterval(() => { if (Math.random() < 0.35) spawnCat(); }, 14000);

  /* ================================================================
     4. FLOATING HEARTS AMBIENCE
     ================================================================ */
  const heartsLayer = $('#floating-hearts');
  function spawnAmbientHeart() {
    const h = document.createElement('span');
    h.className = 'f-heart';
    h.textContent = ['❤️', '💛', '🩷'][Math.floor(Math.random() * 3)];
    h.style.left = rand(2, 96) + 'vw';
    h.style.setProperty('--drift', rand(-60, 60) + 'px');
    const dur = rand(7, 13);
    h.style.animationDuration = dur + 's';
    heartsLayer.appendChild(h);
    setTimeout(() => h.remove(), dur * 1000 + 200);
  }
  setInterval(spawnAmbientHeart, 1400);

  /* ================================================================
     5. MUSIC
     ================================================================ */
  const music = $('#bg-music');
  const muteBtn = $('#mute-btn');
  let musicStarted = false;
  if (CONFIG.musicSrc) music.src = CONFIG.musicSrc;
  function tryStartMusic() {
    if (musicStarted || !CONFIG.musicSrc) return;
    music.volume = 0.5;
    music.play().then(() => { musicStarted = true; }).catch(() => {});
  }
  window.addEventListener('click', tryStartMusic, { once: true });
  muteBtn.addEventListener('click', () => {
    music.muted = !music.muted;
    muteBtn.textContent = music.muted ? '🔇' : '🔊';
  });

  /* ================================================================
     6. PAGE 1 — WELCOME: stars canvas + typed text
     ================================================================ */
  $('#welcome-date').textContent = CONFIG.dateLabel;

  (function starsCanvas() {
    const canvas = $('#stars-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];
    function resize() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      stars = Array.from({ length: 120 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3, tw: Math.random() * Math.PI * 2,
        speed: rand(0.002, 0.006), boosted: 0
      }));
    }
    window.addEventListener('resize', resize);
    resize();

    let meteor = null;
    function maybeMeteor() {
      if (!meteor && Math.random() < 0.01) {
        meteor = { x: rand(0, canvas.width * 0.6), y: rand(0, canvas.height * 0.2), vx: rand(4, 7), vy: rand(2, 3.5), life: 1 };
      }
    }
    canvas.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left, my = e.clientY - rect.top;
      stars.forEach(s => { if (Math.hypot(s.x - mx, s.y - my) < 40) s.boosted = 1; });
    });

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(s => {
        s.tw += s.speed;
        const alpha = 0.4 + Math.abs(Math.sin(s.tw)) * 0.6 + s.boosted * 0.4;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r + s.boosted * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.min(alpha, 1)})`;
        ctx.fill();
        if (s.boosted > 0) s.boosted -= 0.02;
      });
      maybeMeteor();
      if (meteor) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 2;
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(meteor.x - meteor.vx * 6, meteor.y - meteor.vy * 6);
        ctx.stroke();
        meteor.x += meteor.vx; meteor.y += meteor.vy; meteor.life -= 0.02;
        if (meteor.life <= 0 || meteor.x > canvas.width || meteor.y > canvas.height) meteor = null;
      }
      requestAnimationFrame(loop);
    }
    loop();
  })();

  $('#welcome-greeting').textContent = CONFIG.welcome.greeting;
  $('#start-journey-btn').textContent = CONFIG.welcome.buttonText;

  (function typeSequence() {
    const wrap = $('#typed-lines');
    const lines = CONFIG.welcome.typedLines;
    let li = 0;
    function typeLine(text, cb) {
      const p = document.createElement('div');
      p.className = 'typed-line';
      const cursorSpan = document.createElement('span');
      cursorSpan.className = 'typed-cursor';
      cursorSpan.textContent = '|';
      wrap.appendChild(p);
      let ci = 0;
      const iv = setInterval(() => {
        p.textContent = text.slice(0, ci + 1);
        p.appendChild(cursorSpan);
        ci++;
        if (ci >= text.length) { clearInterval(iv); setTimeout(cb, 700); }
      }, 42);
    }
    function next() {
      if (li >= lines.length) return;
      typeLine(lines[li], () => { li++; next(); });
    }
    setTimeout(next, 900);
  })();

  $('#start-journey-btn').addEventListener('click', () => goToId('page-surprise'));

  $('#secret-star').addEventListener('click', () => {
    toast(CONFIG.secretMessage, 4200);
    fireConfetti({ particleCount: 50, spread: 60 });
  });

  /* ================================================================
     7. PAGE 2 — SURPRISE
     ================================================================ */
  $('#surprise-name').textContent = CONFIG.partnerName;
  $('#surprise-line1').textContent = CONFIG.surprise.subLine1;
  $('#surprise-line2').textContent = CONFIG.surprise.subLine2;
  $('#to-gallery-btn').textContent = CONFIG.surprise.buttonText;
  $('#to-gallery-btn').addEventListener('click', () => goToId('page-gallery'));

  pageActivators['page-surprise'] = function (firstVisit) {
    if (!firstVisit) return;
    const page = $('#page-surprise');
    setTimeout(() => {
      page.classList.add('revealed');
      fireConfetti({ particleCount: 160, spread: 100, origin: { y: 0.5 } });
      spawnBalloons();
      const content = $('#surprise-content');
      content.style.transition = 'opacity 1s ease';
      content.style.opacity = '1';
      setTimeout(() => { $('#surprise-line1').style.opacity = '1'; }, 900);
      setTimeout(() => { $('#surprise-line2').style.opacity = '1'; }, 1700);
      setTimeout(() => { $('#to-gallery-btn').style.opacity = '1'; }, 2400);
    }, 400);
  };

  function spawnBalloons() {
    const layer = $('#balloon-layer');
    const colors = ['#F3B6CE', '#E28FB0', '#E6C784', '#F9D8E4'];
    for (let i = 0; i < 12; i++) {
      const b = document.createElement('div');
      b.className = 'balloon';
      b.style.left = rand(4, 92) + '%';
      b.style.background = colors[i % colors.length];
      b.style.animation = `floatUp ${rand(5, 8)}s ease-in forwards`;
      b.style.animationDelay = rand(0, 1.2) + 's';
      layer.appendChild(b);
      setTimeout(() => b.remove(), 9000);
    }
  }

  /* ================================================================
     8. PAGE 3 — GALERI + VIDEO
     ================================================================ */
  const G = CONFIG.gallery || {};
  $('#gallery-eyebrow').textContent = G.eyebrow || 'galeri foto dia';
  $('#gallery-title').textContent = G.title || 'Semua Foto Favoritku, Isinya Kamu';
  $('#tab-photo').textContent = `${G.tabPhoto || 'Foto'} (${CONFIG.photos.length})`;
  $('#tab-video').textContent = `${G.tabVideo || 'Video'} (${(CONFIG.videos || []).length})`;
  $('#gallery-hint').textContent = G.photoHint || '';

  const galleryGrid = $('#gallery-grid');
  const videoGrid = $('#video-grid');

  function tiltOnHover(item) {
    item.addEventListener('mousemove', (e) => {
      const r = item.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      item.style.transform = `rotate(${px * 5}deg) translateY(-4px)`;
    });
    item.addEventListener('mouseleave', () => { item.style.transform = ''; });
  }

  // --- grid foto ---
  CONFIG.photos.forEach((p, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.transitionDelay = (i * 0.06) + 's';
    item.innerHTML = `<img src="${p.src}" alt="${p.caption}" loading="lazy"><div class="gallery-cap">${p.caption}</div>`;
    item.addEventListener('click', () => openLightbox(p.src, p.caption));
    tiltOnHover(item);
    galleryGrid.appendChild(item);
  });

  // --- grid video ---
  (CONFIG.videos || []).forEach((v, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item video-item';
    item.style.transitionDelay = (i * 0.05) + 's';
    item.innerHTML = `<img src="${v.poster}" alt="${v.caption}" loading="lazy"><div class="gallery-cap">${v.caption}</div>`;
    item.addEventListener('click', () => openVideo(v.src, v.caption));
    tiltOnHover(item);
    videoGrid.appendChild(item);
  });

  // --- tab foto / video ---
  function showTab(which) {
    const isPhoto = which === 'photo';
    $('#tab-photo').classList.toggle('active', isPhoto);
    $('#tab-video').classList.toggle('active', !isPhoto);
    $('#tab-photo').setAttribute('aria-selected', String(isPhoto));
    $('#tab-video').setAttribute('aria-selected', String(!isPhoto));
    galleryGrid.hidden = !isPhoto;
    videoGrid.hidden = isPhoto;
    $('#gallery-hint').textContent = isPhoto ? (G.photoHint || '') : (G.videoHint || '');
    const target = isPhoto ? galleryGrid : videoGrid;
    $$('.gallery-item', target).forEach(el => el.classList.add('in'));
  }
  $('#tab-photo').addEventListener('click', () => showTab('photo'));
  $('#tab-video').addEventListener('click', () => showTab('video'));

  pageActivators['page-gallery'] = function (firstVisit) {
    $$('.gallery-item', galleryGrid).forEach(el => el.classList.add('in'));
    if (firstVisit) fireConfetti({ particleCount: 70, spread: 90, scalar: 0.8 });
  };

  function openLightbox(src, cap) {
    $('#lb-img').src = src;
    $('#lb-cap').textContent = cap;
    $('#photo-lightbox').classList.add('open');
  }
  $('#lb-close').addEventListener('click', () => $('#photo-lightbox').classList.remove('open'));
  $('#photo-lightbox').addEventListener('click', (e) => { if (e.target.id === 'photo-lightbox') $('#photo-lightbox').classList.remove('open'); });

  const vlb = $('#video-lightbox');
  const vlbVideo = $('#vlb-video');
  function openVideo(src, cap) {
    vlbVideo.src = src;
    $('#vlb-cap').textContent = cap;
    vlb.classList.add('open');
    vlbVideo.play().catch(() => {});
  }
  function closeVideo() {
    vlbVideo.pause();
    vlb.classList.remove('open');
    setTimeout(() => { vlbVideo.removeAttribute('src'); vlbVideo.load(); }, 350);
  }
  $('#vlb-close').addEventListener('click', closeVideo);
  vlb.addEventListener('click', (e) => { if (e.target.id === 'video-lightbox') closeVideo(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    $('#photo-lightbox').classList.remove('open');
    if (vlb.classList.contains('open')) closeVideo();
  });

  /* ================================================================
     9. PAGE 4 — REASONS CAROUSEL
     ================================================================ */
  const reasonTrack = $('#reason-track');
  CONFIG.reasons.forEach(r => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `
      <div class="reason-inner">
        <div class="reason-face reason-front">❤️</div>
        <div class="reason-face reason-back">${r}</div>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    reasonTrack.appendChild(card);
  });
  $('#reason-prev').addEventListener('click', () => reasonTrack.scrollBy({ left: -220, behavior: 'smooth' }));
  $('#reason-next').addEventListener('click', () => reasonTrack.scrollBy({ left: 220, behavior: 'smooth' }));

  /* ================================================================
     10. PAGE 5 — TIMELINE
     ================================================================ */
  const timelineEl = $('#timeline');
  CONFIG.timeline.forEach(t => {
    const item = document.createElement('div');
    item.className = 'tl-item';
    item.innerHTML = `<div class="tl-dot"></div>${t.date ? `<div class="tl-date">${t.date}</div>` : ''}<div class="tl-text">${t.text}</div>`;
    timelineEl.appendChild(item);
  });

  pageActivators['page-timeline'] = function (firstVisit) {
    if (!firstVisit) return;
    revealOnScroll('.tl-item', $('#page-timeline'), 'active');
  };

  /* ================================================================
     11. PAGE 6 — SURAT DIGITAL (typewriter, triggers on page enter)
     ================================================================ */
  pageActivators['page-letter'] = function (firstVisit) {
    if (!firstVisit) return;
    const el = $('#letter-text');
    const lines = CONFIG.letter;
    let li = 0, full = '';
    function typeNext() {
      if (li >= lines.length) return;
      const line = lines[li];
      let ci = 0;
      const iv = setInterval(() => {
        el.textContent = full + line.slice(0, ci + 1);
        ci++;
        if (ci >= line.length) {
          clearInterval(iv);
          full += line + '\n\n';
          li++;
          setTimeout(typeNext, 500);
        }
      }, 35);
    }
    typeNext();
  };

  /* ================================================================
     12. PAGE 7 — WISHES + CLOUDS
     ================================================================ */
  const wishesList = $('#wishes-list');
  CONFIG.wishes.forEach((w, i) => {
    const line = document.createElement('div');
    line.className = 'wish-line';
    line.style.transitionDelay = (i * 0.15) + 's';
    line.textContent = w;
    wishesList.appendChild(line);
  });

  pageActivators['page-wishes'] = function (firstVisit) {
    if (!firstVisit) return;
    $$('.wish-line', wishesList).forEach(el => el.classList.add('in'));
  };

  (function clouds() {
    const canvas = $('#clouds-canvas');
    const ctx = canvas.getContext('2d');
    let cloudsArr = [];
    function resize() {
      canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      cloudsArr = Array.from({ length: 6 }, () => ({
        x: Math.random() * canvas.width, y: rand(20, canvas.height * 0.5), s: rand(0.6, 1.4), speed: rand(0.15, 0.4)
      }));
    }
    window.addEventListener('resize', resize);
    resize();
    function drawCloud(c) {
      ctx.save();
      ctx.translate(c.x, c.y); ctx.scale(c.s, c.s);
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.arc(24, -6, 18, 0, Math.PI * 2);
      ctx.arc(-24, -4, 16, 0, Math.PI * 2);
      ctx.arc(10, 8, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cloudsArr.forEach(c => { c.x += c.speed; if (c.x > canvas.width + 60) c.x = -60; drawCloud(c); });
      requestAnimationFrame(loop);
    }
    loop();
  })();

  /* ================================================================
     13. PAGE 8 — INTERACTIVE + QUIZ + HEART TAP
     ================================================================ */
  $('#interactive-question').textContent = CONFIG.interactiveQuestion.question;
  const optWrap = $('#interactive-options');
  CONFIG.interactiveQuestion.options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'btn option-btn';
    b.textContent = opt;
    b.addEventListener('click', () => {
      $('#interactive-reply').textContent = 'Loh kok bisa jawabnya benar semua 😂';
      fireConfetti({ particleCount: 40, spread: 55 });
    });
    optWrap.appendChild(b);
  });

  $('#quiz-question').textContent = CONFIG.quiz.question;
  $('#quiz-input').placeholder = CONFIG.quiz.placeholderHint;
  $('#quiz-submit').addEventListener('click', () => {
    const val = $('#quiz-input').value.trim();
    if (val.length === 0) return;
    if (val.toLowerCase().includes(String(CONFIG.quiz.correctAnswerContains).toLowerCase())) {
      $('#quiz-reply').textContent = 'Yeyyyy masih inget ❤️';
      fireConfetti({ particleCount: 60, spread: 60 });
    } else {
      $('#quiz-reply').textContent = 'Hmmmm coba ingat lagi 🤭';
    }
  });

  (function heartTap() {
    const heart = $('#heart-tap');
    const countEl = $('#heart-tap-count');
    let count = 0;
    heart.addEventListener('click', () => {
      count++;
      countEl.textContent = count;
      const scale = 1 + Math.min(count / 200, 1.4);
      heart.style.transform = `scale(${scale})`;
      if (count >= 1000) {
        explodeHearts(heart);
        count = 0;
        countEl.textContent = 0;
        heart.style.transform = 'scale(1)';
      }
    });
  })();

  function explodeHearts(originEl) {
    const rect = originEl.getBoundingClientRect();
    for (let i = 0; i < 40; i++) {
      const h = document.createElement('span');
      h.textContent = '❤️';
      h.style.cssText = `position:fixed;left:${rect.left + rect.width / 2}px;top:${rect.top + rect.height / 2}px;
        font-size:${rand(10, 22)}px;z-index:9997;pointer-events:none;transition:transform 1s ease, opacity 1s ease;`;
      document.body.appendChild(h);
      const ang = rand(0, Math.PI * 2), dist = rand(80, 260);
      requestAnimationFrame(() => {
        h.style.transform = `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) scale(0.3)`;
        h.style.opacity = '0';
      });
      setTimeout(() => h.remove(), 1100);
    }
    fireConfetti({ particleCount: 120, spread: 100 });
  }

  /* ================================================================
     14. PAGE 9 — LOVE METER (trigger on page enter)
     ================================================================ */
  pageActivators['page-lovemeter'] = function (firstVisit) {
    if (!firstVisit) return;
    const fill = $('#meter-fill');
    let pct = 0;
    const iv = setInterval(() => {
      pct += rand(2, 6);
      if (pct >= 100) pct = 100;
      fill.style.width = pct + '%';
      if (pct >= 100) {
        clearInterval(iv);
        $('#meter-status').textContent = '';
        $('#meter-result').style.display = 'block';
        $('#meter-result').textContent = '100000000000000%';
        setTimeout(() => {
          $('#meter-error').style.display = 'block';
          $('#meter-error').textContent = 'Error. Nilai cinta melebihi kapasitas sistem.';
          fireConfetti({ particleCount: 80, spread: 80 });
        }, 700);
      }
    }, 140);
  };

  /* ================================================================
     15. PAGE 10 (FUN) — click counter, catch game, balloons, gift, mood, love-detector, escape btn
     ================================================================ */
  (function sayangCounter() {
    const btn = $('#sayang-btn');
    const disp = $('#sayang-counter-display');
    let n = 0;
    btn.addEventListener('click', () => {
      n++;
      disp.textContent = `❤️ Aku sayang kamu x${n}`;
      const speed = Math.max(0.15, 1 - n / 300);
      disp.style.transition = `transform ${speed}s ease`;
      disp.style.transform = 'scale(1.15)';
      setTimeout(() => { disp.style.transform = 'scale(1)'; }, 150);
    });
  })();

  (function catchGame() {
    const field = $('#catch-game');
    const startBtn = $('#catch-start-btn');
    const scoreEl = $('#catch-score');
    let playing = false, score = 0, spawnIv;

    startBtn.addEventListener('click', () => {
      if (playing) return;
      playing = true; score = 0; scoreEl.textContent = '';
      field.innerHTML = '';
      const endTime = Date.now() + 15000;
      spawnIv = setInterval(() => {
        if (Date.now() > endTime) {
          clearInterval(spawnIv);
          playing = false;
          scoreEl.textContent = score > 100
            ? `Skor: ${score} — Selamat ❤️ Kamu berhasil menangkap semua cintaku.`
            : `Skor: ${score} — Yuk coba lagi, banyak cinta yang belum tertangkap!`;
          return;
        }
        const h = document.createElement('span');
        h.className = 'falling-heart';
        h.textContent = '❤️';
        h.style.left = rand(4, 92) + '%';
        h.style.top = '-30px';
        field.appendChild(h);
        let y = -30;
        const fallSpeed = rand(1.6, 3.2);
        const fallIv = setInterval(() => {
          y += fallSpeed;
          h.style.top = y + 'px';
          if (y > field.offsetHeight) { clearInterval(fallIv); h.remove(); }
        }, 20);
        h.addEventListener('click', () => { score++; clearInterval(fallIv); h.remove(); });
      }, 500);
    });
  })();

  (function balloonField() {
    const field = $('#balloon-field');
    const colors = ['#F3B6CE', '#E28FB0', '#E6C784', '#F9D8E4', '#D8A7C7'];
    const messages = ['Aku sayang kamu.', 'Cantiknya kebangetan.', 'Hari ini wajib bahagia.'];
    function spawnBalloon() {
      const funPage = $('#page-fun');
      if (!funPage.classList.contains('active')) return;
      const b = document.createElement('div');
      b.className = 'pop-balloon';
      b.style.left = rand(2, 88) + '%';
      b.style.background = colors[Math.floor(Math.random() * colors.length)];
      field.appendChild(b);
      let y = 0;
      const speed = rand(0.6, 1.3);
      const iv = setInterval(() => {
        y += speed;
        b.style.transform = `translateY(${-y}px)`;
        if (y > field.offsetHeight + 80) { clearInterval(iv); b.remove(); }
      }, 20);
      b.addEventListener('click', () => {
        clearInterval(iv);
        const rect = b.getBoundingClientRect();
        fireConfetti({ particleCount: 30, spread: 50, origin: { x: rect.left / window.innerWidth, y: rect.top / window.innerHeight } });
        if (Math.random() < 0.6) toast(messages[Math.floor(Math.random() * messages.length)], 1800);
        b.remove();
      });
    }
    setInterval(spawnBalloon, 900);
  })();

  $('#gift-box').addEventListener('click', function shakeOpen() {
    const box = this;
    if (box.dataset.opened) return;
    box.classList.add('shaking');
    $('#gift-message').textContent = 'Bentar... Masih dibungkus.';
    setTimeout(() => {
      box.classList.remove('shaking');
      box.textContent = '🎁✨';
      box.dataset.opened = '1';
      $('#gift-message').textContent = 'Isinya: sekeranjang penuh sayang untukmu. ❤️';
      fireConfetti({ particleCount: 100, spread: 90 });
    }, 900);
  });

  $('#mood-yes').addEventListener('click', () => toast('Yes! Pertahankan senyum itu 😊'));
  $('#mood-no').addEventListener('click', () => {
    fireConfetti({ particleCount: 120, spread: 110 });
    document.body.style.transition = 'filter .6s ease';
    document.body.style.filter = 'saturate(1.3) brightness(1.05)';
    setTimeout(() => { document.body.style.filter = ''; }, 2200);
    toast('Nah sekarang senyum dong 😊', 3000);
  });

  (function loveDetector() {
    const zone = $('#love-detector');
    const progress = $('#ld-progress');
    let hoverStart = null, raf = null, done = false;
    function tick() {
      if (!hoverStart || done) return;
      const elapsed = (performance.now() - hoverStart) / 1000;
      if (elapsed >= 5) {
        done = true;
        progress.textContent = 'Scanning selesai.';
        const results = ['100% Cute', '999999% Beautiful', 'Infinity% Loved'];
        let i = 0;
        const iv = setInterval(() => {
          zone.textContent = '💗';
          progress.textContent = results[i];
          i++;
          if (i >= results.length) clearInterval(iv);
        }, 700);
        return;
      }
      progress.textContent = `Scanning... ${elapsed.toFixed(1)}s`;
      raf = requestAnimationFrame(tick);
    }
    zone.addEventListener('mouseenter', () => {
      if (done) return;
      hoverStart = performance.now();
      progress.textContent = 'Scanning...';
      raf = requestAnimationFrame(tick);
    });
    zone.addEventListener('mouseleave', () => {
      if (done) return;
      hoverStart = null;
      cancelAnimationFrame(raf);
      progress.textContent = '';
    });
  })();

  (function escapeBtn() {
    const btn = $('#escape-btn');
    let caught = false;
    document.addEventListener('mousemove', (e) => {
      if (caught) return;
      if (!$('#page-fun').classList.contains('active')) return;
      const r = btn.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const d = Math.hypot(e.clientX - cx, e.clientY - cy);
      if (d < 90) {
        const parent = btn.parentElement.getBoundingClientRect();
        const maxX = Math.max(0, parent.width - r.width);
        btn.style.position = 'relative';
        btn.style.left = rand(-maxX / 2, maxX / 2) + 'px';
        btn.style.top = rand(-20, 120) + 'px';
      }
    });
    btn.addEventListener('click', () => {
      caught = true;
      toast('Boong banget 😤');
      fireConfetti({ particleCount: 40, spread: 60 });
      btn.textContent = '❤️';
    });
  })();

  /* ================================================================
     16. USIL NOTE ("Klik jangan ya.")
     ================================================================ */
  (function usilNote() {
    const note = $('#usil-note');
    let stage = 0;
    note.addEventListener('click', () => {
      stage++;
      if (stage === 1) note.textContent = 'Kan dibilang jangan 😭';
      else if (stage === 2) { note.textContent = 'Gapapa deng becanda ❤️'; fireConfetti({ particleCount: 30, spread: 50 }); }
      else note.style.display = 'none';
    });
  })();

  /* ================================================================
     17. SURPRISE NOTIFICATIONS (random toasts)
     ================================================================ */
  const randomNotifs = ['📩 Hai cantik.', '📩 Masih semangat bacanya?', '📩 Aku lagi senyum nih.', '📩 Halaman berikutnya lebih seru.'];
  setInterval(() => {
    if (Math.random() < 0.5) toast(randomNotifs[Math.floor(Math.random() * randomNotifs.length)], 2400);
  }, 20000);

  /* ================================================================
     18. PAGE 11 — FIREWORKS (start on enter, stop on leave)
     ================================================================ */
  $('#firework-line1').textContent = CONFIG.firework.line1;
  $('#firework-name').textContent = CONFIG.partnerName;
  $('#firework-line2').textContent = CONFIG.firework.line2;

  (function fireworksCanvas() {
    const canvas = $('#firework-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let burstIv = null, drawRaf = null;
    function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; }
    window.addEventListener('resize', resize);

    function burst(x, y) {
      const color = `hsl(${Math.floor(rand(300, 360))},80%,75%)`;
      for (let i = 0; i < 40; i++) {
        const ang = (Math.PI * 2 * i) / 40;
        const speed = rand(1.5, 4.5);
        particles.push({ x, y, vx: Math.cos(ang) * speed, vy: Math.sin(ang) * speed, life: 1, color });
      }
    }
    function loop() {
      ctx.fillStyle = 'rgba(12,7,21,0.18)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life -= 0.015;
        ctx.beginPath();
        ctx.fillStyle = p.color.replace(')', `,${Math.max(p.life, 0)})`).replace('hsl', 'hsla');
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();
      });
      particles = particles.filter(p => p.life > 0);
      drawRaf = requestAnimationFrame(loop);
    }

    pageActivators['page-firework'] = function () {
      resize();
      if (!drawRaf) loop();
      if (!burstIv) burstIv = setInterval(() => burst(rand(canvas.width * 0.2, canvas.width * 0.8), rand(canvas.height * 0.2, canvas.height * 0.6)), 900);
    };
    pageDeactivators['page-firework'] = function () {
      clearInterval(burstIv); burstIv = null;
    };
  })();

  /* ================================================================
     19. PAGE 12 — FINAL (confirm sequence + closing)
     ================================================================ */
  (function finalSequence() {
    const F = CONFIG.final;
    const C = F.cake || {};
    const pageFinal = $('#page-final');
    const openBtn = $('#final-open-btn');
    const confirmTexts = [F.buttonText, 'Yakin nih?', 'Serius?', 'Oke deh ❤️'];
    let stage = 0;

    openBtn.textContent = confirmTexts[0];
    openBtn.classList.add('confirm-final-btn');
    openBtn.addEventListener('click', () => {
      stage++;
      if (stage < confirmTexts.length - 1) {
        openBtn.textContent = confirmTexts[stage];
        openBtn.style.position = 'relative';
        openBtn.style.left = rand(-40, 40) + 'px';
        openBtn.style.top = rand(-10, 20) + 'px';
        return;
      }
      openBtn.textContent = confirmTexts[confirmTexts.length - 1];
      setTimeout(runFinalLines, 500);
    });

    /* ---------- TAHAP 2: kalimat penutup ---------- */
    function runFinalLines() {
      $('#final-intro').style.display = 'none';
      const wrap = $('#final-lines');
      wrap.innerHTML = '';
      wrap.style.display = 'block';
      let i = 0;
      (function showNext() {
        if (i >= F.lines.length) {
          const b = $('#love-you-btn');
          b.style.display = 'inline-block';
          b.textContent = F.loveButtonText;
          return;
        }
        const p = document.createElement('div');
        p.className = 'final-line';
        p.textContent = F.lines[i];
        wrap.appendChild(p);
        requestAnimationFrame(() => { p.style.transition = 'opacity 1s ease'; p.style.opacity = '1'; });
        i++;
        setTimeout(showNext, 1300);
      })();
    }

    $('#love-you-btn').addEventListener('click', () => {
      fireConfetti({ particleCount: 180, spread: 120 });
      spawnHeartRain();
      const lines = $('#final-lines'), btn = $('#love-you-btn');
      if (typeof gsap !== 'undefined') {
        gsap.to([lines, btn], { autoAlpha: 0, y: -20, duration: .7, ease: 'power2.in' });
      }
      setTimeout(enterCake, 800);
    });

    /* ---------- TAHAP 3: adegan kue ---------- */
    function enterCake() {
      $('#final-lines').style.display = 'none';
      $('#love-you-btn').style.display = 'none';
      pageFinal.classList.add('candlelight');

      $('#cake-eyebrow').textContent = C.eyebrow || 'satu hal lagi';
      $('#cake-title').textContent = C.title || '';
      $('#cake-hint').textContent = C.hint || '';
      $('#blow-btn').textContent = C.blowButton || 'Tiup lilinnya';
      $('#mic-btn').textContent = C.micButton || 'Tiup pakai mikrofon';

      buildCandles(C.candles || 5);
      const stageEl = $('#cake-stage');
      stageEl.hidden = false;
      $('#cake').classList.add('pop');
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(stageEl, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .9, ease: 'power2.out' });
      }
      setTimeout(() => toast(C.wishPrompt || 'Make a wish dulu...', 4200), 900);
    }

    function buildCandles(n) {
      const row = $('#candle-row');
      row.innerHTML = '';
      for (let i = 0; i < n; i++) {
        const c = document.createElement('div');
        c.className = 'candle';
        c.tabIndex = 0;
        c.setAttribute('role', 'button');
        c.setAttribute('aria-label', 'tiup lilin ' + (i + 1));
        c.innerHTML = '<span class="flame"></span>';
        c.addEventListener('click', () => snuff(c));
        c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); snuff(c); } });
        row.appendChild(c);
      }
    }

    function snuff(c) {
      if (c.classList.contains('out')) return;
      c.classList.add('out');
      const smoke = document.createElement('span');
      smoke.className = 'smoke';
      c.appendChild(smoke);
      setTimeout(() => smoke.remove(), 2000);
      if (navigator.vibrate) navigator.vibrate(30);
      if (allOut()) setTimeout(celebrate, 600);
    }

    function allOut() {
      const list = $$('.candle', $('#candle-row'));
      return list.length > 0 && list.every(c => c.classList.contains('out'));
    }

    function blowAll() {
      $$('.candle', $('#candle-row')).forEach((c, i) => setTimeout(() => snuff(c), i * 170));
    }

    $('#blow-btn').addEventListener('click', blowAll);

    /* ---------- tiup pakai mikrofon (opsional) ---------- */
    $('#mic-btn').addEventListener('click', async () => {
      const btn = $('#mic-btn');
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast(C.micFailed, 4200); return;
      }
      let stream, actx, raf;
      function cleanup() {
        if (raf) cancelAnimationFrame(raf);
        if (stream) stream.getTracks().forEach(t => t.stop());
        if (actx) actx.close().catch(() => {});
        btn.classList.remove('listening');
        btn.textContent = C.micButton;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AC = window.AudioContext || window.webkitAudioContext;
        actx = new AC();
        const analyser = actx.createAnalyser();
        analyser.fftSize = 512;
        actx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        btn.classList.add('listening');
        btn.textContent = C.micListening;

        const check = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < 24; i++) sum += data[i];
          if (sum / 24 > 115) { cleanup(); blowAll(); return; }
          raf = requestAnimationFrame(check);
        };
        check();
        setTimeout(() => { if (!allOut()) cleanup(); }, 15000);
      } catch (err) {
        cleanup();
        toast(C.micFailed, 4200);
      }
    });

    /* ---------- TAHAP 4: perayaan ---------- */
    function celebrate() {
      pageFinal.classList.remove('candlelight');
      pageFinal.classList.add('lights-on');
      $('#cake-scene').classList.add('blown');
      $('#cake-hint').style.display = 'none';
      $('.cake-actions').style.display = 'none';

      fireConfetti({ particleCount: 260, spread: 150, startVelocity: 46 });
      setTimeout(() => fireConfetti({ particleCount: 150, spread: 110, origin: { x: .18, y: .62 } }), 320);
      setTimeout(() => fireConfetti({ particleCount: 150, spread: 110, origin: { x: .82, y: .62 } }), 620);
      spawnHeartRain();
      if (navigator.vibrate) navigator.vibrate([70, 40, 70, 40, 160]);
      playBirthdaySong();
      setTimeout(showAfter, 1100);
    }

    function showAfter() {
      const after = $('#cake-after');
      after.hidden = false;
      $('#after-eyebrow').textContent = CONFIG.dateLabel;
      $('#after-title').textContent = C.successTitle || 'Selamat Ulang Tahun';
      $('#after-name').textContent = CONFIG.partnerName;
      $('#after-sub').textContent = C.successSub || '';
      if (C.photo) {
        $('#final-photo').src = C.photo;
        $('#final-photo-cap').textContent = C.photoCaption || '';
      } else {
        $('#final-polaroid').style.display = 'none';
      }
      $('#replay-btn').textContent = F.replayButton || 'Ulang dari awal';
      $('#back-gallery-btn').textContent = F.galleryButton || 'Lihat foto kamu lagi';
      $('#ask-hug-btn').textContent = F.hugButton || 'Minta peluk';

      if (typeof gsap !== 'undefined') {
        gsap.fromTo(after, { autoAlpha: 0, y: 34 }, { autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out' });
        gsap.fromTo('#final-polaroid', { autoAlpha: 0, y: 50, rotate: -12, scale: .86 },
          { autoAlpha: 1, y: 0, rotate: -2.5, scale: 1, duration: 1.1, delay: .35, ease: 'back.out(1.4)' });
      }
      after.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const closing = $('#final-closing');
      closing.innerHTML = '';
      let i = 0;
      (function showClose() {
        if (i >= F.closingLines.length) return;
        const p = document.createElement('div');
        p.className = 'final-line';
        p.textContent = F.closingLines[i];
        closing.appendChild(p);
        requestAnimationFrame(() => { p.style.transition = 'opacity 1s ease'; p.style.opacity = '1'; });
        i++;
        setTimeout(showClose, 1200);
      })();
    }

    /* ---------- tombol setelah perayaan ---------- */
    $('#replay-btn').addEventListener('click', () => { resetFinal(); goToId('page-welcome'); });
    $('#back-gallery-btn').addEventListener('click', () => goToId('page-gallery'));
    $('#ask-hug-btn').addEventListener('click', () => { $('#hug-modal').style.display = 'flex'; });

    function resetFinal() {
      stage = 0;
      pageFinal.classList.remove('candlelight', 'lights-on');
      $('#final-intro').style.display = 'block';
      openBtn.textContent = confirmTexts[0];
      openBtn.style.left = '0px';
      openBtn.style.top = '0px';
      const lines = $('#final-lines');
      lines.innerHTML = ''; lines.style.display = 'none';
      lines.style.opacity = ''; lines.style.transform = ''; lines.style.visibility = '';
      const love = $('#love-you-btn');
      love.style.display = 'none';
      love.style.opacity = ''; love.style.transform = ''; love.style.visibility = '';
      $('#cake-stage').hidden = true;
      $('#cake-after').hidden = true;
      $('#cake-scene').classList.remove('blown');
      $('#cake').classList.remove('pop');
      $('#cake-hint').style.display = '';
      $('.cake-actions').style.display = '';
      $('#final-closing').innerHTML = '';
      $('#candle-row').innerHTML = '';
    }

    /* ---------- lagu "Happy Birthday" (disintesis, tanpa file mp3) ---------- */
    function playBirthdaySong() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (music && !music.paused) { music.volume = 0.12; }
      let ctx;
      try { ctx = new AC(); } catch (e) { return; }
      const master = ctx.createGain();
      master.gain.value = 0.85;
      master.connect(ctx.destination);

      const N = { G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 };
      const beat = 0.46;
      const melody = [
        ['G4', .5], ['G4', .5], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
        ['G4', .5], ['G4', .5], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
        ['G4', .5], ['G4', .5], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 1], ['A4', 1],
        ['F5', .5], ['F5', .5], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2.5]
      ];

      function tone(freq, start, dur, vol) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.exponentialRampToValueAtTime(vol, start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, start + Math.max(dur * 0.92, 0.3));
        o.connect(g); g.connect(master);
        o.start(start); o.stop(start + dur + 0.35);
      }

      let t = ctx.currentTime + 0.2;
      melody.forEach(([note, len]) => {
        const dur = len * beat;
        tone(N[note], t, dur, 0.26);
        tone(N[note] * 2, t, dur, 0.09);
        t += dur;
      });

      const total = (t - ctx.currentTime + 1.6) * 1000;
      setTimeout(() => {
        ctx.close().catch(() => {});
        if (music && !music.paused) music.volume = 0.5;
      }, total);
    }
  })();

  function spawnHeartRain() {
    for (let i = 0; i < 60; i++) {
      setTimeout(() => {
        const h = document.createElement('span');
        h.textContent = '❤️';
        h.style.cssText = `position:fixed;top:-30px;left:${rand(0, 100)}vw;font-size:${rand(14, 30)}px;z-index:9500;pointer-events:none;`;
        document.body.appendChild(h);
        const dur = rand(3, 6);
        h.style.transition = `transform ${dur}s linear, opacity ${dur}s linear`;
        requestAnimationFrame(() => {
          h.style.transform = `translateY(${window.innerHeight + 60}px) rotate(${rand(-90, 90)}deg)`;
          h.style.opacity = '0.2';
        });
        setTimeout(() => h.remove(), dur * 1000 + 100);
      }, i * 60);
    }
  }

  /* ================================================================
     20. ENDING HUG
     ================================================================ */
  $('#hug-yes-btn').addEventListener('click', () => {
    $('#hug-modal').style.display = 'none';
    const overlay = $('#hug-overlay');
    fireConfetti({ particleCount: 220, spread: 140 });
    spawnHeartRain();
    const msg = document.createElement('div');
    msg.textContent = 'Peluk virtual terkirim ❤️';
    msg.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
      font-family:var(--font-display);font-size:clamp(1.6rem,5vw,2.6rem);color:var(--pink-deep);
      text-align:center;z-index:9999;background:var(--white-glass-strong);padding:24px 34px;border-radius:24px;
      backdrop-filter:blur(14px);box-shadow:var(--shadow-soft);`;
    overlay.appendChild(msg);
    if (navigator.vibrate) navigator.vibrate([80, 40, 80, 40, 160]);
    setTimeout(() => msg.remove(), 5000);
  });


  /* ================================================================
     21. SUASANA MERIAH — bunting, balon, confetti antar halaman
     ================================================================ */
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  (function buildBunting() {
    const path = document.getElementById('bunting-string');
    const group = document.getElementById('bunting-flags');
    if (!path || !group || !path.getTotalLength) return;
    const colors = ['#F3B6CE', '#E6C784', '#FFF6EC', '#E28FB0', '#C9A24B'];
    const total = path.getTotalLength();
    const count = 24;
    for (let i = 0; i < count; i++) {
      const pt = path.getPointAtLength((i + 0.5) * total / count);
      const w = 22, h = 30;
      const flag = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      flag.setAttribute('points', `${pt.x - w / 2},${pt.y} ${pt.x + w / 2},${pt.y} ${pt.x},${pt.y + h}`);
      flag.setAttribute('fill', colors[i % colors.length]);
      flag.setAttribute('opacity', '0.88');
      flag.setAttribute('class', 'bunting-flag');
      flag.style.animationDelay = (i * 0.11) + 's';
      group.appendChild(flag);
    }
  })();

  (function balloonAmbience() {
    if (reduceMotion) return;
    const layer = $('#floating-balloons');
    const colors = ['#F3B6CE', '#E6C784', '#F9D8E4', '#E28FB0', '#FBEFE3'];
    function spawnBalloon() {
      const b = document.createElement('div');
      b.className = 'g-balloon';
      const w = rand(26, 44);
      b.style.width = w + 'px';
      b.style.height = (w * 1.28) + 'px';
      b.style.left = rand(2, 92) + 'vw';
      b.style.background = colors[Math.floor(Math.random() * colors.length)];
      b.style.setProperty('--drift', rand(-60, 60) + 'px');
      const dur = rand(15, 26);
      b.style.animationDuration = dur + 's';
      layer.appendChild(b);
      setTimeout(() => b.remove(), dur * 1000 + 400);
    }
    spawnBalloon();
    setInterval(() => { if (Math.random() < 0.75) spawnBalloon(); }, 5200);
  })();

  // Confetti kecil saat pertama kali masuk halaman-halaman ini
  ['page-reasons', 'page-timeline', 'page-wishes', 'page-fun'].forEach(id => {
    const prev = pageActivators[id];
    pageActivators[id] = function (firstVisit) {
      if (prev) prev(firstVisit);
      if (firstVisit) fireConfetti({ particleCount: 60, spread: 85, scalar: 0.7 });
    };
  });

});
