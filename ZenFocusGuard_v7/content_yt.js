// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — content_yt.js  v7.0
//  MAIN world, document_start — YouTube only
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';
  if (window.__ZFG_YT__) return;
  window.__ZFG_YT__ = true;

  function readCache() {
    try { return JSON.parse(localStorage.getItem('__zfg_cache__') || '{}'); }
    catch(_) { return {}; }
  }

  // Inlined as a data: URI instead of chrome-extension://icons/icon128.png:
  // YouTube's CSP blocks that cross-origin load from a MAIN-world script
  // ("Unsafe attempt to load URL ... Domains, protocols and ports must
  // match"), which is why the logo never actually rendered. A data URI has
  // no external origin, so it always renders, with no localStorage hand-off
  // from content.js needed either (that was racy anyway — content.js runs
  // at document_idle, well after this script needs the logo).
  const LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAEaElEQVR4nO2dMVJbMRRFL5nM0OI2DemzgKzAFWtwl2Wl8xqovAIWkCpNaNKalooUjIMH87+e9N6TnqR7GmbA/O/RubpfkgsDhBBCCCGEEEIIIWQKrlrd+Prm9qXVvaPy/PRY3Ue1G1J4PjUC4X4DitfjGQS3C1O8PR5BML8gxftjGYRPVhcCKL8WluNslqTcN7U7Hu6t7j0K+832Luf1Fk1gEgCpfEqXIw2DNgTqAEjkU3w5kiBoQqBaA1C+P5Lx06wJipOTuinF25Nqg5ImKGoAym9DalxLmqCoAdZulCM/d9U7MlbjltsC2QHQyqf0NNpxzAmB6UFQCsqXUXOcshqgdPZTfDml4yptAZMGoHw/1sbPYrEtDgDP+ftC6kvdAJz9/ni2gNsikPJt8RrPzx4XzWF3PLR+C83Zb7bN7i1qgKXnCU/8inmwvNiSB8k6wOURwPpf5eHdTzEe41r1IIjYznwLGIB6fCS/eSAYgDqsiW4aAgbAn6Tg3fHQLAQMgC/NKz4FA+BHlvxWLcAA2POAwpnfIgQMgC0qgfvN9rvVG5HCANjRnXwgwGcBLc/BrdBWdyv5ABtATc/yAQZARe/yAQagmBHkAwxAEaPIBwIsAntDIz+S+BNsgAxGkw8wAGJGlA8wACJGlQ8wAElGlg8wAKuMLh9gABaZQT7AbeAFI+3xJbABzphNPsAA/GdG+QADAGBe+QADMLV8YPIAzC4fmDgAlP/KlAGg/DemOweY5YBHylQNQPmXTBMAyv+YKQJA+csMHwDKX2foAFB+mmEDQPkyhtsGco+fx1ANQPn5DBMAyi9jiABQfjndB4DydXQdAMrX0+0uIJL8519/Fv92/e2r1W1c6DIAUeSviX//mqhB6C4AUQ54JPLfvz5iCLpaA/QqX/t/nnQTgN7lW/2/NV0EYBT51texIHwAosgfldABiCTfetZGaYGwAYgkf2TCbQOj7PFnIVQDUH59wgSA8tsQIgCU347mAaD8tjQNQE/yrc/xo3wu0GwXcCa/WGLt7x3++dfuWufvPfx3B1vT8mvSNPz48jvUdSxoEoCen9taeZHkAw3XADOGIJp8IMAuoFdyZUaUDzQOQM8tALxKTYmVvKYl4T4L6JHIglPwETA5DMDkuARgdzzce1x3djzGVRSA56fHq49+v99s72zfDilhycOSt3P4CJgct13A7ni4lzTECN8dXAOvx6q6AdYkcy1gw9o4ah/D4gBInickDlJfJmsAtoAfnrMfALJn9fXN7cvS31KyuWuQoxnLnLauugtgG8ioOU5Fz3VNC5zDRnjDatxy12rmAQA40z1JTZrcABQ9AlI34cz2wVo+UNgAJ1JNALANLJBMqNJtumoRKLkp20CHp3xA2QAnJE0AsA1ykE4c7QGd2emeNAQnGIZLctvS4nTW9Hg3NwSkHKujedODIH5eUAfLcXYTxjawx2OCuc9YBkGPZ7NWq2wGIZ8aj9Rmz2wG4hKuoQghhBBCCCGEEOLJP642P7JJpjlzAAAAAElFTkSuQmCC';
  function getLogoSrc() { return LOGO_DATA_URI; }

  const cached = readCache();
  let ytShortsBlock = cached.ytShortsBlocker  !== false;
  let ytResEnhancer = cached.videoResEnhancer !== false;

  window.addEventListener('__ZFG_SETTINGS__', (e) => {
    try {
      const s = e.detail || {};
      if (s.ytShortsBlocker  !== undefined) ytShortsBlock = !!s.ytShortsBlocker;
      if (s.videoResEnhancer !== undefined) ytResEnhancer = !!s.videoResEnhancer;
      if (!ytShortsBlock) removeShortsOverlay();
    } catch(_) {}
  });

  // Inject CSS keyframes via adoptedStyleSheets (TrustedTypes-safe)
  function ensureAnimations() {
    if (document.__zfg_anim) return;
    document.__zfg_anim = true;
    try {
      const sh = new CSSStyleSheet();
      sh.replaceSync(
        '@keyframes __zfg_pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}' +
        '@keyframes __zfg_fadein{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}' +
        '@keyframes __zfg_drift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
        '@keyframes __zfg_halo{0%,100%{opacity:.3;transform:translate(-50%,-50%) scale(1)}50%{opacity:.6;transform:translate(-50%,-50%) scale(1.15)}}' +
        '@keyframes __zfg_sheen{0%{background-position:-200% 0}100%{background-position:200% 0}}' +
        '@keyframes __zfg_idletilt{0%,100%{transform:rotateX(0deg) rotateY(0deg)}25%{transform:rotateX(2deg) rotateY(-3deg)}75%{transform:rotateX(-2deg) rotateY(3deg)}}'
      );
      document.adoptedStyleSheets = [...(document.adoptedStyleSheets || []), sh];
    } catch(_) {}
  }

  const OV_ID = '__zfg_yt_shorts_block__';

  const QUOTES = [
    'Discipline is choosing between what you want now and what you want most.',
    'Push yourself \u2014 no one else is going to do it for you.',
    'Great things never come from comfort zones.',
    'Do something today your future self will thank you for.',
    'You are one decision away from a completely different life.',
    'Your time is limited \u2014 don\u2019t waste it on endless scrolling.',
    'The pain of discipline is far less than the pain of regret.',
    'Focus is the bridge between goal-setting and goal achievement.',
    'Stop consuming. Start creating.',
    'Success requires doing things the unfocused masses won\u2019t.',
  ];

  function el(tag, style, text) {
    const e = document.createElement(tag);
    if (style) e.setAttribute('style', style);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function showShortsOverlay() {
    if (!ytShortsBlock) return;
    if (document.getElementById(OV_ID)) return;
    killAudio();
    ensureAnimations();

    const quote   = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    const logoSrc = getLogoSrc();

    // Root overlay
    const ov = el('div', [
      'position:fixed','inset:0','z-index:2147483647','perspective:1400px',
      'background:linear-gradient(160deg,#060e1c,#0b1e38,#081526,#0a1830)',
      'background-size:300% 300%','animation:__zfg_drift 15s ease-in-out infinite',
      'display:flex','flex-direction:column',
      'align-items:center','justify-content:center',
      'text-align:center','font-family:"Segoe UI",system-ui,sans-serif',
      'overflow:hidden',
    ].map(p => p + '!important').join(';'));
    ov.id = OV_ID;

    // Soft pulsing halo behind the card for depth
    const halo = el('div',
      'position:absolute;top:50%;left:50%;width:380px;height:380px;border-radius:50%;' +
      'background:radial-gradient(circle,rgba(100,255,218,.22),transparent 70%);' +
      'filter:blur(18px);pointer-events:none;animation:__zfg_halo 3.4s ease-in-out infinite;z-index:0');
    ov.appendChild(halo);

    // Card
    const card = el('div',
      'display:flex;flex-direction:column;align-items:center;position:relative;z-index:1;' +
      'max-width:480px;padding:36px 24px 28px;box-sizing:border-box;' +
      'background:linear-gradient(135deg,#0c2040 0%,#071428 55%,#0d2545 100%);' +
      'border:1.5px solid rgba(100,255,218,.3);border-radius:18px;' +
      'box-shadow:0 20px 60px rgba(0,0,0,.55);transform-style:preserve-3d;will-change:transform;' +
      'transition:box-shadow .25s,border-color .25s;' +
      'animation:__zfg_fadein .45s ease forwards,__zfg_idletilt 7s ease-in-out infinite');

    // Cursor-tracked 3D tilt, mirroring the feed-block card's treatment
    ov.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 12, ry = (px - 0.5) * 12;
      card.style.animation = 'none';
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
    });
    ov.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.animation = '__zfg_idletilt 7s ease-in-out infinite';
    });

    const accent = el('div',
      'position:absolute;top:0;left:0;right:0;height:3px;' +
      'background:linear-gradient(90deg,transparent,#64ffda,transparent);background-size:200% 100%;' +
      'animation:__zfg_sheen 2.6s linear infinite');
    card.appendChild(accent);

    // Extension logo (from localStorage URL)
    if (logoSrc) {
      const img = document.createElement('img');
      img.src = logoSrc;
      img.setAttribute('style',
        'width:78px;height:78px;border-radius:18px;margin-bottom:12px;' +
        'animation:__zfg_pulse 2.5s infinite;' +
        'filter:drop-shadow(0 0 18px rgba(100,255,218,.55))');
      img.onerror = () => img.remove();
      card.appendChild(img);
    }

    // Feature SVG icon — film-reel-with-slash (Shorts Blocker icon)
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '54'); svg.setAttribute('height', '54');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none');
    svg.setAttribute('style', 'margin-bottom:12px');
    function svgEl(tag, attrs) {
      const e = document.createElementNS(svgNS, tag);
      Object.entries(attrs).forEach(([k,v]) => e.setAttribute(k, v));
      svg.appendChild(e);
    }
    svgEl('rect', {x:'8',y:'2',width:'8',height:'14',rx:'2',stroke:'#64ffda','stroke-width':'1.4',fill:'none'});
    svgEl('path', {d:'M10.5 6.5L13.5 8.5L10.5 10.5V6.5Z',fill:'#64ffda'});
    svgEl('line', {x1:'3',y1:'3',x2:'21',y2:'21',stroke:'#ff4d6a','stroke-width':'1.8','stroke-linecap':'round'});
    card.appendChild(svg);

    card.appendChild(el('div',
      'font-size:22px;font-weight:900;color:#ff4d6a;letter-spacing:1px;margin-bottom:12px',
      'YouTube Shorts Blocked'));

    const desc = el('div',
      'font-size:13.5px;color:#4a7090;line-height:1.9;margin-bottom:22px');
    desc.appendChild(document.createTextNode('Short-form videos are '));
    const hl = el('span', 'color:#64ffda;font-weight:700', 'engineered to be addictive');
    desc.appendChild(hl);
    desc.appendChild(document.createTextNode(
      '. Zen Focus \u0026 Guard is protecting you. \uD83D\uDCAA'));
    card.appendChild(desc);

    card.appendChild(el('div',
      'font-size:13px;font-style:italic;color:#c0ddf0;padding:16px 22px;' +
      'background:rgba(100,255,218,.06);border:1px solid rgba(100,255,218,.15);' +
      'border-radius:13px;margin-bottom:26px;line-height:1.75',
      '\u201c' + quote + '\u201d'));

    const btn = el('button',
      'background:linear-gradient(135deg,#64ffda,#00c9a7);color:#060f1e;border:none;' +
      'border-radius:11px;padding:13px 40px;font-size:15px;font-weight:900;' +
      'cursor:pointer;font-family:"Segoe UI",sans-serif;letter-spacing:.5px;margin-bottom:18px',
      '\u2190 Go Back');
    card.appendChild(btn);

    card.appendChild(el('div', 'font-size:9.5px;color:#1a3448;letter-spacing:.5px',
      'Zen Focus \u0026 Guard v7.0 \u00b7 by Yousuf Hasan'));

    ov.appendChild(card);
    document.documentElement.appendChild(ov);

    btn.onmouseenter = () => { btn.style.opacity = '.85'; btn.style.transform = 'translateY(-2px)'; };
    btn.onmouseleave = () => { btn.style.opacity = '1';  btn.style.transform = ''; };
    btn.onclick = () => {
      removeShortsOverlay();
      if (history.length > 1) history.back();
      else window.location.replace('https://www.youtube.com/');
    };

    // Keep overlay alive + audio killed
    const _alive = setInterval(() => {
      if (!ytShortsBlock || !location.pathname.startsWith('/shorts')) {
        clearInterval(_alive); removeShortsOverlay(); return;
      }
      if (!document.getElementById(OV_ID)) document.documentElement.appendChild(ov);
      killAudio();
    }, 400);
  }

  function removeShortsOverlay() { document.getElementById(OV_ID)?.remove(); }

  function killAudio() {
    try {
      document.querySelectorAll('video,audio').forEach(v => {
        v.muted = true; v.volume = 0;
        try { if (!v.paused) v.pause(); } catch(_) {}
      });
    } catch(_) {}
  }

  function checkShorts() {
    if (!ytShortsBlock) { removeShortsOverlay(); return; }
    if (location.pathname.startsWith('/shorts')) showShortsOverlay();
    else removeShortsOverlay();
  }

  checkShorts();

  // SPA navigation intercept
  ['pushState','replaceState'].forEach(fn => {
    const orig = history[fn];
    history[fn] = function () {
      const r = orig.apply(history, arguments);
      const url = String(arguments[2] || '');
      if (url.includes('/shorts')) {
        setTimeout(checkShorts, 0); setTimeout(checkShorts, 80);
      } else { removeShortsOverlay(); }
      return r;
    };
  });

  window.addEventListener('yt-navigate-start', () => {
    setTimeout(() => { if (ytShortsBlock) killAudio(); }, 0);
  });

  window.addEventListener('yt-navigate-finish', () => {
    checkShorts();
    setTimeout(sweep, 200); setTimeout(sweep, 900);
    setTimeout(lockQuality, 600); setTimeout(lockQuality, 2000);
  });

  // ── Shorts chip hider ─────────────────────────────────────
  function sweep() {
    try {
      document.querySelectorAll('yt-chip-cloud-chip-renderer').forEach(chip => {
        if (chip.textContent.trim().toLowerCase() === 'shorts') {
          if (ytShortsBlock) chip.style.setProperty('display','none','important');
          else chip.style.removeProperty('display');
        }
      });
    } catch(_) {}
  }

  let _ct = null;
  new MutationObserver(muts => {
    for (const m of muts) if (m.addedNodes.length) {
      clearTimeout(_ct); _ct = setTimeout(sweep, 80); break;
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  setInterval(sweep, 1200);
  document.addEventListener('DOMContentLoaded', sweep, { once: true });

  // ── Quality lock ──────────────────────────────────────────
  const Q_ORDER = ['hd2160','hd1440','hd1080','hd720','large','medium','small','tiny'];

  function lockQuality() {
    if (!ytResEnhancer) return;
    try {
      const p = document.getElementById('movie_player');
      if (!p || typeof p.getAvailableQualityLevels !== 'function') return;
      const levels = p.getAvailableQualityLevels();
      if (!levels?.length) return;
      let target = levels[0];
      for (const q of Q_ORDER) { if (levels.includes(q)) { target = q; break; } }
      // Only actually call the setters when the quality isn't already what
      // we want. Calling setPlaybackQuality() every 5s regardless — even
      // with the SAME value — can make the player re-negotiate/re-buffer
      // the stream, which is what periodic audio "cutting out" usually is.
      if (typeof p.getPlaybackQuality === 'function' && p.getPlaybackQuality() === target) return;
      if (typeof p.setPlaybackQualityRange === 'function') p.setPlaybackQualityRange(target, target);
      if (typeof p.setPlaybackQuality     === 'function') p.setPlaybackQuality(target);
    } catch(e) {}
  }

  document.addEventListener('yt-player-updated', () => setTimeout(lockQuality, 300));
  setInterval(() => { try { if (ytResEnhancer) lockQuality(); } catch(e) {} }, 5000);
  window.addEventListener('yt-navigate-finish', () => {
    setTimeout(lockQuality, 1500); setTimeout(lockQuality, 4000);
  });
  document.addEventListener('DOMContentLoaded', () => setTimeout(lockQuality, 1000), { once: true });

})();
