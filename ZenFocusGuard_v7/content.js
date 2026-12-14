// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — content.js  v7.0  CLEAN REWRITE
//  Every feature isolated in try-catch. No patchwork.
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';
  if (window.__ZFG__) return;
  window.__ZFG__ = true;

  // ── Settings ─────────────────────────────────────────────────
  var S = {
    colorEnhancer:true, videoQualityLevel:2, videoResEnhancer:true,
    ytShortsBlocker:true, ytFeedBlocker:true, ytCommentBlocker:true,
    motivationCard:true, globalAdBlocker:true, adultBlocker:true,
    nsfwFilter:true, notificationBlock:true, reelsBlocker:true,
    socialFeedBlocker:true, cyberShield:true, downloadGuard:true,
    privacyGuard:true, thirdPartyCookieBlock:true,
    vpnMode:true,
    pomodoroEnabled:true, pomodoroDuration:1500, pomodoroEndTime:0,
    pomodoroPaused:false, pomodoroRemaining:0, pomodoroSound:'alarm',
    pomodoroTickSound:true, pomodoroFullscreen:false,
    pomodoroAlarmDuration:30, pomodoroAlarmPlaying:false,
    speedBoost:true
  };

  // ── Platform detection ────────────────────────────────────────
  var HOST = location.hostname.replace(/^www\./, '');
  var isYT  = /youtube\.com/.test(HOST);
  var isFB  = /facebook\.com/.test(HOST);
  var isIG  = /instagram\.com/.test(HOST);
  var isX   = /\bx\.com|twitter\.com/.test(HOST);
  var isRed = /reddit\.com/.test(HOST);
  var isTT  = /tiktok\.com/.test(HOST);
  var isLI  = /linkedin\.com/.test(HOST);
  var isSocial = isFB || isIG || isX || isRed || isTT || isLI;

  // ── Adult host patterns ───────────────────────────────────────
  var ADULT_HOSTS = [
    'pornhub','xvideos','xnxx','xhamster','redtube','youporn','tube8',
    'spankbang','beeg','drtuber','chaturbate','bongacams','stripchat',
    'livejasmin','cam4','myfreecams','camsoda','onlyfans','fansly',
    'brazzers','bangbros','realitykings','mofos','naughtyamerica',
    'adultfriendfinder','nhentai','gelbooru','e621.net','rule34.xxx',
    'sankakucomplex','danbooru','hentaifox','imhentai.xxx','fakku.net',
    'pornmd','tnaflix','hardsextube','keezmovies','extremetube',
    'eporner','hqporner','tubegalore','xbabe.com','sunporno.com',
    'ixxx.com','tiava.com','youjizz.com','sex.com','coomer.party',
    'motherless.com','imagefap.com','porn.com','daftsex.com',
    'xhaccess.com','voyeur-house.tv','fyptt.to','pornhat.com',
    'txxx.com','vjav','hpjav','javmost','caribbeancom','1pondo',
    'thothub','erome.com','kemono.party','sxyprn.com','porndoe.com',
    'milfmovs.com','vrporn.com','vrbangers.com','sexlikereal.com',
    'girlsway.com','twistys.com','gaymaletube.com','boyfriendtv.com',
    'wankoz.com','anysex','slutload','iwank','shemale.com',
    'tgirls.porn','trannytube','blacked.com','tushy.com','deeper.com',
    'vixen.com','babes.com','hegre','met-art','xempire','pornpics',
    'analdin','wetplace','pornolab.net','biguz.net','pornky.com',
  ];

  function isAdultSite() {
    return ADULT_HOSTS.some(function(p) {
      return HOST === p || HOST.endsWith('.' + p) || HOST.includes(p);
    });
  }

  // Block adult sites immediately — but only if adultBlocker setting is on
  // (read from localStorage cache written by content_early.js)
  try {
    var cache = JSON.parse(localStorage.getItem('__zfg_cache__') || '{}');
    if (cache.adultBlocker !== false && isAdultSite()) {
      window.location.replace(chrome.runtime.getURL('blocked.html?type=adult'));
      return;
    }
  } catch(e) {}

  // ── Cache key settings for content_early.js ──────────────────
  function cacheSettings() {
    try {
      localStorage.setItem('__zfg_cache__', JSON.stringify({
        ytShortsBlocker:   S.ytShortsBlocker,
        notificationBlock: S.notificationBlock,
        videoResEnhancer:  S.videoResEnhancer,
        adultBlocker:      S.adultBlocker
      }));
    } catch(e) {}
  }

  // ── DOM helper ────────────────────────────────────────────────
  function el(tag, style, text) {
    var e = document.createElement(tag);
    if (style) e.setAttribute('style', style);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  var LOGO_DATA_URI = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAEaElEQVR4nO2dMVJbMRRFL5nM0OI2DemzgKzAFWtwl2Wl8xqovAIWkCpNaNKalooUjIMH87+e9N6TnqR7GmbA/O/RubpfkgsDhBBCCCGEEEIIIWQKrlrd+Prm9qXVvaPy/PRY3Ue1G1J4PjUC4X4DitfjGQS3C1O8PR5BML8gxftjGYRPVhcCKL8WluNslqTcN7U7Hu6t7j0K+832Luf1Fk1gEgCpfEqXIw2DNgTqAEjkU3w5kiBoQqBaA1C+P5Lx06wJipOTuinF25Nqg5ImKGoAym9DalxLmqCoAdZulCM/d9U7MlbjltsC2QHQyqf0NNpxzAmB6UFQCsqXUXOcshqgdPZTfDml4yptAZMGoHw/1sbPYrEtDgDP+ftC6kvdAJz9/ni2gNsikPJt8RrPzx4XzWF3PLR+C83Zb7bN7i1qgKXnCU/8inmwvNiSB8k6wOURwPpf5eHdTzEe41r1IIjYznwLGIB6fCS/eSAYgDqsiW4aAgbAn6Tg3fHQLAQMgC/NKz4FA+BHlvxWLcAA2POAwpnfIgQMgC0qgfvN9rvVG5HCANjRnXwgwGcBLc/BrdBWdyv5ABtATc/yAQZARe/yAQagmBHkAwxAEaPIBwIsAntDIz+S+BNsgAxGkw8wAGJGlA8wACJGlQ8wAElGlg8wAKuMLh9gABaZQT7AbeAFI+3xJbABzphNPsAA/GdG+QADAGBe+QADMLV8YPIAzC4fmDgAlP/KlAGg/DemOweY5YBHylQNQPmXTBMAyv+YKQJA+csMHwDKX2foAFB+mmEDQPkyhtsGco+fx1ANQPn5DBMAyi9jiABQfjndB4DydXQdAMrX0+0uIJL8519/Fv92/e2r1W1c6DIAUeSviX//mqhB6C4AUQ54JPLfvz5iCLpaA/QqX/t/nnQTgN7lW/2/NV0EYBT51texIHwAosgfldABiCTfetZGaYGwAYgkf2TCbQOj7PFnIVQDUH59wgSA8tsQIgCU347mAaD8tjQNQE/yrc/xo3wu0GwXcCa/WGLt7x3++dfuWufvPfx3B1vT8mvSNPz48jvUdSxoEoCen9taeZHkAw3XADOGIJp8IMAuoFdyZUaUDzQOQM8tALxKTYmVvKYl4T4L6JHIglPwETA5DMDkuARgdzzce1x3djzGVRSA56fHq49+v99s72zfDilhycOSt3P4CJgct13A7ni4lzTECN8dXAOvx6q6AdYkcy1gw9o4ah/D4gBInickDlJfJmsAtoAfnrMfALJn9fXN7cvS31KyuWuQoxnLnLauugtgG8ioOU5Fz3VNC5zDRnjDatxy12rmAQA40z1JTZrcABQ9AlI34cz2wVo+UNgAJ1JNALANLJBMqNJtumoRKLkp20CHp3xA2QAnJE0AsA1ykE4c7QGd2emeNAQnGIZLctvS4nTW9Hg3NwSkHKujedODIH5eUAfLcXYTxjawx2OCuc9YBkGPZ7NWq2wGIZ8aj9Rmz2wG4hKuoQghhBBCCCGEEOLJP642P7JJpjlzAAAAAElFTkSuQmCC';

  function logoSrc() {
    // A data: URI instead of chrome.runtime.getURL(): some sites' strict CSP
    // blocks an <img src="chrome-extension://..."> load from a content
    // script with "Domains, protocols and ports must match", even though the
    // resource is web-accessible. A data URI has no external origin, so it
    // always renders, with no extra network/resource lookup either.
    return LOGO_DATA_URI;
  }

  // ── YT Feed Blocker SVG (matches popup icon) ──────────────────
  function makeYTFeedSVG(sz) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('width', sz); s.setAttribute('height', sz);
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none');
    s.setAttribute('style', 'display:block;margin:0 auto 10px');
    function add(tag, attrs) {
      var e = document.createElementNS(ns, tag);
      Object.keys(attrs).forEach(function(k) { e.setAttribute(k, attrs[k]); });
      s.appendChild(e);
    }
    add('rect', {x:'3',y:'4',width:'18',height:'4',rx:'1',stroke:'#64ffda','stroke-width':'1.6',fill:'none'});
    add('rect', {x:'3',y:'10',width:'18',height:'4',rx:'1',stroke:'#64ffda','stroke-width':'1.6',fill:'none'});
    add('rect', {x:'3',y:'16',width:'18',height:'4',rx:'1',stroke:'#64ffda','stroke-width':'1.6',fill:'none'});
    add('line', {x1:'2',y1:'2',x2:'22',y2:'22',stroke:'#ff4d6a','stroke-width':'2','stroke-linecap':'round'});
    return s;
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 1 — VIDEO COLOR FILTER
  // ════════════════════════════════════════════════════════════
  var VID_FILTERS = [
    null,
    'contrast(1.04) brightness(1.02) saturate(1.02)',
    'contrast(1.08) brightness(1.03) saturate(1.04)',
    'contrast(1.13) brightness(1.04) saturate(1.06)',
    'contrast(1.18) brightness(1.05) saturate(1.08)',
    'contrast(1.24) brightness(1.06) saturate(1.10)'
  ];

  function applyVideoFilter() {
    try {
      var f = S.colorEnhancer ? (VID_FILTERS[Math.min(5, S.videoQualityLevel || 2)] || null) : null;
      document.querySelectorAll('video').forEach(function(v) {
        if (f && !v.dataset.zfgNsfw) v.style.filter = f;
        else v.style.removeProperty('filter');
      });
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 2 — YOUTUBE CONTROLS
  // ════════════════════════════════════════════════════════════
  function hide(sel, on) {
    try {
      document.querySelectorAll(sel).forEach(function(e) {
        if (on) { e.style.setProperty('display','none','important'); }
        else    { e.style.removeProperty('display'); }
      });
    } catch(e) {}
  }

  function handleYT() {
    if (!isYT) return;
    // Shorts shelf
    try {
      document.querySelectorAll('ytd-rich-section-renderer').forEach(function(s) {
        if (s.querySelector('ytd-rich-shelf-renderer[is-shorts],ytd-reel-shelf-renderer'))
          s.style.setProperty('display', S.ytShortsBlocker ? 'none' : '', 'important');
      });
      hide('ytd-reel-shelf-renderer', S.ytShortsBlocker);
    } catch(e) {}
    // Shorts chip
    try {
      document.querySelectorAll('yt-chip-cloud-chip-renderer').forEach(function(c) {
        if (c.textContent.trim().toLowerCase() === 'shorts') {
          if (S.ytShortsBlocker) c.style.setProperty('display','none','important');
          else c.style.removeProperty('display');
        }
      });
    } catch(e) {}
    // Feed
    var isHome = (location.pathname === '/' || location.pathname === '');
    hide('ytd-browse[page-subtype="home"] #primary #contents', isHome && S.ytFeedBlocker);
    // Comments
    hide('#comments', S.ytCommentBlocker);
    hide('ytd-comments', S.ytCommentBlocker);
    hide('#comment-teaser', S.ytCommentBlocker);
  }

  // YouTube feed overlay — extension logo + feature SVG
  function injectYTFeedOverlay() {
    try {
      var ID = 'zfg-yt-feed-overlay';
      document.getElementById(ID) && document.getElementById(ID).remove();
      if (!isYT || !S.ytFeedBlocker || location.pathname !== '/') return;

      var t = document.querySelector('ytd-browse[page-subtype="home"] #primary #contents')
           || document.querySelector('#primary #contents');
      if (!t) return;

      ensureAnimStyle();
      var d = el('div', [
        'width:100%','padding:40px 20px 32px','text-align:center',
        'box-sizing:border-box',
        'background:linear-gradient(120deg,#0b2040,#061428,#0d2545,#081a33)',
        'background-size:300% 300%','animation:zfgPopIn .35s cubic-bezier(.2,.9,.3,1.2),zfgDriftBg 13s ease-in-out infinite',
        'border:1.5px solid rgba(100,255,218,.22)',
        'border-radius:14px','margin-bottom:20px',
        'font-family:"Segoe UI",system-ui,sans-serif','position:relative'
      ].map(function(s){return s+'!important';}).join(';'));
      d.id = ID;

      // Extension logo
      var logo = logoSrc();
      if (logo) {
        var img = document.createElement('img');
        img.src = logo;
        img.setAttribute('style','width:64px!important;height:64px!important;border-radius:14px!important;margin-bottom:12px!important;display:block!important;margin-left:auto!important;margin-right:auto!important;animation:zfgPulseGlow 2.4s ease-in-out infinite!important');
        img.onerror = function() { this.remove(); };
        d.appendChild(img);
      }

      // Feature SVG (YouTube Feed Blocker popup icon)
      d.appendChild(makeYTFeedSVG('48'));

      d.appendChild(el('div',
        'font-size:16px;font-weight:800;color:#64ffda;margin-bottom:8px',
        'Your YouTube Feed is Blocked'));

      var desc = el('div', 'font-size:13px;color:#3a6080;line-height:1.8');
      desc.appendChild(document.createTextNode('by '));
      desc.appendChild(el('strong','color:#64ffda','Zen Focus & Guard'));
      desc.appendChild(document.createTextNode(' — Stay focused. Use your time wisely. 🎯'));
      d.appendChild(desc);

      t.parentNode.insertBefore(d, t);
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 3 — MOTIVATION CARD (YouTube home)
  // ════════════════════════════════════════════════════════════
  var QUOTES = [
    {t:'The secret of getting ahead is getting started.',a:'Mark Twain'},
    {t:'It always seems impossible until it\'s done.',a:'Nelson Mandela'},
    {t:'Discipline is choosing between what you want now and what you want most.',a:'Abraham Lincoln'},
    {t:'The only way to do great work is to love what you do.',a:'Steve Jobs'},
    {t:'Don\'t stop when you\'re tired. Stop when you\'re done.',a:'Unknown'},
    {t:'Do something today that your future self will thank you for.',a:'Unknown'},
    {t:'Stop consuming. Start creating.',a:'Unknown'},
    {t:'Focus is the bridge between goal-setting and goal achievement.',a:'Unknown'},
    {t:'The pain of discipline is far less than the pain of regret.',a:'Unknown'},
    {t:'You are one decision away from a completely different life.',a:'Unknown'},
    {t:'Push yourself, because no one else is going to do it for you.',a:'Unknown'},
    {t:'Great things never come from comfort zones.',a:'Unknown'}
  ];

  var _motivDone = false;

  var _motivRetries = 0;

  function injectMotivationCard() {
    try {
      if (!isYT || !S.motivationCard) return;
      if (location.pathname !== '/' && location.pathname !== '') { _motivRetries = 0; return; }

      var host0 = document.getElementById('zfg-motiv-host');
      // Already present and correctly placed as the first element — nothing to do.
      if (host0 && host0.isConnected && host0.previousElementSibling === null) {
        _motivDone = true; _motivRetries = 0; return;
      }

      var primary = document.querySelector('ytd-browse[page-subtype="home"] #primary')
                 || document.querySelector('ytd-two-column-browse-results-renderer #primary')
                 || document.querySelector('#primary');
      if (!primary || !primary.firstElementChild) {
        // YT home hasn't hydrated #primary's content yet — keep retrying with backoff,
        // this is what previously required a manual reload to recover from.
        if (_motivRetries < 25) { _motivRetries++; setTimeout(injectMotivationCard, 400); }
        return;
      }
      _motivRetries = 0;

      if (host0) host0.remove();
      _motivDone = false;

      var q = QUOTES[Math.floor(Math.random() * QUOTES.length)];

      ensureAnimStyle(); // shared keyframes — same animation vocabulary as every other card

      // Back to the original layout (top badge+refresh row, big quote-mark
      // glyph, divider, avatar-initial + author on the left, Copy on the
      // right) — the earlier rebuild onto the feed-card template wasn't
      // what broke before, so this restores the preferred look while
      // keeping the actual fix: a forced reflow right after insertion.
      var host = el('div', [
        'display:block','width:100%','margin-bottom:16px',
        'box-sizing:border-box',
        'background:linear-gradient(120deg,#0c2040,#071428,#0d2545,#081a33)',
        'background-size:300% 300%',
        'border:1.5px solid rgba(100,255,218,.3)',
        'border-radius:14px','padding:20px 24px 16px',
        'font-family:"Segoe UI",system-ui,sans-serif',
        'position:relative','overflow:hidden','perspective:900px',
        'transform-style:preserve-3d','will-change:transform',
        'animation:zfgPopIn .35s cubic-bezier(.2,.9,.3,1.2),zfgDriftBg 13s ease-in-out infinite',
        'transition:box-shadow .25s,border-color .25s,transform .2s ease-out'
      ].map(function(s){return s+'!important';}).join(';'));
      host.id = 'zfg-motiv-host';
      host.onmousemove = function(e){
        var r = host.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 5, ry = (px - 0.5) * 5;
        host.style.setProperty('transform','rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)','important');
      };
      host.onmouseenter = function(){ host.style.setProperty('box-shadow','0 10px 30px rgba(100,255,218,.16)','important'); host.style.setProperty('border-color','rgba(100,255,218,.5)','important'); };
      host.onmouseleave = function(){ host.style.setProperty('box-shadow','none','important'); host.style.setProperty('border-color','rgba(100,255,218,.3)','important'); host.style.setProperty('transform','rotateX(0deg) rotateY(0deg)','important'); };

      var accent = el('div','position:absolute!important;top:0!important;left:0!important;right:0!important;height:3px!important;background:linear-gradient(90deg,transparent,#64ffda,transparent)!important;background-size:200% 100%!important;animation:zfgBarSheen 3s linear infinite!important');
      host.appendChild(accent);

      // Header row
      var top = el('div','display:flex!important;align-items:center!important;justify-content:space-between!important;margin-bottom:12px!important');
      var badge = el('div','display:flex!important;align-items:center!important;gap:6px!important');
      var dot = el('div','width:7px!important;height:7px!important;border-radius:50%!important;background:#64ffda!important;box-shadow:0 0 6px #64ffda!important;flex-shrink:0!important;animation:zfgDotPulse 1.8s ease-in-out infinite!important');
      var btx = el('span','font-size:9px!important;font-weight:700!important;color:#64ffda!important;letter-spacing:2.5px!important;text-transform:uppercase!important','✨ Daily Motivation');
      badge.appendChild(dot); badge.appendChild(btx);

      var rb = el('button','all:unset!important;width:26px!important;height:26px!important;border-radius:50%!important;background:rgba(100,255,218,.08)!important;border:1px solid rgba(100,255,218,.2)!important;color:#64ffda!important;font-size:14px!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important','↻');
      rb.title = 'New quote';
      top.appendChild(badge); top.appendChild(rb);
      host.appendChild(top);

      var qm = el('span','font-size:42px!important;line-height:.5!important;color:rgba(100,255,218,.2)!important;font-family:Georgia,serif!important;display:block!important;margin-bottom:4px!important;user-select:none!important','"');
      host.appendChild(qm);

      var qt = el('p','font-size:15.5px!important;color:#ddeeff!important;line-height:1.7!important;margin:0 0 14px!important;letter-spacing:.15px!important', q.t);
      host.appendChild(qt);

      var dv = el('div','width:36px!important;height:2px!important;background:linear-gradient(90deg,#64ffda,transparent)!important;border-radius:1px!important;margin-bottom:12px!important');
      host.appendChild(dv);

      var foot = el('div','display:flex!important;align-items:center!important;justify-content:space-between!important');
      var auth = el('div','display:flex!important;align-items:center!important;gap:8px!important');
      var ad = el('div','width:28px!important;height:28px!important;border-radius:50%!important;background:linear-gradient(135deg,#64ffda,#00b894)!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:13px!important;font-weight:800!important;color:#071428!important;flex-shrink:0!important', q.a.charAt(0).toUpperCase());
      var an = el('span','font-size:12.5px!important;font-weight:700!important;color:#64ffda!important', '— ' + q.a);
      auth.appendChild(ad); auth.appendChild(an);
      var cp = el('button','all:unset!important;font-size:10px!important;color:#2a5878!important;cursor:pointer!important;padding:4px 8px!important;border-radius:5px!important;box-sizing:border-box!important','📋 Copy');
      foot.appendChild(auth); foot.appendChild(cp);
      host.appendChild(foot);

      primary.prepend(host);
      _motivDone = true;
      // Force a layout recalculation right after insertion — YouTube's
      // own content-visibility/containment on #primary can otherwise
      // leave a freshly inserted element's first paint incomplete until
      // something else forces a reflow (which is what a manual reload
      // used to paper over).
      void host.offsetHeight;

      rb.onclick = function() {
        var nq = QUOTES[Math.floor(Math.random() * QUOTES.length)];
        qt.textContent = nq.t; an.textContent = '— ' + nq.a;
        ad.textContent = nq.a.charAt(0).toUpperCase();
      };
      cp.onclick = function() {
        try { navigator.clipboard.writeText('\u201c' + qt.textContent + '\u201d — ' + an.textContent.replace('— ','')); }
        catch(e) {}
        cp.textContent = '✓ Copied!';
        setTimeout(function() { cp.textContent = '📋 Copy'; }, 2000);
      };
    } catch(e) {}
  }

  function watchForYTHome() {
    if (!isYT) return;

    // Debounced observer on #primary itself: YT's home page re-hydrates/replaces
    // #primary's subtree after initial paint, which used to silently wipe the
    // card out (requiring a manual reload). Watching with subtree:true here
    // reacts the moment that happens instead of only on rare top-level swaps.
    var debTimer = null;
    function onDom() {
      clearTimeout(debTimer);
      debTimer = setTimeout(function() {
        if (!S.motivationCard || (location.pathname !== '/' && location.pathname !== '')) return;
        var h = document.getElementById('zfg-motiv-host');
        if (!h || !h.isConnected || h.previousElementSibling !== null) {
          _motivDone = false;
          injectMotivationCard();
        }
      }, 250);
    }
    try {
      new MutationObserver(onDom).observe(document.documentElement, {childList:true, subtree:true});
    } catch(e) {}

    // Lightweight self-healing safety net — guarantees recovery even if the
    // observer misses something, with no reload ever required.
    setInterval(function() {
      try {
        if (!S.motivationCard || (location.pathname !== '/' && location.pathname !== '')) return;
        var h = document.getElementById('zfg-motiv-host');
        if (!h || !h.isConnected || h.previousElementSibling !== null) {
          _motivDone = false;
          injectMotivationCard();
        }
      } catch(e) {}
    }, 1200);
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 4 — GLOBAL AD BLOCKER (cosmetic CSS)
  // ════════════════════════════════════════════════════════════
  function applyAdBlocker() {
    try {
      var id = 'zfg-ads';
      var s = document.getElementById(id);
      if (S.globalAdBlocker) {
        if (!s && document.head) {
          s = document.createElement('style'); s.id = id; document.head.appendChild(s);
        }
        if (s) s.textContent = [
          '[id*="google_ads_"],[id*="div-gpt-ad"],[class*="ad-slot"]',
          '[class*="advertisement"],[class*="sponsored-content"]',
          '[data-ad-slot],[data-ad-unit],ins.adsbygoogle',
          '[id*="taboola"],[id*="outbrain"],[data-sponsored]',
          'iframe[src*="doubleclick.net"]'
        ].join(',') + '{display:none!important;height:0!important}';
      } else {
        if (s) s.remove();
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 5 — NSFW FILTER
  //  Only blurs confirmed adult-site media URLs (no false positives)
  // ════════════════════════════════════════════════════════════
  // NSFW_SITES: ONLY unambiguous adult site domain fragments.
  // These appear in CDN/image URLs served by adult sites.
  // Short/generic words like 'sex','nude','bang','homo' removed — false positives.
  var NSFW_SITES = [
    'pornhub','xvideos','xhamster','xnxx','redtube','youporn','tube8',
    'spankbang','chaturbate','bongacams','stripchat','livejasmin',
    'myfreecams','camsoda','onlyfans.com','brazzers','bangbros',
    'realitykings','naughtyamerica','nhentai','gelbooru','e621.net',
    'hentaifox','imhentai.xxx','fakku.net','hentaigasm',
    'eporner','hqporner','sxyprn','youjizz','motherless.com',
    'imagefap.com','daftsex.com','pornhd.com','xhaccess.com',
    'pornhat.com','tiava.com','xxxbunker.com','lobstertube.com',
    'tubegalore.com','vrporn.com','vrbangers.com','sexlikereal.com',
    'spicychat.ai','madeporn.com','porngames.com','nutaku.net',
    'girlsway.com','twistys.com','tubebdsm.com','bdsmstreak.com',
  ];
  function isNSFWUrl(url) {
    if (!url) return false;
    var u = url.toLowerCase();
    return NSFW_SITES.some(function(s) { return u.includes(s); });
  }
  var _nsfwObs = null;
  function applyNSFW() {
    try {
      if (!S.nsfwFilter || isAdultSite()) {
        document.querySelectorAll('[data-zfg-nsfw]').forEach(function(e) {
          e.style.removeProperty('filter'); e.style.removeProperty('pointer-events');
          delete e.dataset.zfgNsfw;
        });
        if (_nsfwObs) { _nsfwObs.disconnect(); _nsfwObs = null; }
        return;
      }
      function blurEl(e) {
        if (!e || e.dataset.zfgNsfw) return;
        var src = e.src || e.getAttribute('data-src') || '';
        // Only the actual media URL, never alt text: alt text is free-form
        // (a news thumbnail captioned "OnlyFans creators speak out" would
        // match on the word alone) — the image's own source host is what's
        // actually unambiguous, which was the whole design intent here.
        if (isNSFWUrl(src)) {
          e.dataset.zfgNsfw = '1';
          e.style.setProperty('filter','blur(24px) brightness(.25)','important');
          e.style.setProperty('pointer-events','none','important');
        }
      }
      document.querySelectorAll('img,video').forEach(blurEl);
      if (!_nsfwObs) {
        _nsfwObs = new MutationObserver(function(muts) {
          muts.forEach(function(m) {
            m.addedNodes.forEach(function(n) {
              if (n.nodeType !== 1) return;
              if (n.tagName === 'IMG' || n.tagName === 'VIDEO') blurEl(n);
              n.querySelectorAll && n.querySelectorAll('img,video').forEach(blurEl);
            });
          });
        });
        _nsfwObs.observe(document.documentElement, {childList:true, subtree:true});
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 6 — ADULT SITE HARD BLOCK
  // ════════════════════════════════════════════════════════════
  function applyAdultBlock() {
    try {
      if (!S.adultBlocker) return;
      if (isAdultSite()) {
        window.location.replace(chrome.runtime.getURL('blocked.html?type=adult'));
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 7 — NOTIFICATION BLOCKER
  // ════════════════════════════════════════════════════════════
  function applyNotifBlock() {
    try {
      var id = 'zfg-notif';
      var s = document.getElementById(id);
      if (S.notificationBlock) {
        try {
          Notification.requestPermission = function(cb) {
            if (typeof cb === 'function') cb('denied');
            return Promise.resolve('denied');
          };
          Object.defineProperty(Notification, 'permission', {get:function(){return 'denied';}, configurable:true});
        } catch(e) {}
        if (!s && document.head) {
          s = document.createElement('style'); s.id = id; document.head.appendChild(s);
        }
        // Cookie-consent banners deliberately excluded: they're a legal/
        // compliance UI, not a "notification," and hiding them without
        // actually declining can leave a site's consent script waiting
        // forever, sometimes blocking scroll or content.
        if (s) s.textContent = '[id*="notification-bar"],[class*="push-notification"],[class*="permission-prompt"]{display:none!important}';
      } else {
        if (s) s.remove();
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 8 — REELS BLOCKER (FB, IG, TikTok + audio kill)
  // ════════════════════════════════════════════════════════════
  var REEL_OV_ID = 'zfg-reel-ov';
  var _reelInterval = null;
  var REEL_QUOTES = [
    'Discipline is choosing what you want most over what you want now.',
    'The pain of discipline is far less than the pain of regret.',
    'Stop consuming. Start creating.',
    'Great things never come from comfort zones.',
    'Your time is limited — don\'t waste it on endless scrolling.',
    'Push yourself — no one else is going to do it for you.'
  ];

  function killMedia() {
    try {
      document.querySelectorAll('video,audio').forEach(function(v) {
        v.muted = true; v.volume = 0;
        try { if (!v.paused) v.pause(); } catch(e) {}
      });
    } catch(e) {}
  }

  function isReelPage() {
    var p = location.pathname;
    if (isTT) return true;
    if ((isFB || isIG) && (p.startsWith('/reel/') || p.startsWith('/reels/'))) return true;
    if (isX && p.startsWith('/i/reels')) return true;
    return false;
  }

  function showReelOverlay() {
    try {
      if (document.getElementById(REEL_OV_ID)) return;
      killMedia();
      if (_reelInterval) clearInterval(_reelInterval);
      _reelInterval = setInterval(function() {
        if (!document.getElementById(REEL_OV_ID)) { clearInterval(_reelInterval); _reelInterval = null; return; }
        killMedia();
      }, 300);

      var logo = logoSrc();
      var q = REEL_QUOTES[Math.floor(Math.random() * REEL_QUOTES.length)];
      ensureAnimStyle();

      var ov = el('div', [
        'position:fixed','inset:0','z-index:2147483647','perspective:1400px',
        'background:linear-gradient(160deg,#060e1c,#0b1e38,#081526,#0a1830)',
        'background-size:300% 300%','animation:zfgDriftBg 15s ease-in-out infinite',
        'display:flex','flex-direction:column',
        'align-items:center','justify-content:center',
        'text-align:center','font-family:"Segoe UI",system-ui,sans-serif',
        'overflow:hidden'
      ].map(function(s){return s+'!important';}).join(';'));
      ov.id = REEL_OV_ID;

      var reelHalo = el('div','position:absolute!important;top:50%!important;left:50%!important;width:380px!important;height:380px!important;border-radius:50%!important;background:radial-gradient(circle,rgba(100,255,218,.2),transparent 70%)!important;filter:blur(18px)!important;pointer-events:none!important;animation:zfgHaloPulse 3.4s ease-in-out infinite!important');
      ov.appendChild(reelHalo);

      if (logo) {
        var img = document.createElement('img'); img.src = logo;
        img.setAttribute('style','width:72px!important;height:72px!important;border-radius:16px!important;margin-bottom:14px!important;position:relative!important;z-index:1!important;animation:zfgPulseGlow 2.4s ease-in-out infinite!important');
        img.onerror = function() { this.remove(); };
        ov.appendChild(img);
      }

      // Reels Blocker feature SVG icon (film-strip with slash — matches popup toggle icon)
      (function() {
        var ns = 'http://www.w3.org/2000/svg';
        var rSvg = document.createElementNS(ns,'svg');
        rSvg.setAttribute('width','64'); rSvg.setAttribute('height','64');
        rSvg.setAttribute('viewBox','0 0 24 24'); rSvg.setAttribute('fill','none');
        rSvg.setAttribute('style','display:block;margin:0 auto 14px;filter:drop-shadow(0 0 12px rgba(100,255,218,.4))');
        function ra(tag,attrs){var e=document.createElementNS(ns,tag);Object.keys(attrs).forEach(function(k){e.setAttribute(k,attrs[k]);});rSvg.appendChild(e);}
        ra('rect',{x:'3',y:'5',width:'18',height:'14',rx:'2',stroke:'#64ffda','stroke-width':'1.4',fill:'none'});
        ra('rect',{x:'3',y:'8',width:'3',height:'3',rx:'.5',fill:'#64ffda',opacity:'.8'});
        ra('rect',{x:'3',y:'13',width:'3',height:'3',rx:'.5',fill:'#64ffda',opacity:'.8'});
        ra('rect',{x:'18',y:'8',width:'3',height:'3',rx:'.5',fill:'#64ffda',opacity:'.8'});
        ra('rect',{x:'18',y:'13',width:'3',height:'3',rx:'.5',fill:'#64ffda',opacity:'.8'});
        ra('circle',{cx:'12',cy:'12',r:'3.5',stroke:'#64ffda','stroke-width':'1.2',fill:'none'});
        ra('line',{x1:'4',y1:'4',x2:'20',y2:'20',stroke:'#ff4d6a','stroke-width':'2','stroke-linecap':'round'});
        ov.appendChild(rSvg);
      }());
      ov.appendChild(el('div','font-size:22px;font-weight:900;color:#ff4d6a;letter-spacing:1px;margin-bottom:12px','Reels Blocked'));

      var desc = el('div','font-size:13.5px;color:#4a7090;line-height:1.9;margin-bottom:22px;max-width:400px;padding:0 20px');
      desc.appendChild(document.createTextNode('Short-form '));
      desc.appendChild(el('span','color:#64ffda;font-weight:700','Reels'));
      desc.appendChild(document.createTextNode(' are blocked to protect your attention. Stay focused! 💪'));
      ov.appendChild(desc);

      ov.appendChild(el('div','font-size:13px;font-style:italic;color:#c0ddf0;padding:16px 22px;background:rgba(100,255,218,.06);border:1px solid rgba(100,255,218,.15);border-radius:13px;margin-bottom:26px;max-width:400px;line-height:1.75','\u201c' + q + '\u201d'));

      var btn = el('button','background:linear-gradient(135deg,#64ffda,#00c9a7);color:#060f1e;border:none;border-radius:11px;padding:13px 40px;font-size:15px;font-weight:900;cursor:pointer;font-family:"Segoe UI",sans-serif','← Go Back');
      ov.appendChild(btn);
      ov.appendChild(el('div','margin-top:18px;font-size:9.5px;color:#1a3448','Zen Focus & Guard v7.0 · by Yousuf Hasan'));

      document.documentElement.appendChild(ov);

      btn.onclick = function() {
        clearInterval(_reelInterval); _reelInterval = null;
        ov.remove();
        if (history.length > 1) history.back(); else window.close();
      };
    } catch(e) {}
  }

  function applyReels() {
    try {
      var id = 'zfg-reels-css';
      var s = document.getElementById(id);
      if (S.reelsBlocker) {
        if (!s && document.head) {
          s = document.createElement('style'); s.id = id; document.head.appendChild(s);
        }
        if (s) s.textContent = 'a[href*="/reel/"],a[href*="/reels/"],a[href*="/shorts/"]{display:none!important}article:has(a[href*="/reel/"]){display:none!important}';
        if (isReelPage()) showReelOverlay();
        else document.getElementById(REEL_OV_ID) && document.getElementById(REEL_OV_ID).remove();
      } else {
        if (s) s.remove();
        document.getElementById(REEL_OV_ID) && document.getElementById(REEL_OV_ID).remove();
        clearInterval(_reelInterval); _reelInterval = null;
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 9 — SOCIAL MEDIA FEED BLOCKER
  //  Same mechanic as the YouTube feed blocker: hide just the feed's own
  //  content container and drop a card in its place, leaving the site's
  //  own header/sidebar/nav untouched — profile, groups, messages, search
  //  etc. all keep working normally, because only the feed region itself
  //  is ever touched.
  // ════════════════════════════════════════════════════════════
  function isFeedPage() {
    var p = location.pathname;
    // Only the home/discovery feed itself — never profiles, groups, Watch,
    // individual videos, messages, marketplace, settings, etc.
    if (isFB)  return p === '/' || p === '' || p === '/home' || p === '/home/';
    if (isIG)  return p === '/' || p === '' || p.startsWith('/reels');
    if (isX)   return p === '/' || p === '' || p === '/home';
    if (isRed) return p === '/' || p === '' || /^\/r\/(all|popular)\/?$/.test(p);
    if (isTT)  return p === '/' || p === '';       // the "For You" feed only
    if (isLI)  return p === '/' || p === '' || p.startsWith('/feed');
    return false;
  }

  var SF_CARD_ID = 'zfg-sf-card';

  // Stable landmark-based selectors (ARIA roles/testids), tried in order,
  // with each platform's own content-column attribute as a last resort —
  // these change far less often than visual class names do.
  var SF_CONTAINER_SELS = {
    'facebook.com':  ['[role="feed"]'],
    'instagram.com': ['main[role="main"]'],
    'twitter.com':   ['[aria-label="Timeline: Your Home Timeline"]','[aria-label^="Timeline"]','[data-testid="primaryColumn"]'],
    'x.com':         ['[aria-label="Timeline: Your Home Timeline"]','[aria-label^="Timeline"]','[data-testid="primaryColumn"]'],
    'reddit.com':    ['shreddit-feed','[data-testid="home-feed"]','main'],
    'tiktok.com':    ['[data-e2e="recommend-list-item-list"]','main'],
    'linkedin.com':  ['.scaffold-finite-scroll__content','main']
  };

  var SF_QUOTES = [
    'Discipline is choosing between what you want now and what you want most.',
    'Great things never come from comfort zones.',
    'Stop consuming. Start creating.',
    'The pain of discipline is far less than the pain of regret.',
    'Your future self is watching you right now through memories.',
    'Success is the sum of small efforts, repeated day in and day out.'
  ];

  function ensureAnimStyle() {
    if (document.getElementById('zfg-anim-style')) return;
    var st = document.createElement('style');
    st.id = 'zfg-anim-style';
    st.textContent =
      '@keyframes zfgFadeSlide{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}' +
      '@keyframes zfgPopIn{0%{opacity:0;transform:scale(.95) translateY(8px)}100%{opacity:1;transform:scale(1) translateY(0)}}' +
      '@keyframes zfgPulseGlow{0%,100%{filter:drop-shadow(0 0 9px rgba(100,255,218,.45))}50%{filter:drop-shadow(0 0 20px rgba(100,255,218,.85))}}' +
      '@keyframes zfgDriftBg{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}' +
      '@keyframes zfgBarSheen{0%{background-position:-200% 0}100%{background-position:200% 0}}' +
      '@keyframes zfgDotPulse{0%,100%{box-shadow:0 0 5px #64ffda}50%{box-shadow:0 0 12px #64ffda}}' +
      '@keyframes zfgIdleTilt{0%,100%{transform:rotateX(0deg) rotateY(0deg)}25%{transform:rotateX(1.2deg) rotateY(-1.8deg)}75%{transform:rotateX(-1.2deg) rotateY(1.8deg)}}' +
      '@keyframes zfgIconFloat{0%,100%{transform:translateY(0) rotateY(0deg)}50%{transform:translateY(-5px) rotateY(14deg)}}' +
      '@keyframes zfgHaloPulse{0%,100%{opacity:.35;transform:translate(-50%,-50%) scale(1)}50%{opacity:.65;transform:translate(-50%,-50%) scale(1.15)}}';
    (document.head||document.documentElement).appendChild(st);
  }

  function getSFDomain() {
    var keys = Object.keys(SF_CONTAINER_SELS);
    for (var i=0;i<keys.length;i++) { if (HOST===keys[i]||HOST.endsWith('.'+keys[i])) return keys[i]; }
    return null;
  }

  // Finds a reference element to insert the card next to. No size check
  // here on purpose: once injectSFHideCSS() below has hidden the real
  // container, its own rendered height is 0 (display:none), so a height
  // check at this point would reject the very element we need.
  function findSFContainer() {
    var dom = getSFDomain();
    if (!dom) return null;
    var sels = SF_CONTAINER_SELS[dom];
    for (var i=0;i<sels.length;i++) {
      try { var e = document.querySelector(sels[i]); if (e) return e; } catch(x) {}
    }
    try {
      var posts = document.querySelectorAll('[role="article"]');
      if (posts.length >= 2) {
        var p = posts[0].parentElement;
        while (p && p.children.length < 2 && p.parentElement) p = p.parentElement;
        if (p) return p;
      }
    } catch(x) {}
    return null;
  }

  // Hides the feed via a persistent <style> rule instead of setting the
  // container's inline display:none. This is the fix for "the card
  // flashes for a second and then the feed is back": Facebook/Instagram/X
  // re-render their feed with React, and React's reconciliation was
  // resetting our inline style (and removing our inserted card) on every
  // re-render — which happens very frequently even on a "static" feed
  // (notification counts, live timestamps, websocket updates). A CSS rule
  // in our own <style> tag is invisible to React; it never touches it, so
  // it can't revert it, and it instantly covers brand-new elements the
  // next re-render creates too, since CSS selectors are live.
  var SF_HIDE_STYLE_ID = 'zfg-sf-hide-style';
  function injectSFHideCSS() {
    if (document.getElementById(SF_HIDE_STYLE_ID)) return;
    var dom = getSFDomain();
    if (!dom) return;
    var sels = SF_CONTAINER_SELS[dom];
    var css = sels.map(function(s){ return s + '{display:none!important}'; }).join('');
    var st = document.createElement('style');
    st.id = SF_HIDE_STYLE_ID;
    st.textContent = css;
    (document.head||document.documentElement).appendChild(st);
  }
  function removeSFHideCSS() {
    var st = document.getElementById(SF_HIDE_STYLE_ID);
    if (st) st.remove();
  }

  function buildSFCard() {
    var logo = logoSrc();
    var q = SF_QUOTES[Math.floor(Math.random()*SF_QUOTES.length)];
    ensureAnimStyle();

    // An inline card that takes the feed's own place in the page layout —
    // not a fullscreen overlay. Its own background drifts, giving it the
    // "alive, dynamic" feel the fixed cyan gradient used to lack.
    var card = el('div',[
      'width:100%','padding:40px 24px 30px','text-align:center','box-sizing:border-box',
      'background:linear-gradient(120deg,#0c2040,#071428,#0d2545,#081a33)',
      'background-size:300% 300%','animation:zfgPopIn .4s cubic-bezier(.2,.9,.3,1.2),zfgDriftBg 12s ease-in-out infinite',
      'border:1.5px solid rgba(100,255,218,.3)','border-radius:16px','margin-bottom:16px',
      'font-family:"Segoe UI",system-ui,sans-serif','position:relative','overflow:hidden',
      'perspective:900px','transform-style:preserve-3d','will-change:transform',
      'box-shadow:0 10px 32px rgba(0,0,0,.35)',
      'transition:box-shadow .25s,border-color .25s,transform .2s ease-out'
    ].map(function(s){return s+'!important';}).join(';'));
    card.id = SF_CARD_ID;

    card.onmousemove = function(e){
      var r = card.getBoundingClientRect();
      var px = (e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
      var rx=(0.5-py)*6, ry=(px-0.5)*6;
      card.style.setProperty('animation','zfgDriftBg 12s ease-in-out infinite','important');
      card.style.setProperty('transform','rotateX('+rx.toFixed(2)+'deg) rotateY('+ry.toFixed(2)+'deg)','important');
      card.style.setProperty('box-shadow','0 16px 44px rgba(0,0,0,.4),0 6px 26px rgba(100,255,218,.18)','important');
      card.style.setProperty('border-color','rgba(100,255,218,.5)','important');
    };
    card.onmouseleave = function(){
      card.style.setProperty('transform','rotateX(0deg) rotateY(0deg)','important');
      card.style.setProperty('box-shadow','0 10px 32px rgba(0,0,0,.35)','important');
      card.style.setProperty('border-color','rgba(100,255,218,.3)','important');
    };

    var accent = el('div','position:absolute!important;top:0!important;left:0!important;right:0!important;height:3px!important;background:linear-gradient(90deg,transparent,#64ffda,transparent)!important;background-size:200% 100%!important;animation:zfgBarSheen 2.6s linear infinite!important');
    card.appendChild(accent);

    var iconWrap = el('div','display:flex!important;flex-direction:column!important;align-items:center!important;animation:zfgIconFloat 3.2s ease-in-out infinite!important');
    if (logo) {
      var img=document.createElement('img'); img.src=logo;
      img.setAttribute('style','width:56px!important;height:56px!important;border-radius:13px!important;margin-bottom:10px!important;display:block!important;filter:drop-shadow(0 6px 14px rgba(0,0,0,.4))!important');
      img.onerror=function(){this.remove();};
      iconWrap.appendChild(img);
    }
    var ns='http://www.w3.org/2000/svg';
    var svg=document.createElementNS(ns,'svg');
    svg.setAttribute('width','46');svg.setAttribute('height','46');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');
    svg.setAttribute('style','display:block;margin-bottom:12px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.4))');
    function sa(tag,a){var e=document.createElementNS(ns,tag);Object.keys(a).forEach(function(k){e.setAttribute(k,a[k]);});svg.appendChild(e);}
    sa('rect',{x:'7',y:'2',width:'10',height:'20',rx:'2',stroke:'#64ffda','stroke-width':'1.4',fill:'none'});
    sa('line',{x1:'9',y1:'7',x2:'15',y2:'7',stroke:'#64ffda','stroke-width':'1.2','stroke-linecap':'round',opacity:'.7'});
    sa('line',{x1:'9',y1:'10',x2:'15',y2:'10',stroke:'#64ffda','stroke-width':'1.2','stroke-linecap':'round',opacity:'.7'});
    sa('line',{x1:'9',y1:'13',x2:'13',y2:'13',stroke:'#64ffda','stroke-width':'1.2','stroke-linecap':'round',opacity:'.7'});
    sa('line',{x1:'5',y1:'5',x2:'19',y2:'19',stroke:'#ff4d6a','stroke-width':'1.8','stroke-linecap':'round'});
    iconWrap.appendChild(svg);
    card.appendChild(iconWrap);

    card.appendChild(el('div','font-size:16px!important;font-weight:800!important;color:#64ffda!important;margin-bottom:8px!important','Your Feed is Blocked'));
    var desc=el('div','font-size:13px!important;color:#3a6080!important;line-height:1.75!important');
    desc.appendChild(document.createTextNode('by '));
    desc.appendChild(el('strong','color:#64ffda!important','Zen Focus & Guard'));
    desc.appendChild(document.createTextNode(' — profile, groups \u0026 messages still work. \uD83C\uDFAF'));
    card.appendChild(desc);
    card.appendChild(el('div','font-size:12.5px!important;font-style:italic!important;color:#7aafcc!important;padding:13px 18px!important;background:rgba(100,255,218,.05)!important;border:1px solid rgba(100,255,218,.1)!important;border-radius:10px!important;line-height:1.75!important;margin-top:15px!important;max-width:420px!important;margin-left:auto!important;margin-right:auto!important','\u201c'+q+'\u201d'));
    card.appendChild(el('div','font-size:9px!important;color:#1a3040!important;margin-top:14px!important','Zen Focus & Guard v7.0 \u00b7 by Yousuf Hasan'));
    return card;
  }

  function insertSFCard(container) {
    if (!container || !container.parentNode) return;
    var existing = document.getElementById(SF_CARD_ID);
    if (existing && existing.nextElementSibling === container) return; // already correctly placed
    if (existing) existing.remove();
    container.parentNode.insertBefore(buildSFCard(), container);
  }

  // Autoplaying feed videos must not keep playing audio behind a hidden
  // container. Scoped to that one container, not the whole document.
  function muteFeedVideos(container) {
    try {
      (container||document).querySelectorAll('video').forEach(function(v) {
        if (v.dataset.zfgSfMuted) return;
        v.dataset.zfgSfMuted = '1';
        v.dataset.zfgSfWasMuted = v.muted ? '1' : '0';
        v.dataset.zfgSfWasPaused = v.paused ? '1' : '0';
        v.muted = true;
        try { v.pause(); } catch(e) {}
      });
    } catch(e) {}
  }
  function unmuteFeedVideos() {
    try {
      document.querySelectorAll('video[data-zfg-sf-muted]').forEach(function(v) {
        v.muted = v.dataset.zfgSfWasMuted === '1';
        if (v.dataset.zfgSfWasPaused === '0') { try { v.play().catch(function(){}); } catch(e) {} }
        delete v.dataset.zfgSfMuted; delete v.dataset.zfgSfWasMuted; delete v.dataset.zfgSfWasPaused;
      });
    } catch(e) {}
  }

  function applySocialFeed() {
    try {
      if (!S.socialFeedBlocker || !isFeedPage()) {
        removeSFHideCSS();
        var ex = document.getElementById(SF_CARD_ID); if (ex) ex.remove();
        unmuteFeedVideos();
        return;
      }
      injectSFHideCSS();
      var c = findSFContainer();
      if (c) { insertSFCard(c); muteFeedVideos(c); }
      // Retry briefly in case the feed container wasn't rendered yet.
      [300,800,1800].forEach(function(t) {
        setTimeout(function() {
          if (!S.socialFeedBlocker||!isFeedPage()) return;
          injectSFHideCSS();
          var cc = findSFContainer();
          if (cc) { insertSFCard(cc); muteFeedVideos(cc); }
        }, t);
      });
    } catch(e) {}
  }

  var _sfObserver = null;

  function watchFeed() {
    if (!isSocial) return;
    if (_sfObserver) _sfObserver.disconnect();
    var deb = null;
    _sfObserver = new MutationObserver(function() {
      clearTimeout(deb);
      deb = setTimeout(function() {
        if (!S.socialFeedBlocker||!isFeedPage()) return;
        injectSFHideCSS();
        var c = findSFContainer();
        if (c) { insertSFCard(c); muteFeedVideos(c); }
      }, 250);
    });
    if (document.body) _sfObserver.observe(document.body,{childList:true,subtree:true});

    setInterval(function() {
      try {
        if (!S.socialFeedBlocker||!isFeedPage()) return;
        injectSFHideCSS();
        var c = findSFContainer();
        if (c) { insertSFCard(c); muteFeedVideos(c); }
      } catch(e) {}
    }, 1500);
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 10 — CYBER SHIELD
  // ════════════════════════════════════════════════════════════
  var _cyberDone = false;
  function runCyberShield() {
    try {
      if (!S.cyberShield || _cyberDone) return;
      _cyberDone = true;
      var alertCount = 0;
      var origAlert = window.alert.bind(window);
      window.alert = function(m) {
        alertCount++;
        setTimeout(function() { alertCount = Math.max(0, alertCount-1); }, 3000);
        if (alertCount > 2) return;
        var msg = String(m||'').toLowerCase();
        var fakeKw = ['virus detected','your computer','microsoft support','apple support','call immediately'];
        if (fakeKw.some(function(k){return msg.includes(k);})) return;
        origAlert(m);
      };
      // Popunder/redirect-hijack blocker. The classic trick: attach a click
      // listener anywhere on the page (capture phase, so it runs before the
      // page's own handler) and call window.open() from inside it — which
      // passes Chrome's native "was this a real gesture" check, since it
      // technically runs during a genuine click, just not the one the
      // person meant to trigger. A plain rate limit (what this used to be)
      // doesn't stop a SINGLE popunder, which is all these sites need.
      var _lastTrustedGesture = 0;
      ['click','mousedown','keydown'].forEach(function(evt) {
        document.addEventListener(evt, function(e) {
          if (e.isTrusted) _lastTrustedGesture = Date.now();
        }, true);
      });
      var popCount = 0;
      var origOpen = window.open;
      window.open = function(url) {
        // 3s, not a tight window: a legitimate payment/3-D-Secure popup
        // often fires after an async API call the click only started.
        var withinGesture = (Date.now() - _lastTrustedGesture) < 3000;
        var sameOrigin = false;
        try { sameOrigin = url && new URL(url, location.href).origin === location.origin; } catch(x) {}
        if (!withinGesture && !sameOrigin) return null; // the actual popunder fix
        popCount++;
        setTimeout(function() { popCount = Math.max(0, popCount-1); }, 4000);
        if (popCount > 1) return null; // defense in depth: cap rapid-fire opens too
        return origOpen.apply(window, arguments);
      };
      // Deliberately NOT also guarding location.assign/replace for the
      // whole page: legitimate payment/OAuth/SSO flows very often redirect
      // the top window well after the triggering click (once an async API
      // call resolves), with no fresh gesture at that moment — the same
      // category of breakage the VPN fingerprint shields caused earlier.
      // window.open() popunders are a narrower, safer target.
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 11 — DOWNLOAD GUARD
  // ════════════════════════════════════════════════════════════
  function runDownloadGuard() {
    try {
      if (!S.downloadGuard) return;
      var sels = 'a[download],a[href$=".exe"],a[href$=".bat"],a[href$=".msi"],a[href$=".apk"],a[href$=".zip"]';
      document.querySelectorAll(sels).forEach(function(a) {
        if (a.dataset.zfgG) return;
        a.dataset.zfgG = '1';
        a.addEventListener('click', function(e) {
          e.preventDefault();
          if (confirm('[Zen Guard] Download: ' + this.href.slice(0,60) + '?')) {
            var l = document.createElement('a'); l.href = this.href;
            l.download = this.getAttribute('download') || '';
            document.body.appendChild(l); l.click(); document.body.removeChild(l);
          }
        });
      });
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 12 — PRIVACY GUARD
  // ════════════════════════════════════════════════════════════
  var _privDone = false;
  function runPrivacyGuard() {
    try {
      if (!S.privacyGuard || _privDone) return;
      _privDone = true;
      if (navigator.geolocation) {
        var og = navigator.geolocation.getCurrentPosition.bind(navigator.geolocation);
        navigator.geolocation.getCurrentPosition = function(ok, err, o) {
          if (confirm('[Zen Guard] Allow location access?')) og(ok, err, o);
          else if (err) err({code:1, message:'Denied by ZFG'});
        };
      }
    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  FEATURE 13 — VPN / privacy shields.
  //  Deliberately conservative: canvas noise, audio noise, timezone spoof,
  //  WebGL debug-info blocking, UA-client-hints spoofing, and screen
  //  resolution spoofing were all removed. Each one makes the browser's
  //  fingerprint internally INCONSISTENT (e.g. timezone vs IP geolocation,
  //  or different canvas output on repeated calls to the same canvas),
  //  which is exactly the pattern reCAPTCHA/hCaptcha and bank fraud
  //  detection look for — almost certainly why logins, captchas and
  //  transactions were failing. What's left is safe, static, and doesn't
  //  create mismatches with the rest of the browser's real fingerprint.
  // ════════════════════════════════════════════════════════════
  var _vp = {};
  function applyVPN() {
    if (!S.vpnMode) return;

    // 1. WebRTC IP leak block
    if (!_vp.rtc) { _vp.rtc=true; try {
      var O = window.RTCPeerConnection;
      if (O && !O.__zp) {
        var W = function(c,x){return new O(c?Object.assign({},c,{iceServers:[]}):{iceServers:[]},x);};
        W.prototype=O.prototype; W.__proto__=O; W.__zp=true;
        try{window.RTCPeerConnection=W;}catch(x){}
      }
    }catch(e){} }

    // 3. Hardware spoof
    if (!_vp.hw) { _vp.hw=true; try {
      Object.defineProperty(navigator,'hardwareConcurrency',{get:function(){return 4;},configurable:true});
    }catch(e){} }

    // 4. Battery block
    if (!_vp.bat) { _vp.bat=true; try {
      if (navigator.getBattery) navigator.getBattery=function(){return Promise.reject(new Error('Blocked'));};
    }catch(e){} }

    // 5. Beacon block (analytics only, not video/media)
    if (!_vp.beacon) { _vp.beacon=true; try {
      if (navigator.sendBeacon && !navigator.sendBeacon.__zp) {
        var oSB = navigator.sendBeacon.bind(navigator);
        navigator.sendBeacon = function(url, d) {
          var u = String(url).toLowerCase();
          if (['analytics','tracking','beacon','pixel','collect','telemetry'].some(function(k){return u.includes(k);})) return true;
          return oSB(url, d);
        };
        navigator.sendBeacon.__zp = true;
      }
    }catch(e){} }

    // 8. Clipboard read protection
    if (!_vp.clip) { _vp.clip=true; try {
      if (navigator.clipboard && navigator.clipboard.readText && !navigator.clipboard.readText.__zp) {
        var oRT = navigator.clipboard.readText.bind(navigator.clipboard);
        navigator.clipboard.readText = function() {
          return confirm('[Zen Guard] This page wants to read your clipboard. Allow?')
            ? oRT() : Promise.reject(new DOMException('Blocked','NotAllowedError'));
        };
        navigator.clipboard.readText.__zp = true;
      }
    }catch(e){} }

    // 9. Font block
    if (!_vp.font) { _vp.font=true; try {
      if (document.fonts && document.fonts.check && !document.fonts.check.__zp) {
        document.fonts.check=function(){return true;};
        document.fonts.check.__zp=true;
      }
    }catch(e){} }

    // 10. Network info spoof
    if (!_vp.conn) { _vp.conn=true; try {
      if ('connection' in navigator) {
        Object.defineProperty(navigator,'connection',{
          get:function(){return{rtt:50,downlink:10,effectiveType:'4g',saveData:false};},
          configurable:true
        });
      }
    }catch(e){} }

    // 11. Plugin spoof
    if (!_vp.plug) { _vp.plug=true; try {
      Object.defineProperty(navigator,'plugins',{get:function(){return{length:0,item:function(){return null;},namedItem:function(){return null;}};},configurable:true});
    }catch(e){} }

    // Device memory + Do Not Track consistency
    if (!_vp.mem) { _vp.mem=true; try {
      if ('deviceMemory' in navigator) Object.defineProperty(navigator,'deviceMemory',{get:function(){return 8;},configurable:true});
      Object.defineProperty(navigator,'doNotTrack',{get:function(){return '1';},configurable:true});
    }catch(e){} }
  }

  // ── Storage change listener: instant toggle even on pre-loaded tabs ───────
  // This fires whenever popup saves settings, even if the sendMessage
  // failed because the content script wasn't running when the tab was opened.
  chrome.storage.onChanged.addListener(function(changes, area) {
    try {
      if (area !== 'local' || !changes.settings) return;
      var newS = changes.settings.newValue;
      if (!newS) return;
      var changed = [];
      Object.keys(newS).forEach(function(k) {
        if (S[k] !== newS[k]) { S[k] = newS[k]; changed.push(k); }
      });
      if (changed.length === 0) return;
      if (['ytShortsBlocker','notificationBlock','videoResEnhancer','adultBlocker'].some(function(k){return changed.indexOf(k)>=0;})) cacheSettings();
      sendBridge();
      changed.forEach(function(key) {
        try {
          switch(key) {
            case 'colorEnhancer': case 'videoQualityLevel': applyVideoFilter(); break;
            case 'globalAdBlocker': applyAdBlocker(); break;
            case 'nsfwFilter': applyNSFW(); break;
            case 'adultBlocker': applyAdultBlock(); break;
            case 'notificationBlock': applyNotifBlock(); break;
            case 'reelsBlocker': applyReels(); break;
            case 'socialFeedBlocker': applySocialFeed(); break;
            case 'ytFeedBlocker': case 'ytShortsBlocker': case 'ytCommentBlocker':
              handleYT(); injectYTFeedOverlay(); break;
            case 'motivationCard':
              if (!S.motivationCard) { var m=document.getElementById('zfg-motiv-host'); if(m)m.remove(); _motivDone=false; }
              else { _motivDone=false; injectMotivationCard(); }
              break;
            case 'cyberShield': _cyberDone=false; runCyberShield(); break;
            case 'downloadGuard': runDownloadGuard(); break;
            case 'privacyGuard': _privDone=false; runPrivacyGuard(); break;
            case 'vpnMode': if(S.vpnMode)_vp={}; applyVPN(); break;
        case 'speedBoost': applySpeedBoost(); break;
            case 'pomodoroEndTime': case 'pomodoroPaused': case 'pomodoroRemaining':
            case 'pomodoroEnabled': case 'pomodoroFullscreen': case 'pomodoroSound':
              try { renderPomo(); } catch(e3) {}
              break;
            case 'pomodoroAlarmPlaying':
              // Lets the popup's Stop-Sound button (or another tab) silence
              // whichever tab is actually playing the alarm right now.
              try { if (!S.pomodoroAlarmPlaying && _pomoAlarmIsPlaying) stopPomoAlarm(); } catch(e3) {}
              break;
          }
        } catch(e2) {}
      });
    } catch(e) {}
  });


  // ════════════════════════════════════════════════════════════
  //  NETWORK SPEED BOOST
  //  Improves perceived and real page load speed by:
  //  1. Blocking tracker/ad requests (ad blocker already helps)
  //  2. Preconnecting to the page's own main origin + common CDNs
  //  3. Promoting above-fold images to high fetch priority
  //  4. Lazy-loading out-of-viewport images (reduces initial load)
  //  5. Removing auto-redirect meta-refresh abuse
  // ════════════════════════════════════════════════════════════
  function applySpeedBoost() {
    try {
      if (!S.speedBoost || !document.head) return;

      // ── 1. Preconnect to origin + major CDNs ──────────────────
      var preconnects = [
        location.origin,
        'https://fonts.gstatic.com','https://fonts.googleapis.com',
        'https://cdn.jsdelivr.net','https://cdnjs.cloudflare.com',
        'https://ajax.googleapis.com','https://unpkg.com',
      ];
      preconnects.forEach(function(cdn) {
        if (!document.querySelector('link[rel="preconnect"][href="'+cdn+'"]')) {
          var l=document.createElement('link');
          l.rel='preconnect'; l.href=cdn; l.crossOrigin='anonymous';
          document.head.appendChild(l);
        }
      });

      // ── 2. Make 3rd-party render-blocking scripts async ────────
      // Prevents external scripts from blocking page rendering
      try {
        document.querySelectorAll('script[src]').forEach(function(s) {
          var src = s.src || '';
          if (!src) return;
          // Only convert cross-origin scripts (not same-site)
          try {
            var u = new URL(src);
            if (u.origin !== location.origin && !s.async && !s.defer && !s.dataset.zfgA) {
              s.dataset.zfgA = '1';
              s.defer = true;
            }
          } catch(x) {}
        });
      } catch(x) {}

      // ── 3. Lazy-load off-screen images, high-priority above-fold ──
      try {
        var vh = window.innerHeight;
        document.querySelectorAll('img').forEach(function(img) {
          if (img.dataset.zfgI) return;
          img.dataset.zfgI = '1';
          try {
            var rect = img.getBoundingClientRect();
            if (rect.top >= 0 && rect.top < vh) {
              img.setAttribute('fetchpriority','high');
              img.setAttribute('decoding','async');
            } else if (!img.complete && rect.top > vh * 2) {
              img.setAttribute('loading','lazy');
            }
          } catch(x) {}
        });
      } catch(x) {}

      // ── 4. Load lazy-loaded images now if in viewport ──────────
      // Fixes sites that lazily load images with data-src
      try {
        var lazyImgs = document.querySelectorAll('img[data-src]:not([src]),img[data-lazy-src]:not([src])');
        lazyImgs.forEach(function(img) {
          try {
            var rect = img.getBoundingClientRect();
            if (rect.top < window.innerHeight * 2) {
              img.src = img.dataset.src || img.dataset.lazySrc || '';
            }
          } catch(x) {}
        });
      } catch(x) {}

      // ── 5. Remove 1×1 tracking pixels ─────────────────────────
      try {
        var pixelSelectors = [
          'img[width="1"][height="1"]','img[width="0"][height="0"]',
          'img[style*="width:1px"]','img[style*="width: 1px"]',
        ];
        document.querySelectorAll(pixelSelectors.join(',')).forEach(function(img) {
          var src = (img.src||'').toLowerCase();
          var trackerKw = ['pixel','beacon','track','collect','analytics','spy',
            'counter','ping','impression','view','hitbox','omniture'];
          if (trackerKw.some(function(t){return src.includes(t);})) img.remove();
        });
      } catch(x) {}

      // ── 6. Strip tracking params from all links ─────────────────
      try {
        var trackParams = ['utm_source','utm_medium','utm_campaign','utm_term',
          'utm_content','fbclid','gclid','msclkid','mc_eid','yclid',
          '_ga','_gl','ref','source','affiliate_id'];
        document.querySelectorAll('a[href]').forEach(function(a) {
          try {
            var u = new URL(a.href);
            var changed = false;
            trackParams.forEach(function(p){
              if (u.searchParams.has(p)) { u.searchParams.delete(p); changed=true; }
            });
            if (changed) a.href = u.toString();
          } catch(x) {}
        });
      } catch(x) {}

      // ── 7. Unwrap redirect links (Google /url?q=, etc.) ─────────
      try {
        document.querySelectorAll('a[href*="/url?"],a[href*="redirect?"],a[href*="?url="]').forEach(function(a) {
          try {
            var u=new URL(a.href);
            var real=u.searchParams.get('q')||u.searchParams.get('url')||u.searchParams.get('u');
            if(real&&real.startsWith('http')) a.href=real;
          } catch(x) {}
        });
      } catch(x) {}

      // ── 8. Remove abusive meta-refresh redirects ─────────────────
      try {
        document.querySelectorAll('meta[http-equiv="refresh"]').forEach(function(m) {
          var sec=parseFloat((m.getAttribute('content')||'').split(';')[0]);
          if(!isNaN(sec)&&sec<2) m.remove();
        });
      } catch(x) {}

      // ── 9. Prefetch next likely navigation targets ────────────────
      // Find links in main nav and prefetch them
      try {
        var navLinks = document.querySelectorAll('nav a[href],header a[href],[role="navigation"] a[href]');
        var prefetched = 0;
        navLinks.forEach(function(a) {
          if (prefetched >= 5) return; // Limit to 5 prefetches
          try {
            var u = new URL(a.href);
            if (u.origin === location.origin && u.pathname !== location.pathname) {
              if (!document.querySelector('link[rel="prefetch"][href="'+a.href+'"]')) {
                var l=document.createElement('link');
                l.rel='prefetch'; l.href=a.href;
                document.head.appendChild(l);
                prefetched++;
              }
            }
          } catch(x) {}
        });
      } catch(x) {}

    } catch(e) {}
  }

  // ════════════════════════════════════════════════════════════
  //  APPLY ALL — every feature in try-catch
  // ════════════════════════════════════════════════════════════
  function applyAll() {
    try { applyVideoFilter();    } catch(e) {}
    try { applyAdBlocker();      } catch(e) {}
    try { applyNSFW();           } catch(e) {}
    try { applyAdultBlock();     } catch(e) {}
    try { applyNotifBlock();     } catch(e) {}
    try { applyReels();          } catch(e) {}
    try { applySocialFeed();     } catch(e) {}
    try { if (isYT) { handleYT(); injectYTFeedOverlay(); } } catch(e) {}
    try { runCyberShield();      } catch(e) {}
    try { runDownloadGuard();    } catch(e) {}
    try { runPrivacyGuard();     } catch(e) {}
    try { applyVPN();            } catch(e) {}
    try { applySpeedBoost();     } catch(e) {}

  }

  // ════════════════════════════════════════════════════════════
  //  SPA NAVIGATION WATCHER
  // ════════════════════════════════════════════════════════════
  function sendBridge() {
    try {
      window.dispatchEvent(new CustomEvent('__ZFG_SETTINGS__', {
        detail: {ytShortsBlocker:S.ytShortsBlocker, videoResEnhancer:S.videoResEnhancer}
      }));
    } catch(e) {}
  }

  function watchNav() {
    var lastUrl = location.href;

    var onNav = function() {
      _motivDone = false;
      try { applyAll(); } catch(e) {}
      if (isYT && (location.pathname==='/'||location.pathname==='')) {
        setTimeout(injectMotivationCard, 500);
        setTimeout(injectMotivationCard, 1500);
      }
      setTimeout(function(){try{handleYT();injectYTFeedOverlay();}catch(e){}}, 800);
    };

    window.addEventListener('yt-navigate-finish', onNav);

    ['pushState','replaceState'].forEach(function(fn) {
      var orig = history[fn];
      history[fn] = function() {
        var r = orig.apply(history, arguments);
        if (location.href !== lastUrl) { lastUrl=location.href; setTimeout(onNav,300); }
        return r;
      };
    });

    window.addEventListener('popstate', function() {
      lastUrl = location.href; setTimeout(onNav, 300);
    });

    setInterval(function() {
      if (location.href !== lastUrl) { lastUrl=location.href; onNav(); }
    }, 800);

    // Video filter on new elements — debounced to a single pass per burst
    // instead of re-scanning the whole document for every node a heavy
    // feed (Facebook/Reddit/etc.) inserts, which was the main source of
    // the extension feeling slow on content-churning sites.
    var vfTimer = null;
    new MutationObserver(function(muts) {
      if (!S.colorEnhancer) return; // feature off — skip the work entirely
      for (var i=0;i<muts.length;i++) {
        if (muts[i].addedNodes.length) {
          clearTimeout(vfTimer);
          vfTimer = setTimeout(applyVideoFilter, 250);
          return;
        }
      }
    }).observe(document.documentElement, {childList:true, subtree:true});
  }

  // ════════════════════════════════════════════════════════════
  //  REAL-TIME SETTINGS FROM POPUP (instant toggle)
  // ════════════════════════════════════════════════════════════
  chrome.runtime.onMessage.addListener(function(msg) {
    if (msg && msg.type === 'POMODORO_DONE') { try { pomoNoteEndTime(); triggerPomoCompletion(); renderPomo(); } catch(e) {} return; }
    if (!msg || msg.type !== 'SETTING_CHANGED') return;
    S[msg.key] = msg.value;
    if (['ytShortsBlocker','notificationBlock','videoResEnhancer','adultBlocker'].includes(msg.key)) cacheSettings();
    sendBridge();
    if (msg.key==='cyberShield') _cyberDone=false;
    if (msg.key==='privacyGuard') _privDone=false;
    if (msg.key==='vpnMode' && msg.value) _vp={};
    // Apply the changed feature immediately
    try {
      switch(msg.key) {
        case 'colorEnhancer': case 'videoQualityLevel': applyVideoFilter(); break;
        case 'globalAdBlocker': applyAdBlocker(); break;
        case 'nsfwFilter': applyNSFW(); break;
        case 'adultBlocker': applyAdultBlock(); break;
        case 'notificationBlock': applyNotifBlock(); break;
        case 'reelsBlocker': applyReels(); break;
        case 'socialFeedBlocker': applySocialFeed(); break;
        case 'ytFeedBlocker': case 'ytShortsBlocker': case 'ytCommentBlocker':
          handleYT(); injectYTFeedOverlay(); break;
        case 'motivationCard':
          if (!msg.value) { var m=document.getElementById('zfg-motiv-host'); if(m)m.remove(); _motivDone=false; }
          else { _motivDone=false; injectMotivationCard(); }
          break;
        case 'cyberShield': runCyberShield(); break;
        case 'downloadGuard': runDownloadGuard(); break;
        case 'privacyGuard': runPrivacyGuard(); break;
        case 'vpnMode': applyVPN(); break;
        case 'pomodoroEnabled': case 'pomodoroFullscreen': case 'pomodoroTickSound':
          try { renderPomo(); } catch(e3) {}
          break;
        default: applyAll();
      }
    } catch(e) {}
  });

  // ════════════════════════════════════════════════════════════
  //  FEATURE — POMODORO TIMER
  //  Runs on every page: a small draggable countdown widget by default,
  //  or a full-screen focus view if the person turns that on. State lives
  //  in chrome.storage (timestamp-based), so every tab/popup computes the
  //  same remaining time independently — no drift, no reliance on this
  //  tab staying open.
  // ════════════════════════════════════════════════════════════
  var POMO_WIDGET_ID = 'zfg-pomo-widget', POMO_FS_ID = 'zfg-pomo-fullscreen';
  var _pomoTickInterval = null;
  // Tracked separately from S.pomodoroEndTime on purpose: the background's
  // alarm handler zeroes S.pomodoroEndTime in storage the instant the timer
  // completes, and that change can reach this tab (via chrome.storage.onChanged)
  // before the local 1s tick notices rem<=0 — which used to mean the
  // completion sound silently lost that race and never played (only the
  // chrome.notifications popup, which the background fires unconditionally,
  // showed up). _pomoLocalEndTime is this tab's own memory of the end time,
  // untouched by that external zeroing, so completion detection here never
  // races against it.
  var _pomoLocalEndTime = 0;
  var _pomoCompletionFired = 0; // the end-time we've already played the sound for

  function pomoPad2(n) { return (n<10?'0':'')+n; }

  function pomoNoteEndTime() {
    if (S.pomodoroEndTime > 0) {
      if (S.pomodoroEndTime !== _pomoLocalEndTime) _pomoLocalEndTime = S.pomodoroEndTime;
      return;
    }
    // S.pomodoroEndTime just became 0 — that happens for two very
    // different reasons, and they need opposite handling:
    //  (a) the person explicitly paused/reset — _pomoLocalEndTime must be
    //      cleared immediately, or the widget/fullscreen/tick keep running
    //      off the stale local value and never notice the pause.
    //  (b) the background's alarm fired at natural completion and zeroed
    //      storage — _pomoLocalEndTime must NOT be cleared yet, or the
    //      completion sound never gets to fire.
    // Tell them apart by whether the stale local end time is actually near
    // "now" (natural completion) or still well in the future (an explicit
    // pause/reset that cut the countdown short).
    var naturallyDone = _pomoLocalEndTime > 0 && Date.now() >= _pomoLocalEndTime - 1500;
    if (!naturallyDone) _pomoLocalEndTime = 0;
  }

  function pomoRemainingSeconds() {
    if (_pomoLocalEndTime > 0) return Math.max(0, Math.round((_pomoLocalEndTime - Date.now())/1000));
    if (S.pomodoroEndTime > 0) return Math.max(0, Math.round((S.pomodoroEndTime - Date.now())/1000));
    if (S.pomodoroPaused) return S.pomodoroRemaining || 0;
    return 0;
  }
  function pomoFormat(sec) {
    var h=Math.floor(sec/3600), m=Math.floor((sec%3600)/60), s=sec%60;
    return pomoPad2(h)+':'+pomoPad2(m)+':'+pomoPad2(s);
  }

  // ── Sound: real audio files for tick + alarm (from sounds.js), with
  // synthesized tones kept as alternate completion-sound choices.
  var _pomoActx = null;
  function pomoCtx() {
    try { if (!_pomoActx) _pomoActx = new (window.AudioContext||window.webkitAudioContext)(); return _pomoActx; } catch(e) { return null; }
  }
  function pomoTone(freq, startAt, dur, vol, type) {
    var ctx = pomoCtx(); if (!ctx) return;
    try {
      var osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = type || 'sine'; osc.frequency.value = freq;
      osc.connect(gain); gain.connect(ctx.destination);
      var t0 = ctx.currentTime + startAt;
      gain.gain.setValueAtTime(0, t0);
      gain.gain.linearRampToValueAtTime(vol, t0 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      osc.start(t0); osc.stop(t0 + dur + 0.05);
    } catch(e) {}
  }

  // ── Tick: the user's own ticking-clock clip, looped continuously while
  // the timer runs (not a per-second blip) — much louder/more natural.
  var _pomoTickAudio = null;
  function pomoTickSrc() { try { return (window.__ZFG_SOUNDS__||{}).tick || ''; } catch(e) { return ''; } }
  function startPomoTick() {
    if (!S.pomodoroTickSound) return;
    var src = pomoTickSrc();
    if (!src) return; // sounds.js didn't load — fail silently, nothing else breaks
    if (_pomoTickAudio && !_pomoTickAudio.paused) return; // already looping
    try {
      if (!_pomoTickAudio) { _pomoTickAudio = new Audio(src); _pomoTickAudio.loop = true; }
      _pomoTickAudio.volume = 1.0;
      _pomoTickAudio.currentTime = 0;
      _pomoTickAudio.play().catch(function(){});
    } catch(e) {}
  }
  function stopPomoTick() {
    if (_pomoTickAudio) { try { _pomoTickAudio.pause(); _pomoTickAudio.currentTime = 0; } catch(e) {} }
  }

  // ── Completion/alarm: plays for a configurable duration (default 30s,
  // looping the clip to fill it), with an explicit Stop control.
  var _pomoAlarmAudio = null, _pomoAlarmTimeout = null;
  var _pomoAlarmIsPlaying = false; // drives the Stop-Sound button's visibility

  function pomoSetAlarmPlaying(on) {
    _pomoAlarmIsPlaying = on;
    try {
      chrome.storage.local.get('settings', function(d) {
        var s = Object.assign({}, d && d.settings, { pomodoroAlarmPlaying: on });
        chrome.storage.local.set({ settings: s });
      });
    } catch(e) {}
  }

  function stopPomoAlarm() {
    if (_pomoAlarmTimeout) { clearTimeout(_pomoAlarmTimeout); _pomoAlarmTimeout = null; }
    if (_pomoAlarmAudio) { try { _pomoAlarmAudio.pause(); _pomoAlarmAudio.currentTime = 0; } catch(e) {} }
    pomoSetAlarmPlaying(false);
    renderPomo();
  }

  function playPomoCompletion(kind) {
    stopPomoTick();
    var durationMs = Math.max(1, S.pomodoroAlarmDuration||30) * 1000;

    if (kind === 'soft') {
      pomoTone(523.25, 0,   1.1, 0.22, 'sine'); pomoTone(659.25,.12,1.0,0.18,'sine'); pomoTone(783.99,.24,1.0,0.16,'sine');
    } else if (kind === 'powerful') {
      pomoTone(196.00, 0, 1.4, 0.30,'triangle'); pomoTone(293.66,.05,1.3,0.26,'triangle');
      pomoTone(392.00,.10,1.2,0.22,'triangle'); pomoTone(587.33,.16,1.0,0.18,'sine');
    } else if (kind === 'chime') {
      pomoTone(587.33, 0, .9, 0.22,'sine'); pomoTone(739.99,.10,.9,0.22,'sine');
      pomoTone(880.00,.20,1.0,0.24,'sine'); pomoTone(1174.66,.32,1.1,0.18,'sine');
    } else {
      // 'alarm' (default) — the user's own alarm-clock clip, looped to
      // fill the configured duration, stoppable early.
      var src = (function(){ try { return (window.__ZFG_SOUNDS__||{}).alarm || ''; } catch(e) { return ''; } })();
      if (!src) return;
      try {
        if (!_pomoAlarmAudio) _pomoAlarmAudio = new Audio(src);
        _pomoAlarmAudio.loop = true;
        _pomoAlarmAudio.volume = 1.0;
        _pomoAlarmAudio.currentTime = 0;
        _pomoAlarmAudio.play().catch(function(){});
        pomoSetAlarmPlaying(true);
        if (_pomoAlarmTimeout) clearTimeout(_pomoAlarmTimeout);
        _pomoAlarmTimeout = setTimeout(stopPomoAlarm, durationMs);
      } catch(e) {}
    }
  }

  // ── Draggable floating widget ─────────────────────────────────────
  function pomoLoadPos() {
    try { return JSON.parse(localStorage.getItem('__zfg_pomo_pos__')||'null'); } catch(e) { return null; }
  }
  function pomoSavePos(p) { try { localStorage.setItem('__zfg_pomo_pos__', JSON.stringify(p)); } catch(e) {} }

  function buildPomoWidget() {
    ensureAnimStyle();
    var pos = pomoLoadPos();
    var w = el('div',[
      'all:initial','position:fixed','z-index:2147483646',
      pos ? ('top:'+pos.top+'px!important;left:'+pos.left+'px!important') : 'bottom:24px!important;right:24px!important',
      'background:linear-gradient(120deg,#0c2040,#071428,#0d2545)','background-size:300% 300%',
      'animation:zfgDriftBg 13s ease-in-out infinite',
      'border:1.5px solid rgba(100,255,218,.35)','border-radius:14px',
      'padding:10px 14px','display:flex','align-items:center','gap:10px',
      'font-family:"Segoe UI",system-ui,sans-serif','cursor:grab','user-select:none',
      'box-shadow:0 10px 28px rgba(0,0,0,.45)'
    ].map(function(s){return s+'!important';}).join(';'));
    w.id = POMO_WIDGET_ID;

    var dot = el('div','width:7px!important;height:7px!important;border-radius:50%!important;background:#64ffda!important;box-shadow:0 0 6px #64ffda!important;flex-shrink:0!important;animation:zfgDotPulse 1.8s ease-in-out infinite!important');
    var txt = el('span','font-size:17px!important;font-weight:800!important;color:#64ffda!important;font-family:monospace!important;letter-spacing:1px!important;min-width:76px!important;text-align:center!important');
    txt.id = POMO_WIDGET_ID+'-txt';
    var exp = el('button','all:unset!important;cursor:pointer!important;color:#7aafcc!important;font-size:13px!important;padding:2px 5px!important;border-radius:6px!important;box-sizing:border-box!important');
    exp.textContent = '\u26F6';
    exp.title = 'Full screen';
    exp.onclick = function(e){ e.stopPropagation(); buildPomoFullscreen(); };
    var cls = el('button','all:unset!important;cursor:pointer!important;color:#4a6478!important;font-size:12px!important;padding:2px 5px!important;border-radius:6px!important;box-sizing:border-box!important');
    cls.textContent = '\u2715';
    cls.title = 'Hide (timer keeps running)';
    cls.onclick = function(e){ e.stopPropagation(); w.style.setProperty('display','none','important'); };

    // Only visible while the completion alarm is actually sounding.
    var stopBtn = el('button','all:unset!important;display:none!important;align-items:center!important;gap:4px!important;cursor:pointer!important;color:#ff8a8a!important;background:rgba(255,80,80,.12)!important;border:1px solid rgba(255,80,80,.35)!important;border-radius:7px!important;padding:3px 8px!important;font-size:11px!important;font-weight:700!important;box-sizing:border-box!important');
    stopBtn.id = POMO_WIDGET_ID+'-stop';
    stopBtn.textContent = '\u{1F507} Stop';
    stopBtn.onclick = function(e){ e.stopPropagation(); stopPomoAlarm(); };

    w.appendChild(dot); w.appendChild(txt); w.appendChild(stopBtn); w.appendChild(exp); w.appendChild(cls);

    // Drag
    var dragging = false, sx=0, sy=0, ox=0, oy=0;
    w.addEventListener('mousedown', function(e) {
      if (e.target === exp || e.target === cls) return;
      dragging = true; w.style.setProperty('cursor','grabbing','important');
      var r = w.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
      w.style.setProperty('right','auto','important'); w.style.setProperty('bottom','auto','important');
      e.preventDefault();
    });
    document.addEventListener('mousemove', function(e) {
      if (!dragging) return;
      var nx = Math.max(4, Math.min(window.innerWidth-60, ox + (e.clientX-sx)));
      var ny = Math.max(4, Math.min(window.innerHeight-40, oy + (e.clientY-sy)));
      w.style.setProperty('left', nx+'px', 'important');
      w.style.setProperty('top', ny+'px', 'important');
    });
    document.addEventListener('mouseup', function() {
      if (!dragging) return;
      dragging = false; w.style.setProperty('cursor','grab','important');
      var r = w.getBoundingClientRect();
      pomoSavePos({top:r.top, left:r.left});
    });

    document.documentElement.appendChild(w);
    return w;
  }

  function buildPomoFullscreen() {
    if (document.getElementById(POMO_FS_ID)) return;
    ensureAnimStyle();
    var widget = document.getElementById(POMO_WIDGET_ID);
    if (widget) widget.style.setProperty('display','none','important');

    var ov = el('div',[
      'all:initial','position:fixed','inset:0','width:100vw','height:100vh',
      'box-sizing:border-box','display:flex','flex-direction:column',
      'align-items:center','justify-content:center','z-index:2147483647',
      'perspective:1400px',
      'background:linear-gradient(120deg,#0b1a30,#050d1c,#0b1f38,#081526)',
      'background-size:300% 300%','animation:zfgFadeSlide .3s ease-out,zfgDriftBg 14s ease-in-out infinite',
      'font-family:"Segoe UI",system-ui,sans-serif','text-align:center'
    ].map(function(s){return s+'!important';}).join(';'));
    ov.id = POMO_FS_ID;

    var halo = el('div','position:absolute!important;top:50%!important;left:50%!important;width:420px!important;height:420px!important;border-radius:50%!important;background:radial-gradient(circle,rgba(100,255,218,.2),transparent 70%)!important;filter:blur(20px)!important;pointer-events:none!important;animation:zfgHaloPulse 3.4s ease-in-out infinite!important');
    ov.appendChild(halo);

    var dot = el('div','width:8px!important;height:8px!important;border-radius:50%!important;background:#64ffda!important;box-shadow:0 0 8px #64ffda!important;margin:0 auto 14px!important;animation:zfgDotPulse 1.8s ease-in-out infinite!important;position:relative!important;z-index:1!important');
    ov.appendChild(dot);

    var big = el('div','font-size:88px!important;font-weight:900!important;color:#64ffda!important;font-family:monospace!important;letter-spacing:4px!important;text-shadow:0 0 40px rgba(100,255,218,.5)!important;position:relative!important;z-index:1!important;animation:zfgIconFloat 4s ease-in-out infinite!important');
    big.id = POMO_FS_ID+'-txt';
    ov.appendChild(big);

    ov.appendChild(el('div','font-size:13px!important;color:#7aafcc!important;margin-top:10px!important;margin-bottom:28px!important;position:relative!important;z-index:1!important','Stay with it \u2014 you\u2019ve got this. \uD83C\uDFAF'));

    var row = el('div','display:flex!important;gap:12px!important;position:relative!important;z-index:1!important');
    var pauseBtn = el('button','all:unset!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(100,255,218,.3)!important;color:#9cc2dc!important;border-radius:10px!important;padding:11px 26px!important;font-size:13px!important;font-weight:700!important;cursor:pointer!important;box-sizing:border-box!important');
    pauseBtn.textContent = 'Pause';
    pauseBtn.onclick = function() {
      if (S.pomodoroEndTime > 0) {
        S.pomodoroRemaining = pomoRemainingSeconds(); S.pomodoroEndTime = 0; S.pomodoroPaused = true;
        pauseBtn.textContent = 'Resume';
        try { chrome.runtime.sendMessage({type:'POMODORO_CLEAR_ALARM'}, function(){ void chrome.runtime.lastError; }); } catch(e) {}
      } else if (S.pomodoroPaused) {
        S.pomodoroEndTime = Date.now() + (S.pomodoroRemaining||0)*1000; S.pomodoroPaused = false;
        pauseBtn.textContent = 'Pause';
        try { chrome.runtime.sendMessage({type:'POMODORO_SET_ALARM', endTime:S.pomodoroEndTime}, function(){ void chrome.runtime.lastError; }); } catch(e) {}
      }
      pomoPersist(); renderPomo();
    };
    var minBtn = el('button','all:unset!important;background:rgba(255,255,255,.06)!important;border:1px solid rgba(100,255,218,.3)!important;color:#9cc2dc!important;border-radius:10px!important;padding:11px 26px!important;font-size:13px!important;font-weight:700!important;cursor:pointer!important;box-sizing:border-box!important');
    minBtn.textContent = 'Minimize';
    minBtn.onclick = function() { removePomoFullscreen(); };
    row.appendChild(pauseBtn); row.appendChild(minBtn);
    ov.appendChild(row);

    // Only visible while the completion alarm is actually sounding.
    var fsStop = el('button','all:unset!important;display:none!important;margin-top:14px!important;background:rgba(255,80,80,.12)!important;border:1px solid rgba(255,80,80,.35)!important;color:#ff8a8a!important;border-radius:10px!important;padding:9px 22px!important;font-size:12.5px!important;font-weight:700!important;cursor:pointer!important;box-sizing:border-box!important;position:relative!important;z-index:1!important');
    fsStop.id = POMO_FS_ID+'-stop';
    fsStop.textContent = '\u{1F507} Stop Sound';
    fsStop.onclick = function() { stopPomoAlarm(); };
    ov.appendChild(fsStop);

    ov.appendChild(el('div','font-size:9px!important;color:#1a3040!important;margin-top:26px!important;position:relative!important;z-index:1!important','Zen Focus & Guard v7.0 \u00b7 by Yousuf Hasan'));

    document.documentElement.appendChild(ov);
  }

  function removePomoFullscreen() {
    var ov = document.getElementById(POMO_FS_ID);
    if (ov) ov.remove();
    var w = document.getElementById(POMO_WIDGET_ID);
    if (w) w.style.removeProperty('display');
  }

  function pomoPersist() {
    try {
      chrome.storage.local.get('settings', function(d) {
        var s = Object.assign({}, d && d.settings, {
          pomodoroEndTime: S.pomodoroEndTime, pomodoroPaused: S.pomodoroPaused, pomodoroRemaining: S.pomodoroRemaining
        });
        chrome.storage.local.set({ settings: s });
      });
    } catch(e) {}
  }

  function triggerPomoCompletion() {
    if (_pomoLocalEndTime > 0 && _pomoCompletionFired !== _pomoLocalEndTime) {
      _pomoCompletionFired = _pomoLocalEndTime;
      stopPomoTick();
      playPomoCompletion(S.pomodoroSound||'alarm');
      _pomoLocalEndTime = 0;
      var fsTxt2 = document.getElementById(POMO_FS_ID+'-txt'); if (fsTxt2) fsTxt2.textContent = '00:00:00';
      var wTxt2 = document.getElementById(POMO_WIDGET_ID+'-txt'); if (wTxt2) wTxt2.textContent = '00:00:00';
    }
  }

  function pomoUpdateStopButtons() {
    var show = _pomoAlarmIsPlaying;
    var wb = document.getElementById(POMO_WIDGET_ID+'-stop'); if (wb) wb.style.setProperty('display', show?'flex':'none','important');
    var fb = document.getElementById(POMO_FS_ID+'-stop'); if (fb) fb.style.setProperty('display', show?'inline-block':'none','important');
  }

  function renderPomo() {
    try {
      if (!S.pomodoroEnabled) { var w0=document.getElementById(POMO_WIDGET_ID); if(w0)w0.remove(); removePomoFullscreen(); stopPomoTick(); return; }
      pomoNoteEndTime();
      var active = S.pomodoroEndTime > 0 || S.pomodoroPaused || _pomoLocalEndTime > 0;
      if (!active) {
        var w1=document.getElementById(POMO_WIDGET_ID); if(w1) w1.remove();
        removePomoFullscreen();
        stopPomoTick();
        return;
      }
      var rem = pomoRemainingSeconds();
      var running = _pomoLocalEndTime > 0 || S.pomodoroEndTime > 0;

      if (S.pomodoroFullscreen && running && !document.getElementById(POMO_FS_ID)) {
        buildPomoFullscreen();
      }
      var fsTxt = document.getElementById(POMO_FS_ID+'-txt');
      if (fsTxt) fsTxt.textContent = pomoFormat(rem);

      var widget = document.getElementById(POMO_WIDGET_ID) || buildPomoWidget();
      var wTxt = document.getElementById(POMO_WIDGET_ID+'-txt');
      if (wTxt) wTxt.textContent = pomoFormat(rem);
      pomoUpdateStopButtons();

      if (running && rem <= 0) {
        triggerPomoCompletion();
      } else if (running && rem > 0) {
        startPomoTick(); // no-op if already looping — just ensures it's on
      } else if (!running) {
        stopPomoTick();
      }
    } catch(e) {}
  }

  function initPomodoro() {
    if (_pomoTickInterval) clearInterval(_pomoTickInterval);
    _pomoTickInterval = setInterval(renderPomo, 1000);
    renderPomo();
    window.addEventListener('focus', renderPomo);
    // Background tabs get their timers throttled by the browser, so the
    // countdown/widget can visibly lag or seem "missing" until the tab is
    // looked at again — force an immediate catch-up the moment that happens,
    // instead of waiting for a reload.
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) renderPomo();
    });
  }

  // ════════════════════════════════════════════════════════════
  //  BOOT
  // ════════════════════════════════════════════════════════════
  chrome.storage.local.get('settings', function(data) {
    if (!chrome.runtime.lastError && data && data.settings) {
      Object.assign(S, data.settings);
    }
    cacheSettings();
    try { applyAll(); } catch(e) {}
    sendBridge();
    try { initPomodoro(); } catch(e) {}
    watchNav();
    try { if (isSocial) watchFeed(); } catch(e) {}
    if (isYT) {
      watchForYTHome();
      setTimeout(injectMotivationCard, 500);
      setTimeout(injectMotivationCard, 2000);
      setTimeout(function(){handleYT(); injectYTFeedOverlay();}, 600);
      setTimeout(function(){handleYT(); injectYTFeedOverlay();}, 2500);
      // Keep sidebar hidden — YouTube SPA may re-render it after navigation
      setInterval(function(){
        try {
          if (S.ytFeedBlocker) {
            hide('#secondary', true);
            hide('ytd-watch-next-secondary-results-renderer', true);
            hide('#related', true);
          }
        } catch(e){}
      }, 1500);
    }
  });

})();
