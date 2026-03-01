/* =============================================
   2X ACADEMY — INTERACTIONS
   ============================================= */

/* ---- NAVBAR: scroll shadow + active link ---- */
(function () {
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Highlight active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();

/* ---- HAMBURGER mobile menu ---- */
(function () {
  const btn = document.getElementById('hamburger');
  if (!btn) return;

  // Inject mobile menu overlay
  const overlay = document.createElement('div');
  overlay.className = 'mobile-menu';
  overlay.innerHTML = `
    <button class="mobile-menu-close" aria-label="Close">&times;</button>
    <div class="mm-brand">2X <span>Academy</span></div>
    <nav class="mm-nav">
      <ul>
        <li><a href="#problem"><span>Problem</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a></li>
        <li><a href="#solution"><span>H&#601;llimiz</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a></li>
        <li><a href="#structure"><span>Struktur</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a></li>
        <li><a href="#revenue"><span>G&#601;lir Modeli</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></a></li>
      </ul>
    </nav>
    <div class="mm-footer">
      <a href="#pitch" class="btn btn-primary btn-lg mm-cta">&#304;nvestisiya T&#601;klifi</a>
      <p class="mm-tagline">EdTech platformas&#305; &middot; Az&#601;rbaycan</p>
    </div>
  `;
  document.body.appendChild(overlay);

  // Inject styles for mobile menu
  const style = document.createElement('style');
  style.textContent = `
    .mobile-menu {
      position: fixed; inset: 0; z-index: 2000;
      background: #0c1526;
      backdrop-filter: blur(16px);
      display: flex; flex-direction: column;
      padding: 5.5rem 2rem 2.5rem;
      opacity: 0; pointer-events: none;
      transition: opacity .3s ease;
    }
    .mobile-menu.open { opacity: 1; pointer-events: all; }
    .mm-brand {
      font-size: 1.5rem; font-weight: 900;
      color: #fff; letter-spacing: -.03em;
      margin-bottom: 2rem;
    }
    .mm-brand span { color: #2563eb; }
    .mm-nav { flex: 1; }
    .mm-nav ul { list-style: none; display: flex; flex-direction: column; }
    .mm-nav a {
      display: flex; align-items: center; justify-content: space-between;
      font-size: 1.15rem; font-weight: 600;
      color: rgba(255,255,255,.65); padding: 1.1rem 0;
      border-bottom: 1px solid rgba(255,255,255,.07);
      transition: color .2s, padding-left .2s;
    }
    .mm-nav a:hover { color: #ffffff; padding-left: .35rem; }
    .mm-nav a svg { opacity: .4; transition: opacity .2s; }
    .mm-nav a:hover svg { opacity: 1; }
    .mm-footer {
      display: flex; flex-direction: column;
      align-items: stretch; gap: 1rem;
      padding-top: 2rem;
    }
    .mm-cta { text-align: center; justify-content: center; }
    .mm-tagline {
      text-align: center; font-size: .78rem;
      color: rgba(255,255,255,.25); letter-spacing: .02em;
    }
    .mobile-menu-close {
      position: absolute; top: 1.5rem; right: 1.5rem;
      background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12);
      color: #ffffff; font-size: 1.25rem; width: 40px; height: 40px;
      border-radius: 50%; cursor: pointer; display: flex;
      align-items: center; justify-content: center;
      transition: background .2s;
    }
    .mobile-menu-close:hover { background: rgba(37,99,235,.4); }
    .nav-links a.active { color: #2563eb; background: rgba(37,99,235,.07); }
  `;
  document.head.appendChild(style);

  const open  = () => overlay.classList.add('open');
  const close = () => overlay.classList.remove('open');

  btn.addEventListener('click', open);
  overlay.querySelector('.mobile-menu-close').addEventListener('click', close);
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
})();

/* ---- SCROLL ANIMATIONS (IntersectionObserver) ---- */
(function () {
  const targets = document.querySelectorAll('[data-animate]');
  if (!targets.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger siblings inside same parent
        const siblings = entry.target.parentElement.querySelectorAll('[data-animate]');
        siblings.forEach((el, idx) => {
          el.style.transitionDelay = `${idx * 90}ms`;
          el.classList.add('is-visible');
        });
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => io.observe(el));
})();

/* ---- GAMIFICATION PROGRESS BAR (animate on enter) ---- */
(function () {
  const fill = document.querySelector('.gami-bar-fill');
  if (!fill) return;

  const targetWidth = fill.getAttribute('data-width') || '85';

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      fill.style.width = targetWidth + '%';
      io.disconnect();
    }
  }, { threshold: 0.5 });

  io.observe(fill);
})();

/* ---- COUNTER ANIMATION for hero stats ---- */
(function () {
  const counters = document.querySelectorAll('.stat-num');
  if (!counters.length) return;

  function animateCounter(el) {
    const raw   = el.textContent.trim();
    const prefix = raw.match(/^[^0-9]*/)[0];  // e.g. "$"
    const suffix = raw.match(/[^0-9]*$/)[0];   // e.g. "M+" or "K+" or "%"
    const num   = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return;

    const duration = 1600;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = Math.round(eased * num * 10) / 10;
      el.textContent = prefix + (Number.isInteger(num) ? Math.round(current) : current) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      counters.forEach(animateCounter);
      io.disconnect();
    }
  }, { threshold: 0.8 });

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) io.observe(statsEl);
})();

/* ---- SMOOTH SCROLL for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const offset = 80; // navbar height
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- LEADERBOARD live XP pulse ---- */
(function () {
  const lbFooter = document.querySelector('.lb-footer span');
  if (!lbFooter) return;

  const messages = [
    '🔥 Bu həftə 340 yeni XP qazanıldı',
    '⚡ Ərzin M. yeni nailiyyət qazandı!',
    '🎯 Aysel B. kurs tamamladı',
    '🚀 3 yeni tələbə bu gün qoşuldu',
  ];

  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % messages.length;
    lbFooter.style.opacity = '0';
    lbFooter.style.transform = 'translateY(6px)';
    lbFooter.style.transition = 'all .35s ease';
    setTimeout(() => {
      lbFooter.textContent = messages[idx];
      lbFooter.style.opacity = '1';
      lbFooter.style.transform = 'translateY(0)';
    }, 380);
  }, 3500);
})();

/* ---- CARD tilt on mouse move ---- */
(function () {
  document.querySelectorAll('.dark-card, .pillar-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const x      = (e.clientX - rect.left) / rect.width  - 0.5;
      const y      = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform .4s ease';
    });
  });
})();

/* ---- VIDEO DEMO play button ---- */
(function () {
  const player  = document.getElementById('videoPlayer');
  const playBtn = document.getElementById('videoPlayBtn');
  const iframe  = document.getElementById('videoIframe');
  if (!player || !playBtn || !iframe) return;

  playBtn.addEventListener('click', () => {
    // Lazy-load: getAttribute avoids browser resolving empty src to page URL
    if (!iframe.getAttribute('src')) {
      iframe.setAttribute('src', iframe.dataset.src);
    }
    player.classList.add('playing');
  });
})();

/* ---- COMING SOON POPUP (Daxil ol / Qeydiyyat) ---- */
(function () {
  // Create popup markup
  const popup = document.createElement('div');
  popup.className = 'cs-overlay';
  popup.innerHTML = `
    <div class="cs-modal">
      <button class="cs-close" aria-label="Bağla">&times;</button>
      <div class="cs-icon">🚀</div>
      <h3 class="cs-title">Tezliklə!</h3>
      <p class="cs-desc">Bu xüsusiyyət hazırlanır. Tezliklə istifadəyə veriləcək — xəbərdar olmaq üçün bizimlə qalın.</p>
      <button class="cs-ok">Anladım</button>
    </div>
  `;
  document.body.appendChild(popup);

  const style = document.createElement('style');
  style.textContent = `
    .cs-overlay {
      position: fixed; inset: 0; z-index: 3000;
      background: rgba(15,23,42,.6);
      backdrop-filter: blur(6px);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity .25s ease;
    }
    .cs-overlay.open { opacity: 1; pointer-events: all; }
    .cs-modal {
      background: #ffffff;
      border-radius: 1.5rem;
      padding: 2.5rem 2rem 2rem;
      max-width: 360px; width: 90%;
      text-align: center;
      box-shadow: 0 24px 64px rgba(15,23,42,.18);
      position: relative;
      transform: translateY(16px) scale(.97);
      transition: transform .3s cubic-bezier(.34,1.56,.64,1);
    }
    .cs-overlay.open .cs-modal { transform: translateY(0) scale(1); }
    .cs-close {
      position: absolute; top: 1rem; right: 1rem;
      background: #f1f5f9; border: none;
      width: 32px; height: 32px; border-radius: 50%;
      font-size: 1.1rem; cursor: pointer; color: #64748b;
      display: flex; align-items: center; justify-content: center;
      transition: background .2s;
    }
    .cs-close:hover { background: #e2e8f0; }
    .cs-icon { font-size: 2.8rem; margin-bottom: .75rem; }
    .cs-title {
      font-size: 1.4rem; font-weight: 800;
      color: #0f172a; margin-bottom: .6rem;
      letter-spacing: -.02em;
    }
    .cs-desc {
      font-size: .9rem; color: #64748b;
      line-height: 1.65; margin-bottom: 1.75rem;
    }
    .cs-ok {
      width: 100%; padding: .75rem;
      background: #2563eb; color: #fff;
      border: none; border-radius: .75rem;
      font-size: .95rem; font-weight: 700;
      cursor: pointer; transition: background .2s;
    }
    .cs-ok:hover { background: #1d4ed8; }
  `;
  document.head.appendChild(style);

  const open  = (e) => { e.preventDefault(); popup.classList.add('open'); };
  const close = ()  => popup.classList.remove('open');

  // Attach to nav buttons
  document.querySelectorAll('.nav-login, .nav-register').forEach(el => {
    el.addEventListener('click', open);
  });

  popup.querySelector('.cs-close').addEventListener('click', close);
  popup.querySelector('.cs-ok').addEventListener('click', close);
  popup.addEventListener('click', e => { if (e.target === popup) close(); });

  // Close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
