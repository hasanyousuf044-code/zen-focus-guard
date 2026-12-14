// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — popup.js  v7.0
//  Uses chrome.storage.LOCAL for instant reads (no sync delay)
// ═══════════════════════════════════════════════════════════════
'use strict';

const DEFAULTS = {
  colorEnhancer:true, videoQualityLevel:2, videoResEnhancer:true,
  ytShortsBlocker:true, ytFeedBlocker:true, ytCommentBlocker:true,
  motivationCard:true, globalAdBlocker:true, thirdPartyCookieBlock:true,
  adultBlocker:true, nsfwFilter:true, notificationBlock:true,
  reelsBlocker:true, socialFeedBlocker:true, cyberShield:true,
  downloadGuard:true, privacyGuard:true, vpnMode:true,
  pomodoroEnabled:true, pomodoroDuration:1500, pomodoroEndTime:0,
  pomodoroPaused:false, pomodoroRemaining:0, pomodoroSound:'alarm',
  pomodoroTickSound:true, pomodoroFullscreen:false,
  pomodoroAlarmDuration:30, pomodoroAlarmPlaying:false,
  speedBoost:true,
};

const QUALITY_LABELS = ['Off','Subtle','Balanced','Enhanced','Vivid','Max'];
const FEEDBACK_URL   = 'https://docs.google.com/forms/d/e/1FAIpQLSdAoHTr-zL1dEPmPmqO2QB_wNm9ew9BiUKEkgNr1RK3jJNXDg/viewform?usp=header';

// ── Send setting change instantly to the active tab ──────────
// If the content script isn't running (page opened before extension),
// inject it now — then the storage listener in content.js will fire
// automatically from the saveSettings() call that follows.
function tellTab(key, value) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs?.[0];
    if (!tab?.id || !tab.url || !/^https?:/.test(tab.url)) return;
    chrome.tabs.sendMessage(tab.id, { type: 'SETTING_CHANGED', key, value },
      () => {
        if (chrome.runtime.lastError) {
          // Content script missing — inject it so storage listener activates
          chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['content_early.js']
          }, () => {
            void chrome.runtime.lastError;
            chrome.scripting.executeScript({
              target: { tabId: tab.id },
              files: ['content.js']
            }, () => { void chrome.runtime.lastError; });
          });
        }
      });
  });
}

// ── Rebuild network rules in background ──────────────────────
function tellBackground() {
  chrome.runtime.sendMessage({ type: 'SETTINGS_UPDATED' }, () => { void chrome.runtime.lastError; });
}

function updateSliderUI(slider, val) {
  slider.style.setProperty('--pct', (val / 5 * 100) + '%');
  const lbl = document.getElementById('qualityVal');
  if (lbl) lbl.textContent = QUALITY_LABELS[val] ?? val;
}

function updateVPNCard(on) {
  const card  = document.getElementById('vpnCard');
  const label = document.getElementById('vpnLabel');
  const desc  = document.getElementById('vpnDesc');
  const row   = document.getElementById('vpnRow');
  if (!card) return;
  card.style.display = on ? 'block' : 'none';
  if (label) label.textContent = on ? 'Privacy VPN — ON' : 'Privacy VPN — OFF';
  if (desc)  desc.textContent  = 'Privacy shields active';
  if (row)   row.style.borderColor = on ? 'rgba(100,255,218,0.4)' : '';
}

// ── Main: runs once DOM is ready ─────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  let settings = { ...DEFAULTS };

  // Apply settings immediately to checkboxes (no waiting)
  function applyToUI() {
    document.querySelectorAll('input[type="checkbox"][data-key]').forEach(input => {
      const key = input.dataset.key;
      if (key in settings) input.checked = !!settings[key];
    });
    const slider = document.getElementById('qualitySlider');
    if (slider) {
      const saved = settings.videoQualityLevel ?? 2;
      slider.value = saved;
      updateSliderUI(slider, saved);
    }
    updateVPNCard(!!settings.vpnMode);
    applyPomoToUI();
  }

  // ── Pomodoro Timer ────────────────────────────────────────
  var pomoTickTimer = null;

  function pad2(n) { return String(n).padStart(2,'0'); }

  function pomoRemainingSeconds() {
    if (settings.pomodoroEndTime > 0) return Math.max(0, Math.round((settings.pomodoroEndTime - Date.now())/1000));
    if (settings.pomodoroPaused) return settings.pomodoroRemaining || 0;
    return 0;
  }

  function renderPomoDisplay() {
    var disp = document.getElementById('pomoDisplay');
    if (!disp) return;
    var rem = pomoRemainingSeconds();
    var h = Math.floor(rem/3600), m = Math.floor((rem%3600)/60), s = rem%60;
    disp.textContent = pad2(h)+':'+pad2(m)+':'+pad2(s);
    if (settings.pomodoroEndTime > 0 && rem <= 0) {
      // Finished while popup was open — stop local ticking; background's
      // alarm (or the on-page widget) owns the completion sound/notice.
      settings.pomodoroEndTime = 0; settings.pomodoroPaused = false; settings.pomodoroRemaining = 0;
      saveSettings();
      stopPomoTicking();
    }
  }

  function startPomoTicking() {
    stopPomoTicking();
    renderPomoDisplay();
    pomoTickTimer = setInterval(renderPomoDisplay, 1000);
  }
  function stopPomoTicking() {
    if (pomoTickTimer) { clearInterval(pomoTickTimer); pomoTickTimer = null; }
  }

  function applyPomoToUI() {
    var card = document.getElementById('pomoCard');
    if (card) card.style.display = settings.pomodoroEnabled ? 'block' : 'none';
    var hI=document.getElementById('pomoH'), mI=document.getElementById('pomoM'), sI=document.getElementById('pomoS');
    if (hI && mI && sI && settings.pomodoroEndTime===0 && !settings.pomodoroPaused) {
      var d = settings.pomodoroDuration||0;
      hI.value = Math.floor(d/3600); mI.value = Math.floor((d%3600)/60); sI.value = d%60;
    }
    var snd = document.getElementById('pomoSound');
    if (snd) snd.value = settings.pomodoroSound || 'chime';
    renderPomoDisplay();
    if (settings.pomodoroEndTime > 0) startPomoTicking(); else stopPomoTicking();
  }

  // ── FASTEST path: chrome.storage.session (pure in-memory, <1ms) ──────
  // Falls back to local → sync for accuracy.
  function trySessionFast(cb) {
    if (chrome.storage.session) {
      chrome.storage.session.get('zfg_s', (d) => {
        if (!chrome.runtime.lastError && d?.zfg_s) {
          settings = { ...DEFAULTS, ...d.zfg_s };
          applyToUI();
        }
        cb();
      });
    } else {
      // Fallback: plain sessionStorage (same popup origin — survives popup re-opens)
      try {
        const cached = sessionStorage.getItem('__zfg_popup_cache__');
        if (cached) { settings = { ...DEFAULTS, ...JSON.parse(cached) }; applyToUI(); }
      } catch(_) {}
      cb();
    }
  }

  trySessionFast(() => {
    chrome.storage.local.get('settings', (d) => {
      if (d?.settings) {
        settings = { ...DEFAULTS, ...d.settings };
        applyToUI();
        // Write back to session for next popup open
        try { if (chrome.storage.session) chrome.storage.session.set({zfg_s: settings}); } catch(_) {}
        try { sessionStorage.setItem('__zfg_popup_cache__', JSON.stringify(settings)); } catch(_) {}
      }
    });
  });

  // ── Save helper: local + session (fast) + sync (background) ──────
  function saveSettings() {
    chrome.storage.local.set({ settings });
    chrome.storage.sync.set({ settings });
    try { if (chrome.storage.session) chrome.storage.session.set({zfg_s: settings}); } catch(_) {}
    try { sessionStorage.setItem('__zfg_popup_cache__', JSON.stringify(settings)); } catch(_) {}
  }

  // ── Checkbox listeners ───────────────────────────────────
  // Attach once (delegation for all checkboxes)
  document.querySelectorAll('input[type="checkbox"][data-key]').forEach(input => {
    const key = input.dataset.key;
    input.addEventListener('change', () => {
      const val = input.checked;
      settings[key] = val;
      saveSettings();
      tellTab(key, val);

      if (['adultBlocker','globalAdBlocker','thirdPartyCookieBlock'].includes(key))
        tellBackground();

      if (key === 'vpnMode') updateVPNCard(val);
    });
  });

  // ── Slider ───────────────────────────────────────────────
  const slider = document.getElementById('qualitySlider');
  if (slider) {
    slider.addEventListener('input', () => {
      const val = parseInt(slider.value, 10);
      updateSliderUI(slider, val);
      settings.videoQualityLevel = val;
      saveSettings();
      tellTab('videoQualityLevel', val);
    });
  }

  // ── Pomodoro controls ─────────────────────────────────────
  var pomoStartBtn = document.getElementById('pomoStart');
  if (pomoStartBtn) pomoStartBtn.addEventListener('click', () => {
    var rem = pomoRemainingSeconds();
    var totalSec;
    if (rem > 0) {
      totalSec = rem; // resume from pause
    } else {
      const h = parseInt(document.getElementById('pomoH')?.value||'0',10)||0;
      const m = parseInt(document.getElementById('pomoM')?.value||'0',10)||0;
      const s = parseInt(document.getElementById('pomoS')?.value||'0',10)||0;
      totalSec = h*3600 + m*60 + s;
      if (totalSec <= 0) return;
      settings.pomodoroDuration = totalSec;
    }
    settings.pomodoroEndTime = Date.now() + totalSec*1000;
    settings.pomodoroPaused = false;
    settings.pomodoroRemaining = 0;
    saveSettings(); // the content-script storage listener picks this up and starts the on-page widget
    chrome.runtime.sendMessage({ type:'POMODORO_SET_ALARM', endTime: settings.pomodoroEndTime }, () => { void chrome.runtime.lastError; });
    startPomoTicking();
  });

  var pomoPauseBtn = document.getElementById('pomoPause');
  if (pomoPauseBtn) pomoPauseBtn.addEventListener('click', () => {
    if (settings.pomodoroEndTime > 0) {
      settings.pomodoroRemaining = pomoRemainingSeconds();
      settings.pomodoroEndTime = 0;
      settings.pomodoroPaused = true;
      saveSettings();
      chrome.runtime.sendMessage({ type:'POMODORO_CLEAR_ALARM' }, () => { void chrome.runtime.lastError; });
      stopPomoTicking();
      renderPomoDisplay();
    }
  });

  var pomoResetBtn = document.getElementById('pomoReset');
  if (pomoResetBtn) pomoResetBtn.addEventListener('click', () => {
    settings.pomodoroEndTime = 0;
    settings.pomodoroPaused = false;
    settings.pomodoroRemaining = 0;
    saveSettings();
    chrome.runtime.sendMessage({ type:'POMODORO_CLEAR_ALARM' }, () => { void chrome.runtime.lastError; });
    stopPomoTicking();
    renderPomoDisplay();
  });

  var pomoSoundSel = document.getElementById('pomoSound');
  if (pomoSoundSel) pomoSoundSel.addEventListener('change', () => {
    settings.pomodoroSound = pomoSoundSel.value;
    saveSettings();
  });

  var pomoToggleEl = document.getElementById('pomoToggle');
  if (pomoToggleEl) pomoToggleEl.addEventListener('change', () => {
    const card = document.getElementById('pomoCard');
    if (card) card.style.display = pomoToggleEl.checked ? 'block' : 'none';
  });

  // ── Feedback button ──────────────────────────────────────
  const fbBtn = document.getElementById('feedbackBtn');
  if (fbBtn) fbBtn.addEventListener('click', () => chrome.tabs.create({ url: FEEDBACK_URL }));
});
