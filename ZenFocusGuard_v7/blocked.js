// ═══════════════════════════════════════════════════════════════
//  ZEN FOCUS & GUARD — blocked.js  v7.0
//  External script for blocked.html (MV3 CSP requires no inline JS)
// ═══════════════════════════════════════════════════════════════
'use strict';

const QUOTES = [
  {text:"The secret of getting ahead is getting started.", author:"Mark Twain"},
  {text:"It always seems impossible until it's done.", author:"Nelson Mandela"},
  {text:"Push yourself, because no one else is going to do it for you.", author:"Unknown"},
  {text:"Great things never come from comfort zones.", author:"Unknown"},
  {text:"Discipline is choosing between what you want now and what you want most.", author:"Abraham Lincoln"},
  {text:"Your future self is watching you right now through memories. Make it proud.", author:"Unknown"},
  {text:"Success is the sum of small efforts, repeated day in and day out.", author:"Robert Collier"},
  {text:"The only way to do great work is to love what you do.", author:"Steve Jobs"},
  {text:"Don't stop when you're tired. Stop when you're done.", author:"Unknown"},
  {text:"You don't need more time — you need more discipline.", author:"Unknown"},
  {text:"The harder you work, the luckier you get.", author:"Gary Player"},
  {text:"Do something today that your future self will thank you for.", author:"Unknown"},
  {text:"You are one decision away from a completely different life.", author:"Unknown"},
  {text:"Focus on being productive instead of busy.", author:"Tim Ferriss"},
  {text:"The pain of discipline is far less than the pain of regret.", author:"Unknown"},
  {text:"Stop consuming. Start creating.", author:"Unknown"},
  {text:"Focus is the bridge between goal-setting and goal achievement.", author:"Unknown"},
  {text:"You were born to win, but to be a winner you must plan and work.", author:"Zig Ziglar"},
];

function init() {
  // ── Logo fallback ────────────────────────────────────────────
  const logoImg      = document.getElementById('logoImg');
  const logoFallback = document.getElementById('logoFallback');
  if (logoImg) {
    logoImg.onerror = function () {
      this.style.display = 'none';
      if (logoFallback) logoFallback.style.display = 'block';
    };
  }

  // ── Random quote ─────────────────────────────────────────────
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  const qText   = document.getElementById('quoteText');
  const qAuthor = document.getElementById('quoteAuthor');
  if (qText)   qText.textContent   = '\u201c' + q.text + '\u201d';
  if (qAuthor) qAuthor.textContent = '\u2014 ' + q.author;

  // ── Block type from URL ──────────────────────────────────────
  const type = new URLSearchParams(window.location.search).get('type') || 'adult';

  const emoji  = document.getElementById('featureEmoji');
  const title  = document.getElementById('titleText');
  const desc   = document.getElementById('descText');

  // Build description with DOM methods (NO innerHTML — CSP safe)
  function buildDesc(parts) {
    if (!desc) return;
    while (desc.firstChild) desc.removeChild(desc.firstChild);
    parts.forEach(p => {
      if (typeof p === 'string') {
        desc.appendChild(document.createTextNode(p));
      } else {
        const el = document.createElement(p.tag || 'span');
        if (p.cls)   el.className = p.cls;
        if (p.style) el.setAttribute('style', p.style);
        el.textContent = p.text;
        desc.appendChild(el);
      }
    });
  }

  if (type === 'shorts') {
    if (emoji) emoji.textContent = '📵';
    if (title) title.textContent = '📵 YouTube Shorts Blocked';
    buildDesc([
      'YouTube Shorts are ',
      {tag:'span', cls:'hl', text:'highly addictive'},
      ' short-form videos engineered to steal your time. Zen Focus & Guard is protecting you. 💪',
    ]);
  } else if (type === 'reel') {
    if (emoji) emoji.textContent = '📵';
    if (title) title.textContent = '📵 Reels Blocked';
    buildDesc([
      'Short-form ',
      {tag:'span', cls:'hl', text:'Reels'},
      ' have been blocked to guard your attention span. Stay on track with your real goals. 💪',
    ]);
  } else {
    // adult (default)
    if (emoji) emoji.textContent = '🔞';
    if (title) title.textContent = '🔞 Adult Content Blocked';
    buildDesc([
      'This website contains ',
      {tag:'span', cls:'hl', text:'adult content'},
      ' and has been ',
      {tag:'strong', style:'color:#ff4d6a', text:'completely blocked'},
      ' by Zen Focus & Guard. You are protected! 💪',
    ]);
  }

  // ── Go Back button ───────────────────────────────────────────
  const btn = document.getElementById('backBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      if (type === 'adult') {
        window.location.replace('https://www.google.com');
      } else if (type === 'shorts') {
        if (history.length > 1) history.back();
        else window.location.replace('https://www.youtube.com/');
      } else {
        if (history.length > 1) history.back();
        else window.location.replace('https://www.google.com');
      }
    });

    btn.addEventListener('mouseenter', function () {
      this.style.opacity   = '.88';
      this.style.transform = 'translateY(-2px)';
    });
    btn.addEventListener('mouseleave', function () {
      this.style.opacity   = '1';
      this.style.transform = '';
    });
  }
}

// Run immediately — the <script> tag is at end of body so DOM is ready
init();
