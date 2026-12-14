// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — content_early.js  v7.0
//  ISOLATED world, document_start — ALL websites
//  Job 1: Block adult sites (domain + URL path keywords)
//  Job 2: Lock Notification API before page JS fires
// ═══════════════════════════════════════════════════════════════
(function () {
  'use strict';
  if (window.__ZFG_EARLY__) return;
  window.__ZFG_EARLY__ = true;

  function readCache() {
    try { return JSON.parse(localStorage.getItem('__zfg_cache__') || '{}'); }
    catch(_) { return {}; }
  }
  const cache = readCache();

  // ── Adult host patterns ──────────────────────────────────────
  const ADULT_HOST = [
    'pornhub','xvideos','xnxx','xhamster','redtube','youporn','tube8',
    'spankbang','beeg','drtuber','hclips','empflix','javhd','brazzers',
    'bangbros','realitykings','mofos','naughtyamerica','onlyfans','fansly',
    'manyvids','clips4sale','nhentai','gelbooru','chaturbate','bongacams',
    'stripchat','livejasmin','cam4','myfreecams','camsoda','literotica',
    'adultfriendfinder','pornmd','fuq.com','tnaflix','porntrex','hardsextube',
    'keezmovies','extremetube','e621.net','danbooru','pornpics','xempire',
    'hegre','met-art','babes.com','vixen.com','blacked.com','tushy.com',
    'deeper.com','slutload','iwank','anysex','txxx.com','vjav','hpjav',
    'javmost','caribbeancom','1pondo','tokyohot','thothub','erome.com',
    'coomer.party','kemono.party','eporner','hqporner','tubegalore','analdin',
    'wetplace','shemale.com','trannytube','tgirls.porn','sex.com',
    'rule34.xxx','rule34.paheal','sankakucomplex','xbabe.com','sunporno.com',
    'ixxx.com','4tube.com','jizzbunker.com','wankoz.com','adulttime.com',
    'pornoxo.com','vporn.com','hdzog.com','nubiles.net','mofosex.com',
    'motherless.com','imagefap.com','porn.com','pornhd.com','daftsex.com',
    'goodporn.to','playboy.com','penthouse.com','hustler.com','fapdu.com',
    'hentaifox.com','imhentai.xxx','8muses.com','luscious.net',
    'hentaihere.com','hentai2read.com','deviante.com','pornky.com',
    'biguz.net','pornolab.net','gaymaletube.com','boyfriendtv.com',
    'girlsway.com','lesbify.com','twistys.com','milfmovs.com','milfy.com',
    'vrporn.com','vrbangers.com','sexlikereal.com','fakku.net',
    'xxxbunker.com','tiava.com','youjizz.com','alohatube.com',
    'maturetube.com','sxyprn.com','xhaccess.com','pornhat.com',
    'porn300.com','sexvid.xxx','3movs.com','porndoe.com','youx.xxx',
    'spicychat.ai','candy.ai','madeporn.com','nutaku.net',
    'fyptt.to','xxxtik.com','tikporn.com','flingster.com',
    'nakednews.com','voyeur-house.tv','superips.com',
  ];

  // ── Adult URL path keywords (conservative — no false positives) ─────────
  // "sex", "nsfw", "hentai", "adultcontent" REMOVED — cause false positives
  // on health sites, anime forums, content-moderation discussion pages.
  // Only truly unambiguous path segments are kept.
  const ADULT_PATH_SEGS = [
    'pornhub','xvideos','xhamster','xnxx','youporn','redtube',
    'xxxvideo','porn-video','sexvideo','pornography',
  ];

  function redirect() {
    try {
      const s = document.documentElement.style;
      s.setProperty('visibility',     'hidden', 'important');
      s.setProperty('opacity',        '0',      'important');
      s.setProperty('pointer-events', 'none',   'important');
    } catch(_) {}
    if (window.stop) window.stop();
    try { window.location.replace(chrome.runtime.getURL('blocked.html?type=adult')); }
    catch(e) { window.location.replace('https://www.google.com'); }
  }

  try {
    const adultOn = cache.adultBlocker !== false;
    if (adultOn) {
      const host = location.hostname.toLowerCase().replace(/^www\./, '');

      // Check 1: known adult hostname
      const badHost = ADULT_HOST.some(p => host === p || host.endsWith('.' + p) || host.includes(p));

      // Check 2: adult TLD (.xxx .porn .adult)
      const badTLD = /\.(xxx|porn|adult)$/.test(host);

      // Check 3: URL path contains adult keyword as a segment
      // e.g. /search/porn  /porn/videos  /browse/xxx
      const path = location.pathname.toLowerCase();
      const badPath = ADULT_PATH_SEGS.some(kw => {
        // Match /kw  /kw/  /kw?  at segment boundaries
        const re = new RegExp('(?:^|/)' + kw + '(?:/|\\?|#|$)');
        return re.test(path);
      });

      if (badHost || badTLD || badPath) { redirect(); return; }
    }
  } catch(e) {}

  // ── Notification API lock ────────────────────────────────────
  const notifOn = cache.notificationBlock !== false;
  if (!notifOn) return;

  try {
    Object.defineProperty(Notification, 'permission', {
      get() { return 'denied'; }, configurable: true
    });
  } catch(_) {}
  try {
    Notification.requestPermission = function(cb) {
      if (typeof cb === 'function') { try { cb('denied'); } catch(_) {} }
      return Promise.resolve('denied');
    };
  } catch(_) {}
  try {
    const Orig = window.Notification;
    function BlockedNotif() {
      throw new DOMException('Blocked by Zen Focus & Guard', 'NotAllowedError');
    }
    BlockedNotif.permission            = 'denied';
    BlockedNotif.requestPermission     = () => Promise.resolve('denied');
    BlockedNotif.prototype             = Orig.prototype;
    window.Notification = BlockedNotif;
  } catch(_) {}

})();
