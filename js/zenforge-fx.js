/* ==========================================================================
   ZenForge Lab — Dynamic Motion, Blinking Hero, Particle Constellation,
   macOS Context Menu, Reading Progress, KaTeX & PJAX Re-Hydration Engine
   ========================================================================== */
(function () {
  'use strict';

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Top Neon Reading Progress Bar
     ------------------------------------------------------------------------ */
  function ensureProgressBar() {
    let bar = document.getElementById('zf-progress-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'zf-progress-bar';
      document.body.appendChild(bar);
    }
    return bar;
  }

  function updateProgress() {
    const bar = ensureProgressBar();
    const doc = document.documentElement;
    const total = doc.scrollHeight - doc.clientHeight;
    const pct = total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0;
    bar.style.width = pct.toFixed(1) + '%';
  }

  /* ------------------------------------------------------------------------
     2. Interactive 60 FPS Silicon Constellation Particle Canvas
     (Zero idle CPU when backgrounded; adapts to Dark/Light theme)
     ------------------------------------------------------------------------ */
  function initParticleCanvas() {
    if (reduceMotion || document.getElementById('zf-particle-canvas')) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'zf-particle-canvas';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0, H = 0, running = true;
    const mouse = { x: -9999, y: -9999 };
    const ripples = [];
    const COUNT = Math.min(54, Math.max(24, Math.floor(window.innerWidth / 34)));
    const pts = [];

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    for (let i = 0; i < COUNT; i++) {
      pts.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.6 + 0.9
      });
    }

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('click', (e) => {
      if (ripples.length < 6) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 4, alpha: 0.65 });
      }
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      if (running) requestAnimationFrame(step);
    });

    function step() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const dotRGB = dark ? '56, 189, 248' : '14, 165, 233';
      const lineRGB = dark ? '129, 140, 248' : '99, 102, 241';

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        const dxm = mouse.x - p.x;
        const dym = mouse.y - p.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 145 && dm > 1) {
          p.x += (dxm / dm) * 0.25;
          p.y += (dym / dm) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(${dotRGB}, ${(1 - dm / 145) * 0.32})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRGB}, ${dark ? 0.55 : 0.35})`;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - d / 120) * (dark ? 0.16 : 0.11)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.6;
        rp.alpha -= 0.025;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${dotRGB}, ${rp.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     3. Animated SVG Hero Wave + Live Blinking Anime Wallpaper (ZenForge Signature)
     ------------------------------------------------------------------------ */
  let blinkTimer = null;

  function initHeroEnhancements() {
    const header = document.getElementById('page-header');
    if (!header || !header.classList.contains('full_page')) return;

    // Inject multi-layer SVG wave once per hero
    if (!header.querySelector('.zf-hero-waves')) {
      const waveWrap = document.createElement('div');
      waveWrap.className = 'zf-hero-waves';
      waveWrap.innerHTML = `
        <svg viewBox="0 24 150 28" preserveAspectRatio="none" shape-rendering="auto">
          <defs>
            <path id="zf-gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
          </defs>
          <g class="zf-wave-parallax">
            <use xlink:href="#zf-gentle-wave" x="48" y="0" />
            <use xlink:href="#zf-gentle-wave" x="48" y="3" />
            <use xlink:href="#zf-gentle-wave" x="48" y="5" />
            <use xlink:href="#zf-gentle-wave" x="48" y="7" />
          </g>
        </svg>`;
      header.appendChild(waveWrap);
    }

    // Live blinking frames (preloaded WebP, ~275KB total, pauses when scrolled past hero)
    if (!reduceMotion) {
      ['/img/hero-open.webp', '/img/hero-half.webp', '/img/hero-closed.webp'].forEach((src) => {
        const img = new Image();
        img.src = src;
      });
      if (blinkTimer) clearInterval(blinkTimer);
      blinkTimer = setInterval(() => {
        const h = document.getElementById('page-header');
        if (!h || !h.classList.contains('full_page') || document.hidden || window.scrollY > window.innerHeight) return;
        h.style.backgroundImage = 'url("/img/hero-half.webp")';
        setTimeout(() => { if (h) h.style.backgroundImage = 'url("/img/hero-closed.webp")'; }, 65);
        setTimeout(() => { if (h) h.style.backgroundImage = 'url("/img/hero-half.webp")'; }, 160);
        setTimeout(() => { if (h) h.style.backgroundImage = 'url("/img/hero-open.webp")'; }, 230);
      }, 4600);
    }

    // Live Typing Subtitle Engine
    const subEl = document.getElementById('subtitle');
    if (subEl && !subEl.dataset.zfTyped) {
      subEl.dataset.zfTyped = '1';
      const lines = [
        '禅意锻造 · 3D-IC 开源 EDA · ZenForge OS 1.0',
        'AMD Ryzen 9 9950X (Zen 5) · RTX 5070 Blackwell',
        'Linux From Scratch · Rust / C++23 · FPGA & Verilog',
        '本地大模型工作站 · Ollama CUDA 13 · AI 工程实践'
      ];
      let li = 0, ci = 0, deleting = false;
      function tick() {
        const el = document.getElementById('subtitle');
        if (!el) return;
        const cur = lines[li];
        if (!deleting) {
          ci++;
          el.innerHTML = cur.slice(0, ci) + '<span class="zf-cursor"></span>';
          if (ci >= cur.length) {
            deleting = true;
            setTimeout(tick, 2400);
            return;
          }
          setTimeout(tick, 72);
        } else {
          ci--;
          el.innerHTML = cur.slice(0, ci) + '<span class="zf-cursor"></span>';
          if (ci <= 0) {
            deleting = false;
            li = (li + 1) % lines.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 36);
        }
      }
      tick();
    }
  }

  /* ------------------------------------------------------------------------
     4. Staggered Scroll-Reveal Observer for Cards
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    if (reduceMotion) return;
    const targets = document.querySelectorAll('#recent-posts > .recent-post-item, #aside-content .card-widget, .zf-proj-card');
    targets.forEach((el, idx) => {
      if (!el.classList.contains('zf-reveal')) {
        el.style.animationDelay = Math.min(idx * 45, 220) + 'ms';
        el.classList.add('zf-reveal');
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. macOS Frosted Glass Right-Click Context Menu & Keyboard Shortcuts
     ------------------------------------------------------------------------ */
  function toggleDarkModeSmooth() {
    const btn = document.getElementById('darkmode');
    if (!btn) return;
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(() => btn.click());
    } else {
      btn.click();
    }
  }

  function openSearchModal() {
    const sbtn = document.querySelector('#search-button a.search');
    if (sbtn) sbtn.click();
  }

  function initContextMenu() {
    if (document.getElementById('zf-ctx-menu')) return;
    const menu = document.createElement('div');
    menu.id = 'zf-ctx-menu';
    menu.innerHTML = `
      <div class="zf-ctx-nav-strip">
        <div class="zf-ctx-icon-btn" data-act="back" title="后退"><i class="fas fa-arrow-left"></i></div>
        <div class="zf-ctx-icon-btn" data-act="forward" title="前进"><i class="fas fa-arrow-right"></i></div>
        <div class="zf-ctx-icon-btn" data-act="reload" title="刷新"><i class="fas fa-rotate-right"></i></div>
        <div class="zf-ctx-icon-btn" data-act="top" title="回到顶部"><i class="fas fa-arrow-up"></i></div>
      </div>
      <div class="zf-ctx-sep"></div>
      <div class="zf-ctx-row" data-act="copy"><i class="fas fa-copy"></i><span>复制选中文本</span></div>
      <div class="zf-ctx-row" data-act="search"><i class="fas fa-magnifying-glass"></i><span>站内搜索 (Ctrl+K)</span></div>
      <div class="zf-ctx-row" data-act="theme"><i class="fas fa-circle-half-stroke"></i><span>切换深浅毛玻璃</span></div>
      <div class="zf-ctx-sep"></div>
      <div class="zf-ctx-row" data-act="projects"><i class="fas fa-microchip"></i><span>实验室作品展</span></div>
      <div class="zf-ctx-row" data-act="home"><i class="fas fa-house"></i><span>返回首页</span></div>
    `;
    document.body.appendChild(menu);

    function hide() { menu.style.display = 'none'; }

    document.addEventListener('contextmenu', (e) => {
      if (e.shiftKey || e.ctrlKey || ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      e.preventDefault();
      menu.style.display = 'block';
      const mw = menu.offsetWidth || 210;
      const mh = menu.offsetHeight || 260;
      const x = Math.min(e.clientX, window.innerWidth - mw - 12);
      const y = Math.min(e.clientY, window.innerHeight - mh - 12);
      menu.style.left = Math.max(8, x) + 'px';
      menu.style.top = Math.max(8, y) + 'px';
    });

    document.addEventListener('click', hide);
    document.addEventListener('scroll', hide, { passive: true });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hide();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      }
    });

    menu.addEventListener('click', (e) => {
      const target = e.target.closest('[data-act]');
      if (!target) return;
      const act = target.dataset.act;
      hide();
      if (act === 'back') history.back();
      else if (act === 'forward') history.forward();
      else if (act === 'reload') location.reload();
      else if (act === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
      else if (act === 'copy') {
        const sel = window.getSelection().toString();
        if (sel && navigator.clipboard) navigator.clipboard.writeText(sel);
      }
      else if (act === 'search') openSearchModal();
      else if (act === 'theme') toggleDarkModeSmooth();
      else if (act === 'projects') location.href = '/projects/';
      else if (act === 'home') location.href = '/';
    });
  }

  /* ------------------------------------------------------------------------
     6. Local KaTeX Auto-Render + Local Mermaid Interactive Diagrams
     ------------------------------------------------------------------------ */
  function renderMath() {
    const container = document.getElementById('article-container') || document.body;
    if (typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        throwOnError: false
      });
    } catch (_) {}
  }

  function renderMermaid() {
    const nodes = document.querySelectorAll('.mermaid');
    if (!nodes.length || !window.mermaid) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    try {
      nodes.forEach((n) => {
        if (!n.dataset.zfSrc) n.dataset.zfSrc = n.textContent.trim();
        n.removeAttribute('data-processed');
        n.innerHTML = n.dataset.zfSrc;
      });
      window.mermaid.initialize({
        startOnLoad: false,
        theme: isDark ? 'dark' : 'default',
        themeVariables: isDark ? {
          primaryColor: '#1e293b',
          primaryTextColor: '#e2e8f0',
          primaryBorderColor: '#38bdf8',
          lineColor: '#7dd3fc',
          secondaryColor: '#312e81',
          tertiaryColor: '#0f172a'
        } : {}
      });
      window.mermaid.run({ nodes: Array.from(nodes) });
    } catch (_) {}
  }

  /* ------------------------------------------------------------------------
     Bootstrap & PJAX Lifecycle
     ------------------------------------------------------------------------ */
  function hydratePage() {
    ensureProgressBar();
    updateProgress();
    initHeroEnhancements();
    initScrollReveal();
    renderMath();
    renderMermaid();
  }

  function boot() {
    initParticleCanvas();
    initContextMenu();
    hydratePage();
    window.addEventListener('load', () => { renderMath(); renderMermaid(); });
    window.addEventListener('scroll', updateProgress, { passive: true });
    document.addEventListener('pjax:complete', hydratePage);
    const obs = new MutationObserver(() => { setTimeout(renderMermaid, 80); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
