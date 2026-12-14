// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — background.js  v7.0
// ═══════════════════════════════════════════════════════════════
'use strict';

const DEFAULTS = {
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
  speedBoost:true,
};

// ── Full adult domain list (expanded with all known sites) ────
const ADULT_DOMAINS = [
  // Major tubes
  'pornhub.com','xvideos.com','xnxx.com','xhamster.com','xhamster.one',
  'xhamster.xxx','xhamster.desi','xhamster.net','redtube.com','youporn.com',
  'tube8.com','spankbang.com','beeg.com','drtuber.com','hclips.com',
  'empflix.com','tnaflix.com','fuq.com','ixxx.com','pornhat.com',
  'porn300.com','pornone.com','xpornone.com','sexvid.xxx','xgroovy.com',
  'superporn.com','sxyprn.com','letsporn.com','zbporn.com',
  'theyarehuge.com','perfectgirls.net','pussyspace.com','rat.xxx',
  '3movs.com','cumlouder.com','porndoe.com','xbabe.com','vipwank.com',
  'alohatube.com','maturetube.com','tubev.sex','qorno.com','4tube.com',
  'melonstube.com','megatube.xxx','bigporn.com','porn.biz',
  'jennymovies.com','colliderporn.com','hqporner.com','lobstertube.com',
  'pornid.xxx','grannytube.com','hotporntubes.com','zzztube.com',
  'xcafe.com','xxxbunker.com','porn7.net','porn7.xxx','tiava.com',
  'youjizz.com','iporntv.com','mopoga.com','eporner.com',
  'tubegalore.com','analdin.com','wetplace.com','sunporno.com',
  'hqporn.com','porntrex.com','hardsextube.com','keezmovies.com',
  'extremetube.com','wankoz.com','pornoxo.com','vporn.com',
  'hdzog.com','nubiles.net','mofosex.com','daftsex.com','goodporn.to',
  'pornky.com','biguz.net','pornolab.net',
  // Premium/studio
  'brazzers.com','bangbros.com','realitykings.com','mofos.com',
  'naughtyamerica.com','digitalplayground.com','adulttime.com',
  'teamskeet.com','faphouse.com','teenmegaworld.net','rawrides.com',
  'bang.com','dorcelclub.com','newsensations.com','private.com',
  '21sextury.com','elegantangel.com','videosz.com','javhd.com',
  'pornpros.com','spizoo.com','playboy.com','penthouse.com',
  'hustler.com','hegre.com','met-art.com',
  // Cam sites
  'chaturbate.com','chaturbate.lat','bongacams.com','stripchat.com',
  'livejasmin.com','cam4.com','myfreecams.com','camsoda.com',
  'flirt4free.com','jerkmate.com','rabbitscams.com','amateur.tv',
  'slutroulette.com','xcams.com','xcafe.com','xtease.com',
  'royalcamslive.com','sweepsex.com','skyprivate.com','sexymeet.com',
  'jerkroulette.xxx','ichatonline.com','camsfinder.com',
  // OnlyFans/creator
  'onlyfans.com','fansly.com','manyvids.com','clips4sale.com',
  // Adult social/aggregator
  'adultfriendfinder.com','findafuckbuddy.com','freelocalsex.com',
  'sexmessenger.com','fling.com','bangstars.xxx','flingster.com',
  // Image/photo
  'pornpics.com','imagefap.com','pichunter.com','viewgals.com',
  'youx.xxx','pornpic.com','fapdu.com',
  // Hentai/anime
  'nhentai.net','gelbooru.com','danbooru.donmai.us','e621.net',
  'hentaifox.com','imhentai.xxx','8muses.com','luscious.net',
  'hentaihere.com','hentai2read.com','xanimu.com','hentaigasm.com',
  'fakku.net','porcore.com','sankakucomplex.com','konachan.com',
  'yande.re','rule34.xxx','rule34.paheal.net',
  // Gay
  'gaymaletube.com','gayxo.com','boyfriendtv.com','machotube.com',
  'gay0day.com','mygayporn.com','homo.net','penispictures.net',
  // Lesbian
  'girlsway.com','lesbify.com','lesbosland.com','twistys.com',
  // MILF
  'milfporn.xxx','milfmovs.com','hotmilfsfuck.com','milfy.com',
  // Trans/Shemale
  'shemale.com','trannytube.tv','tgirls.porn','bemyhole.com',
  'anyshemale.com','ashemaletube.com','tranny.one',
  // VR
  'vrporn.com','vrbangers.com','vrsmash.com','czechvr.com',
  'sexlikereal.com','badoinkvr.com','wankzvr.com',
  // Amateur/homemade
  'motherless.com','homemadegalore.com','homepornking.com',
  'lovehomeporn.com','amateurporn.com','homemoviestube.com',
  // Anal/fetish
  'assoass.com','analgalore.com','bigassporn.com',
  'tubebdsm.com','bdsmstreak.com',
  // Voyeur
  'superips.com','voyeur-house.tv',
  // AI porn
  'gptgirlfriend.com','spicychat.ai','sexyai.com','candy.ai',
  'sugarlab.ai','secretsai.com','dondi.ai','igenfun.com',
  'seduced.com','madeporn.com','deviante.com',
  // Adult games
  'porngameshub.com','69games.xxx','gamcore.com','porngames.com',
  'nutaku.net','gamesofdesire.com','feelex.com',
  // TikTok-style porn
  'xxxfollow.com','tikporn.com','fyptt.to','xxxtik.com',
  // Model/star directories
  'freeones.com','babepedia.com','tubepornstars.com',
  // Women-focused/erotic
  'bellesa.co','frolicme.com','forhertube.com',
  'stasyq.com','eroticbeauties.net','myspicyvanilla.com',
  'lushstories.com',
  // Sex toys/dolls (adult commerce)
  'joylovedolls.com','rosetoy.net','realsexdoll.com',
  'sexyrealsexdolls.com','americansexdolls.com',
  // Other
  'sex.com','coomer.party','kemono.party','thothub.to','erome.com',
  'pornmd.com','pervmom.com','pervcity.com','pornerbros.com',
  'jizzbunker.com','txxx.com','vjav.com','hpjav.tv','jav.guru',
  'javmost.com','caribbeancom.com','1pondo.tv','tokyohot.com',
  'iwank.tv','anysex.com','xempire.com','babes.com','vixen.com',
  'blacked.com','tushy.com','deeper.com','slutload.com',
  'literotica.com','pornhd.com','epornhd.com','maturetubehere.com',
  'milfaholic.com','fcz.com','fanza.jp','dmm.co.jp',
  'nakednews.com','porn.com','xhaccess.com',
  // Extended list from user-provided sites
  'justporn.xxx','porn300.com','pornone.com','sexvid.xxx','xgroovy.com',
  'superporn.com','letsporn.com','zbporn.com','theyarehuge.com',
  'pussyspace.com','3movs.com','cumlouder.com','porndoe.com',
  'vipwank.com','tubev.sex','qorno.com','melonstube.com',
  'megatube.xxx','bigporn.com','porn.biz','hqporn.com',
  'lobstertube.com','grannytube.com','hotporntubes.com',
  'zzztube.com','xcafe.com','xxxbunker.com','porn7.net',
  'youjizz.com','iporntv.com','mopoga.com','jasmin.com',
  'imlive.com','flirt4free.com','jerkmate.com','rabbitscams.com',
  'slutroulette.com','skyprivate.com','sexymeet.com',
  'gptgirlfriend.com','spicychat.ai','sexyai.com','sugarlab.ai',
  'secretsai.com','dondi.ai','igenfun.com','seduced.com',
  'madeporn.com','homemadegalore.com','homepornking.com',
  'lovehomeporn.com','assoass.com','analgalore.com','bigassporn.com',
  'viewgals.com','pornpic.com','pichunter.com','zenra.net',
  'tubebdsm.com','bdsmstreak.com','xanimu.com','hentaigasm.com',
  'porcore.com','vrsmash.com','czechvr.com','badoinkvr.com',
  'wankzvr.com','xxxfollow.com','tikporn.com','xxxtik.com',
  'gayxo.com','machotube.com','gay0day.com','freeones.com',
  'babepedia.com','tubepornstars.com','lesbosland.com',
  'hotmilfsfuck.com','milfy.com','bemyhole.com','anyshemale.com',
  'ashemaletube.com','porngameshub.com','gamcore.com',
  'porngames.com','gamesofdesire.com','digitalplayground.com',
  'faphouse.com','teenmegaworld.net','teamskeet.com','bang.com',
  'dorcelclub.com','newsensations.com','private.com',
  '21sextury.com','elegantangel.com','videosz.com',
  'pornpros.com','spizoo.com','fling.com','findafuckbuddy.com',
  'freelocalsex.com','sexmessenger.com','flingster.com',
  'forhertube.com','bellesa.co','frolicme.com','stasyq.com',
  'eroticbeauties.net','lushstories.com',
  'joylovedolls.com','realsexdoll.com','sexyrealsexdolls.com',
  'americansexdolls.com',
];

// ── Ad networks ───────────────────────────────────────────────
const AD_DOMAINS = [
  'adnxs.com','adsrvr.org','advertising.com','adtech.de',
  'amazon-adsystem.com','scorecardresearch.com','quantserve.com',
  'moatads.com','outbrain.com','taboola.com','revcontent.com',
  'mgid.com','criteo.com','criteo.net','rubiconproject.com',
  'openx.net','pubmatic.com','casalemedia.com','bidswitch.net',
  'smartadserver.com','contextweb.com','sovrn.com','sharethrough.com',
  'adform.net','appnexus.com','media.net','trafficjunky.com',
  'exoclick.com','juicyads.com','propellerads.com','popcash.net',
  'popads.net','adsterra.com','monetag.com','clickadu.com',
  'hotjar.com','mouseflow.com','fullstory.com','amplitude.com',
];

// Domains excluded from cookie stripping (video/payment/CDN)
const COOKIE_SAFE = [
  'youtube.com','youtu.be','googlevideo.com','ytimg.com','ggpht.com',
  'google.com','googleapis.com','gstatic.com','accounts.google.com',
  'cloudflare.com','cloudfront.net','jwplayer.com','vimeo.com',
  'wistia.com','loom.com','dailymotion.com','stripe.com','paypal.com',
  'razorpay.com','github.com','githubusercontent.com',
  'cdn.jsdelivr.net','unpkg.com','cdnjs.cloudflare.com',
  'recaptcha.net','hcaptcha.com','edx.org','coursera.org',
  'udemy.com','10minuteschool.com','shikho.com','bohubrihi.com',
];

const YT_SAFE = ['youtube.com','youtu.be','googlevideo.com','ytimg.com','ggpht.com'];

function isValid(d) {
  if (!d || typeof d !== 'string') return false;
  if (d.includes('/') || d.includes('*') || d.includes(':')) return false;
  if (d.startsWith('.') || d.endsWith('.') || d.includes('..')) return false;
  if (d.length > 253) return false;
  return /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?){1,4}$/.test(d);
}
function isYTSafe(d) { return YT_SAFE.some(s => d === s || d.endsWith('.' + s)); }

chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === 'install') {
    await chrome.storage.local.set({ settings: DEFAULTS });
    await chrome.storage.sync.set({ settings: DEFAULTS });
    const tab = await chrome.tabs.create({ url: chrome.runtime.getURL('welcome.html'), active: true });
    if (tab?.id) await chrome.storage.local.set({ welcomeTabId: tab.id });
  }
  await rebuildAllRules();
});

chrome.runtime.onStartup.addListener(async () => {
  await rebuildAllRules();
  // Pre-cache settings in session storage so popup opens instantly
  try {
    const d = await chrome.storage.local.get('settings');
    if (chrome.storage.session && d?.settings) {
      await chrome.storage.session.set({ zfg_s: d.settings });
    }
  } catch(e) {}
});

function safeCloseWelcomeTab() {
  chrome.storage.local.get('welcomeTabId', (data) => {
    void chrome.runtime.lastError;
    if (!data?.welcomeTabId) return;
    const id = data.welcomeTabId;
    chrome.tabs.get(id, (t) => {
      void chrome.runtime.lastError;
      if (!t || !t.url?.includes('welcome.html')) { chrome.storage.local.set({ welcomeTabId: null }); return; }
      chrome.tabs.remove(id, () => { void chrome.runtime.lastError; chrome.storage.local.set({ welcomeTabId: null }); });
    });
  });
}
chrome.action.onClicked.addListener(safeCloseWelcomeTab);
chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.storage.local.get('welcomeTabId', (data) => {
    void chrome.runtime.lastError;
    if (data?.welcomeTabId === tabId) chrome.storage.local.set({ welcomeTabId: null });
  });
});

async function rebuildAllRules() {
  try {
    let data = await chrome.storage.local.get('settings');
    if (!data?.settings) data = await chrome.storage.sync.get('settings');
    const S = { ...DEFAULTS, ...(data.settings || {}) };

    const existing = await chrome.declarativeNetRequest.getDynamicRules();
    if (existing.length) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: existing.map(r => r.id), addRules: []
      });
    }

    const rules = []; let id = 1;
    const blockedUrl = chrome.runtime.getURL('blocked.html?type=adult');

    if (S.adultBlocker) {
      // ── 1a. Domain-list blocking ────────────────────────────
      for (const d of ADULT_DOMAINS) {
        if (!isValid(d)) continue;
        rules.push({ id:id++, priority:10,
          action:{ type:'redirect', redirect:{ url:blockedUrl } },
          condition:{ urlFilter:`||${d}^`, resourceTypes:['main_frame'] }
        });
        rules.push({ id:id++, priority:10,
          action:{ type:'block' },
          condition:{ urlFilter:`||${d}^`,
            resourceTypes:['sub_frame','script','image','media','xmlhttprequest','stylesheet','other'] }
        });
      }

      // ── 1b. Adult TLD blocking (.xxx .porn .adult .sex) ────
      const ADULT_TLDS = ['xxx','porn','adult'];
      for (const tld of ADULT_TLDS) {
        rules.push({ id:id++, priority:9,
          action:{ type:'redirect', redirect:{ url:blockedUrl } },
          condition:{
            regexFilter: `^https?://[^/]+\\.${tld}(/.*)?$`,
            isUrlFilterCaseSensitive: false,
            resourceTypes:['main_frame']
          }
        });
      }

      // ── 1c. URL path keyword blocking ───────────────────────
      // Catches aggregators like xhaccess.com/search/porn
      const PATH_PATTERNS = [
        // /porn or /xxx as a URL path segment
        '^https?://[^/]+/[^?#]*/porn(/|\\?|#|$)',
        '^https?://[^/]+/[^?#]*/xxx(/|\\?|#|$)',
        // path ends with /porn or /xxx
        '^https?://[^/]+/.*/porn$',
        '^https?://[^/]+/.*/xxx$',
        // common adult content path starts
        '^https?://[^/]+/pornhub',
        '^https?://[^/]+/xvideos',
        '^https?://[^/]+/xhamster',
        '^https?://[^/]+/hentai/',
      ];
      for (const pattern of PATH_PATTERNS) {
        rules.push({ id:id++, priority:8,
          action:{ type:'redirect', redirect:{ url:blockedUrl } },
          condition:{
            regexFilter: pattern,
            isUrlFilterCaseSensitive: false,
            resourceTypes:['main_frame']
          }
        });
      }
    }

    // ── 2. Ad blocking ─────────────────────────────────────────
    if (S.globalAdBlocker) {
      const res = ['script','image','xmlhttprequest','sub_frame','stylesheet','media','other'];
      for (const d of AD_DOMAINS) {
        if (!isValid(d) || isYTSafe(d)) continue;
        rules.push({ id:id++, priority:1,
          action:{ type:'block' },
          condition:{ urlFilter:`||${d}^`, resourceTypes:res }
        });
      }
    }

    // ── 3. Third-party cookie blocker (with video/CDN whitelist) ─
    if (S.thirdPartyCookieBlock) {
      rules.push({ id:id++, priority:2,
        action:{
          type:'modifyHeaders',
          requestHeaders: [{ header:'Cookie',     operation:'remove' }],
          responseHeaders:[{ header:'Set-Cookie', operation:'remove' }]
        },
        condition:{
          domainType:'thirdParty',
          excludedRequestDomains: COOKIE_SAFE,
          resourceTypes:['script','image','stylesheet','xmlhttprequest','sub_frame','font','other']
        }
      });
    }

    if (rules.length) {
      await chrome.declarativeNetRequest.updateDynamicRules({ removeRuleIds:[], addRules:rules });
      console.log(`[ZFG] ${rules.length} rules applied`);
    }
  } catch(err) {
    console.error('[ZFG] rebuildAllRules:', err.message);
  }
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'SETTINGS_UPDATED') {
    rebuildAllRules().then(()=>sendResponse({ok:true})).catch(e=>sendResponse({ok:false,error:e.message}));
    return true;
  }
  if (msg.type === 'CLOSE_WELCOME') { safeCloseWelcomeTab(); sendResponse({ok:true}); return false; }

  // Pomodoro: chrome.alarms survives the service worker being suspended,
  // so this is what guarantees the completion fires even if the popup
  // (and its own setInterval) has long since closed.
  if (msg.type === 'POMODORO_SET_ALARM') {
    chrome.alarms.create('zfgPomodoroEnd', { when: msg.endTime });
    sendResponse({ok:true});
    return false;
  }
  if (msg.type === 'POMODORO_CLEAR_ALARM') {
    chrome.alarms.clear('zfgPomodoroEnd');
    sendResponse({ok:true});
    return false;
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== 'zfgPomodoroEnd') return;
  try {
    const data = await chrome.storage.local.get('settings');
    const s = { ...DEFAULTS, ...(data.settings || {}) };
    s.pomodoroEndTime = 0; s.pomodoroPaused = false; s.pomodoroRemaining = 0;
    await chrome.storage.local.set({ settings: s });
  } catch(e) {}

  try {
    chrome.notifications.create('zfgPomodoroDone', {
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Pomodoro Complete! ⏱️',
      message: 'Nice focus session. Time for a short break.',
      priority: 2
    });
  } catch(e) {}

  // Tell every open tab's content script to play the chosen sound and
  // show the completion state on the floating widget / full-screen view.
  try {
    const tabs = await chrome.tabs.query({ url: ['http://*/*','https://*/*'] });
    tabs.forEach((t) => {
      if (t.id) chrome.tabs.sendMessage(t.id, { type: 'POMODORO_DONE' }, () => { void chrome.runtime.lastError; });
    });
  } catch(e) {}
});
