const { useState, useEffect, useRef } = React;
const e = React.createElement;

// ═══════════════════════════════════════════════════════════════
// PARTICLE CANVAS
// ═══════════════════════════════════════════════════════════════
function ParticleCanvas() {
  const canvasRef = useRef(null);

  useEffect(function() {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    function Particle() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.size = Math.random() * 1.8 + 0.8;
    }
    Particle.prototype.update = function() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
      if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
    };
    Particle.prototype.draw = function() {
      ctx.fillStyle = 'rgba(100, 255, 218, 0.45)';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    };

    for (let i = 0; i < 70; i++) particles.push(new Particle());

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(function(p) { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.strokeStyle = 'rgba(100, 255, 218, ' + (0.12 * (1 - dist / 160)) + ')';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(animate);
    }
    animate();

    return function() {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return e('canvas', { id: 'hero-canvas', ref: canvasRef });
}

// ═══════════════════════════════════════════════════════════════
// NAVBAR
// ═══════════════════════════════════════════════════════════════
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(function() {
    function onScroll() { setScrolled(window.scrollY > 50); }
    window.addEventListener('scroll', onScroll);
    return function() { window.removeEventListener('scroll', onScroll); };
  }, []);

  function scrollTo(id) {
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return e(React.Fragment, null,
    e('nav', { className: scrolled ? 'scrolled' : '' },
      e('div', { className: 'container nav-inner' },
        e('a', { href: '#', className: 'nav-logo', onClick: function(e) { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); } },
          e('img', { src: 'icons/icon128.png', alt: 'Zen Focus & Guard Logo' }),
          e('span', null, 'ZEN FOCUS & GUARD')
        ),
        e('div', { className: 'nav-links' },
          e('a', { href: '#', onClick: function(e) { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); } }, 'Home'),
          e('a', { href: '#features', onClick: function(e) { e.preventDefault(); scrollTo('#features'); } }, 'Features'),
          e('a', { href: '#install', onClick: function(e) { e.preventDefault(); scrollTo('#install'); } }, 'Install'),
          e('a', { href: '#about', onClick: function(e) { e.preventDefault(); scrollTo('#about'); } }, 'About'),
          e('a', { href: 'https://docs.google.com/forms/d/e/1FAIpQLSdAoHTr-zL1dEPmPmqO2QB_wNm9ew9BiUKEkgNr1RK3jJNXDg/viewform?usp=header', target: '_blank', className: 'nav-cta' }, 'Feedback')
        ),
        e('button', { className: 'mobile-menu-btn', onClick: function() { setMobileOpen(true); } }, '☰')
      )
    ),
    e('div', { className: 'mobile-menu ' + (mobileOpen ? 'active' : '') },
      e('button', { className: 'close', onClick: function() { setMobileOpen(false); } }, '✕'),
      e('a', { href: '#', onClick: function(e) { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); setMobileOpen(false); } }, 'Home'),
      e('a', { href: '#features', onClick: function(e) { e.preventDefault(); scrollTo('#features'); } }, 'Features'),
      e('a', { href: '#install', onClick: function(e) { e.preventDefault(); scrollTo('#install'); } }, 'Install'),
      e('a', { href: '#about', onClick: function(e) { e.preventDefault(); scrollTo('#about'); } }, 'About'),
      e('a', { href: 'https://docs.google.com/forms/d/e/1FAIpQLSdAoHTr-zL1dEPmPmqO2QB_wNm9ew9BiUKEkgNr1RK3jJNXDg/viewform?usp=header', target: '_blank' }, 'Feedback')
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// HERO
// ═══════════════════════════════════════════════════════════════
function Hero() {
  function scrollToInstall() {
    const el = document.querySelector('#install');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function scrollToFeatures() {
    const el = document.querySelector('#features');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return e('section', { className: 'hero' },
    e(ParticleCanvas),
    e('div', { className: 'hero-glow' }),
    e('div', { className: 'hero-content' },
      e('div', { className: 'hero-badge' },
        e('span', { className: 'pulse-dot' }),
        'v7.0 Tiger Edition — Now Available'
      ),
      e('img', { src: 'icons/icon128.png', alt: 'Zen Focus & Guard', className: 'hero-logo' }),
      e('h1', null,
        e('span', { className: 'gradient-text' }, 'Your Attention Is Under Attack.'),
        e('br', null),
        e('span', { className: 'danger-text' }, 'Take It Back.')
      ),
      e('p', { className: 'hero-subtitle' },
        'The all-in-one digital shield that blocks distractions, eliminates dopamine traps, and transforms your browser into a sanctuary for deep work.'
      ),
      e('div', { className: 'hero-ctas' },
        e('button', { className: 'btn-primary', onClick: scrollToInstall },
          e('span', null, '⬇'),
          ' Download Free'
        ),
        e('button', { className: 'btn-secondary', onClick: scrollToFeatures }, 'Explore Features')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// CRISIS STATS
// ═══════════════════════════════════════════════════════════════
function CrisisStats() {
  const [counts, setCounts] = useState({ hours: 0, interrupts: 0, minutes: 0 });
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(function() {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          animateCounter('hours', 3, 2000, setCounts);
          animateCounter('interrupts', 54, 2000, setCounts);
          animateCounter('minutes', 23, 2000, setCounts);
        }
      });
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);
    return function() { observer.disconnect(); };
  }, []);

  function animateCounter(key, target, duration, setter) {
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(ease * target);
      setter(function(prev) { const n = {}; n[key] = current; return Object.assign({}, prev, n); });
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  return e('section', { className: 'crisis' },
    e('div', { className: 'container' },
      e('div', { className: 'crisis-header animate-on-scroll' },
        e('span', { className: 'eyebrow' }, 'The Attention Crisis Is Real'),
        e('h2', null,
          'Every day without protection, you ',
          e('span', { className: 'danger-text' }, 'bleed focus.')
        )
      ),
      e('div', { className: 'crisis-grid', ref: ref },
        e('div', { className: 'crisis-card animate-on-scroll' },
          e('div', { className: 'number' }, counts.hours + '+'),
          e('div', { className: 'label' }, 'Hours Lost Daily'),
          e('div', { className: 'desc' }, 'to digital distractions per person — every single day'),
          e('div', { className: 'source' }, 'Source: University of California, Irvine (2023)')
        ),
        e('div', { className: 'crisis-card animate-on-scroll delay-100' },
          e('div', { className: 'number' }, counts.interrupts + '×'),
          e('div', { className: 'label' }, 'Daily Interruptions'),
          e('div', { className: 'desc' }, 'the average professional suffers — more than one per waking hour'),
          e('div', { className: 'source' }, 'Source: Gloria Mark, UC Irvine Digital Distraction Study')
        ),
        e('div', { className: 'crisis-card animate-on-scroll delay-200' },
          e('div', { className: 'number' }, counts.minutes + 'min'),
          e('div', { className: 'label' }, 'To Fully Refocus'),
          e('div', { className: 'desc' }, "after a single interruption — that's 2+ hours of deep work lost daily"),
          e('div', { className: 'source' }, '480+ focus-hours annihilated per person per year')
        )
      ),
      e('div', { className: 'crisis-banner animate-on-scroll delay-300' },
        '💡 ',
        e('strong', null, '2,000+ hours per year'),
        ' — a full work-year — lost to digital distraction per person'
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// FEATURES
// ═══════════════════════════════════════════════════════════════
const FEATURES = [
  { icon: '🎨', title: 'Video Color Enhancer', desc: 'Boosts contrast, brightness, and saturation with 5 precision presets. Makes educational content richer and reduces eye strain.', tag: 'Visual' },
  { icon: '📺', title: 'Resolution Enhancer', desc: "Auto-detects your monitor's native resolution and forces the highest quality video stream. No more blurry tutorials.", tag: 'Performance' },
  { icon: '🚫', title: 'YouTube Shorts Blocker', desc: 'Instantly blocks Shorts at the root level. Auto-redirects to watch page. The Shorts chip is hidden from filter bars completely.', tag: 'Addiction Kill' },
  { icon: '📵', title: 'YouTube Feed Blocker', desc: 'Eliminates home feed and sidebar recommendations optimized to keep you watching. You choose what to watch.', tag: 'Focus' },
  { icon: '💬', title: 'Comment Blocker', desc: 'Hides the entire comment section on every video. No more rabbit holes of arguments and off-topic discussions.', tag: 'Focus' },
  { icon: '💡', title: 'Motivation Card', desc: 'Fresh motivational quote on every YouTube homepage visit. Sourced from live APIs — inspiration should be automatic.', tag: 'Mindset' },
  { icon: '🌐', title: 'Global Ad Blocker', desc: 'Blocks intrusive ads and trackers across all sites while preserving YouTube playback. Uses declarative rules for speed.', tag: 'Privacy' },
  { icon: '🍪', title: 'Third-Party Cookie Block', desc: 'Strips Cookie headers on cross-origin requests. Prevents tracking networks from building shadow profiles.', tag: 'Privacy' },
  { icon: '🔞', title: 'Adult Site Blocker', desc: 'Hard-blocks 80+ adult domains at the network level. Instant redirect to blocked page. Zero bypass possible.', tag: 'Protection' },
  { icon: '👁️', title: 'NSFW Content Filter', desc: 'Intelligently blurs explicit images and videos using keyword detection and CSS filtering across any site.', tag: 'Protection' },
  { icon: '🔔', title: 'Notification Blocker', desc: 'Locks Notification.permission to "denied" before any page script requests it. The prompt never appears.', tag: 'Silent' },
  { icon: '🛡️', title: 'Cyber Shield', desc: 'Blocks popup spam, unsafe redirects, and malicious alert loops. Stops social engineering before it starts.', tag: 'Security' },
  { icon: '🔒', title: 'Download Guard', desc: 'Intercepts .exe and .zip downloads with a confirmation dialog. Prevents accidental malware installations.', tag: 'Security' },
  { icon: '👁️‍🗨️', title: 'Privacy Guard', desc: 'Blocks geolocation requests and clipboard abuse. Sites cannot track your location or read your clipboard.', tag: 'Privacy' },
  { icon: '🔢', title: 'Question Tracker', desc: 'Auto-tracks all messages on Claude, ChatGPT, Gemini. Never lose a brilliant prompt or important answer.', tag: 'Productivity' },
  { icon: '📵', title: 'Reels Blocker', desc: 'Hides Reels and Shorts across Facebook, Instagram, TikTok, Twitter/X. Removes visual dopamine triggers.', tag: 'Addiction Kill' },
  { icon: '🔐', title: 'Privacy VPN Mode', desc: '10 privacy shields: WebRTC block, canvas spoof, audio noising, timezone spoof, referrer strip, and more.', tag: 'Maximum Privacy' },
];

function Features() {
  useScrollReveal();

  return e('section', { className: 'features', id: 'features' },
    e('div', { className: 'container' },
      e('div', { className: 'section-header animate-on-scroll' },
        e('span', { className: 'eyebrow' }, 'Arsenal of Focus'),
        e('h2', null, 'One Extension. Fifteen Weapons.', e('br', null), 'Zero Distractions.'),
        e('p', null, "Zen Focus & Guard isn't just another ad blocker — it's a complete digital environment redesign. Every feature removes friction before temptation strikes.")
      ),
      e('div', { className: 'features-grid' },
        FEATURES.map(function(f, i) {
          return e('div', { className: 'feature-card animate-on-scroll delay-' + ((i % 3) * 100), key: i },
            e('div', { className: 'feature-icon' }, f.icon),
            e('h3', null, f.title),
            e('p', null, f.desc),
            e('span', { className: 'feature-tag' }, f.tag)
          );
        })
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// SHOWCASE
// ═══════════════════════════════════════════════════════════════
function Showcase() {
  useScrollReveal();

  return e('section', { className: 'showcase' },
    e('div', { className: 'container' },
      e('div', { className: 'section-header animate-on-scroll' },
        e('span', { className: 'eyebrow' }, 'Visual Proof'),
        e('h2', null, 'See It In Action'),
        e('p', null, 'Real screenshots of the extension interface and setup process.')
      ),
      e('div', { className: 'screenshot-placeholder animate-on-scroll' },
        e('h3', null, '🖼️ Extension Demo Screenshot'),
        e('p', null, 'Space reserved for the main extension popup UI screenshot.')
      ),
      e('div', { className: 'screenshot-placeholder animate-on-scroll delay-100' },
        e('h3', null, '🖼️ Extension Interface Gallery'),
        e('p', null, 'Space reserved for additional extension screenshots.')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// INSTALL
// ═══════════════════════════════════════════════════════════════
function Install() {
  useScrollReveal();

  function handleDownload() {
    alert("📦 Download will start automatically once you provide the .crx file.\n\nFor now, please send the extension file to activate this button.");
  }

  return e('section', { className: 'install', id: 'install' },
    e('div', { className: 'container' },
      e('div', { className: 'section-header animate-on-scroll' },
        e('span', { className: 'eyebrow' }, 'Get Started in 60 Seconds'),
        e('h2', null, 'How to Install'),
        e('p', null, 'Distributed as a .crx file for maximum privacy. No Chrome Web Store tracking. Installation takes less than a minute.')
      ),
      e('div', { className: 'steps' },
        e('div', { className: 'step-card animate-on-scroll' },
          e('div', { className: 'step-number' }, '1'),
          e('h4', null, 'Download'),
          e('p', null, 'Click the download button to save the ', e('code', null, '.crx'), ' file.'),
          e('span', { className: 'step-arrow' }, '→')
        ),
        e('div', { className: 'step-card animate-on-scroll delay-100' },
          e('div', { className: 'step-number' }, '2'),
          e('h4', null, 'Open Extensions'),
          e('p', null, 'Type ', e('code', null, 'chrome://extensions'), ' in your address bar.'),
          e('span', { className: 'step-arrow' }, '→')
        ),
        e('div', { className: 'step-card animate-on-scroll delay-200' },
          e('div', { className: 'step-number' }, '3'),
          e('h4', null, 'Enable Developer'),
          e('p', null, 'Toggle "Developer mode" ON in the top-right corner.'),
          e('span', { className: 'step-arrow' }, '→')
        ),
        e('div', { className: 'step-card animate-on-scroll delay-300' },
          e('div', { className: 'step-number' }, '4'),
          e('h4', null, 'Drag & Drop'),
          e('p', null, 'Drag the ', e('code', null, '.crx'), ' file into the page and click "Add extension".')
        )
      ),
      e('div', { className: 'screenshot-placeholder animate-on-scroll', style: { marginTop: '48px' } },
        e('h3', null, '📋 Step-by-Step Setup Gallery'),
        e('p', null, 'Add images showing the chrome://extensions installation process.')
      ),
      e('div', { className: 'download-area animate-on-scroll' },
        e('h3', null, '🚀 Ready to Reclaim Your Focus?'),
        e('p', null, 'Join students, developers, and creators who transformed their browsers into focus sanctuaries.'),
        e('button', { className: 'download-btn', onClick: handleDownload },
          e('span', null, '⬇'),
          ' Download Zen Focus & Guard v7.0'
        ),
        e('div', { className: 'download-meta' }, '📦 .crx format • ~150KB • Chrome / Edge / Brave Compatible'),
        e('div', { style: { marginTop: '20px', padding: '14px 20px', background: 'rgba(100,255,218,0.05)', border: '1px solid var(--border)', borderRadius: '10px', position: 'relative', zIndex: 2 } },
          e('p', { style: { color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '6px', fontFamily: 'var(--font-mono)' } }, '🌐 Coming Soon to Chrome Web Store'),
          e('p', { style: { color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6 } }, 'Zen Focus & Guard will soon be available on the official Chrome Web Store for one-click installation. Until then, the .crx download above provides the exact same experience.')
        )
      ),
      e('div', { className: 'post-install' },
        e('div', { className: 'info-card animate-on-scroll' },
          e('div', { className: 'info-icon' }, '📌'),
          e('h4', null, 'Pin to Your Toolbar'),
          e('p', null, 'Click the 🧩 puzzle piece icon in Chrome's top-right corner. Find "Zen Focus & Guard" in the list and click the 📌 pin icon next to it. The ZFG icon will now permanently live in your toolbar.')
        ),
        e('div', { className: 'info-card animate-on-scroll delay-100' },
          e('div', { className: 'info-icon' }, '✅'),
          e('h4', null, 'All 9 Shields Are Active'),
          e('p', null, 'Every feature turns on automatically with smart, tested defaults. Click the toolbar icon anytime to open the popup — toggle individual shields, adjust video enhancement intensity, and fine-tune your focus environment.')
        ),
        e('div', { className: 'info-card warning-card animate-on-scroll delay-200' },
          e('div', { className: 'info-icon' }, '⚠️'),
          e('h4', null, 'Chrome May Show a Security Warning'),
          e('p', null, 'When dragging the .crx file, Chrome may display a warning about installing extensions outside the Web Store. This is standard behavior for all developer-distributed extensions — click "Add extension" to proceed. Zen Focus & Guard does not collect, transmit, or store any personal data. All protection runs locally in your browser.')
        )
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// ABOUT
// ═══════════════════════════════════════════════════════════════
function About() {
  useScrollReveal();

  return e('section', { className: 'about', id: 'about' },
    e('div', { className: 'container' },
      e('div', { className: 'about-card animate-on-scroll' },
        e('div', { className: 'about-header' },
          e('span', { className: 'eyebrow' }, 'Meet the Creator & The Mission'),
          e('h2', null, 'The Mission Behind ', e('span', { className: 'gradient-text' }, 'Zen Focus & Guard')),
          e('p', { className: 'quote' }, '"In an era designed to steal your attention, choosing to focus is your ultimate superpower."')
        ),
        e('div', { className: 'about-body' },
          e('div', { className: 'about-col' },
            e('h3', null, e('span', { className: 'icon' }, '⚠️'), ' ', e('span', { className: 'danger-accent' }, 'The Problem:'), ' Your Attention is Being Stolen'),
            e('p', null, 'Every single second you spend online, multi-billion-dollar algorithms are aggressively fighting for your dopamine. Short-form reels, endless feeds, manipulative ads, and adult distractions aren't accidental — they are ', e('strong', null, 'engineered to break your focus'), ' and drain your potential.'),
            e('p', null, 'We sit down at our screens with high ambitions to code, study, or create. Yet within minutes, invisible digital traps hijack our brain — leaving us exhausted, unfocused, and frustrated by the end of the day.')
          ),
          e('div', { className: 'about-col' },
            e('h3', null, e('span', { className: 'icon' }, '💡'), ' Why I Built Zen Focus & Guard'),
            e('div', { className: 'creator-badge' },
              e('img', { src: 'icons/icon48.png', alt: 'Yousuf Hasan' }),
              e('div', { className: 'info' },
                e('span', { className: 'name' }, 'Yousuf Hasan'),
                e('span', { className: 'role' }, 'Developer • Zen Focus & Guard')
              )
            ),
            e('p', null, 'Like millions of creators, students, and professionals, I experienced the mental exhaustion of digital noise firsthand. I realized that standard productivity advice wasn't working because our ', e('strong', null, 'digital environment itself was hostile to focus'), '.'),
            e('p', null, "I didn't want to install 5 different heavy, privacy-invasive extensions just to get a clean, quiet browser. So I built a single, unified, lightweight sanctuary: ", e('strong', null, 'Zen Focus & Guard'), '.')
          )
        ),
        e('div', { className: 'about-mission animate-on-scroll' },
          e('h3', null, '🛡️ Designed for Deep Work, Guarded for Peace of Mind'),
          e('div', { className: 'mission-grid' },
            e('div', { className: 'mission-item' },
              e('div', { className: 'm-icon' }, '🚫'),
              e('h4', null, 'Addiction Neutralization'),
              e('p', null, 'Eliminates high-dopamine traps like Shorts, Reels, and adult sites at the root level.')
            ),
            e('div', { className: 'mission-item' },
              e('div', { className: 'm-icon' }, '⚡'),
              e('h4', null, 'Speed & Bandwidth'),
              e('p', null, 'Built-in ad blocker wipes intrusive networks and speeds up page loads with zero overhead.')
            ),
            e('div', { className: 'mission-item' },
              e('div', { className: 'm-icon' }, '🎨'),
              e('h4', null, 'Enhanced Visuals'),
              e('p', null, 'Custom video enhancer makes educational content richer, clearer, and less eye-straining.')
            ),
            e('div', { className: 'mission-item' },
              e('div', { className: 'm-icon' }, '🔒'),
              e('h4', null, 'Silent Privacy'),
              e('p', null, 'Blocks invisible trackers and cookie stripping runs locally — zero personal data stored.')
            )
          )
        ),
        e('div', { className: 'about-footer' },
          e('p', null, 'I believe software should empower your mind, not manipulate your brain chemistry. If you are tired of end-of-day brain fog and ready to reclaim ', e('span', { className: 'highlight' }, '2+ hours of lost productivity every day'), ', Zen Focus & Guard was built specifically for you.'),
          e('p', { className: 'highlight' }, "Let's build a cleaner, quieter, and more purposeful web together."),
          e('div', { className: 'creator-name' }, 'Yousuf Hasan'),
          e('div', { className: 'creator-role' }, 'Developer • Designer • Focus Advocate')
        )
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// FEEDBACK
// ═══════════════════════════════════════════════════════════════
function Feedback() {
  useScrollReveal();

  return e('section', { className: 'feedback', id: 'feedback' },
    e('div', { className: 'container' },
      e('div', { className: 'feedback-card animate-on-scroll' },
        e('span', { className: 'eyebrow' }, 'Your Voice Matters'),
        e('h2', null, 'Help Us Improve'),
        e('p', null, "Found a bug? Have a feature idea? Or just want to share how Zen Focus & Guard changed your workflow? I'd love to hear from you directly."),
        e('a', {
          href: 'https://docs.google.com/forms/d/e/1FAIpQLSdAoHTr-zL1dEPmPmqO2QB_wNm9ew9BiUKEkgNr1RK3jJNXDg/viewform?usp=header',
          target: '_blank',
          className: 'feedback-btn'
        }, e('span', null, '💬'), ' Share Feedback / Report Bug')
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════════
function Footer() {
  function scrollTo(id) {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return e('footer', null,
    e('div', { className: 'container' },
      e('div', { className: 'footer-grid' },
        e('div', { className: 'footer-brand' },
          e('div', { className: 'brand-logo' },
            e('img', { src: 'icons/icon128.png', alt: 'Zen Focus & Guard' }),
            e('span', null, 'ZEN FOCUS & GUARD')
          ),
          e('p', null, 'The all-in-one digital shield for deep work. Block distractions, enhance focus, guard your privacy.'),
          e('div', { className: 'social-links' },
            e('a', { href: '#', title: 'Facebook (coming soon)', 'aria-label': 'Facebook' },
              e('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                e('path', { d: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' })
              )
            ),
            e('a', { href: '#', title: 'YouTube (coming soon)', 'aria-label': 'YouTube' },
              e('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                e('path', { d: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' })
              )
            ),
            e('a', { href: '#', title: 'Instagram (coming soon)', 'aria-label': 'Instagram' },
              e('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                e('path', { d: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z' })
              )
            ),
            e('a', { href: 'https://github.com/hasanyousuf044-code', target: '_blank', title: 'GitHub', 'aria-label': 'GitHub' },
              e('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'currentColor' },
                e('path', { d: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' })
              )
            )
          )
        ),
        e('div', { className: 'footer-col' },
          e('h4', null, 'Quick Links'),
          e('ul', null,
            e('li', null, e('a', { href: '#', onClick: function(e) { e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'}); } }, 'Home')),
            e('li', null, e('a', { href: '#features', onClick: function(e) { e.preventDefault(); scrollTo('#features'); } }, 'Features')),
            e('li', null, e('a', { href: '#install', onClick: function(e) { e.preventDefault(); scrollTo('#install'); } }, 'Install')),
            e('li', null, e('a', { href: '#about', onClick: function(e) { e.preventDefault(); scrollTo('#about'); } }, 'About'))
          )
        ),
        e('div', { className: 'footer-col' },
          e('h4', null, 'Company'),
          e('ul', null,
            e('li', null, e('a', { href: '#about', onClick: function(e) { e.preventDefault(); scrollTo('#about'); } }, 'About Us')),
            e('li', null, e('a', { href: 'privacy.html' }, 'Privacy Policy')),
            e('li', null, e('a', { href: 'terms.html' }, 'Terms & Conditions')),
            e('li', null, e('a', { href: 'https://docs.google.com/forms/d/e/1FAIpQLSdAoHTr-zL1dEPmPmqO2QB_wNm9ew9BiUKEkgNr1RK3jJNXDg/viewform?usp=header', target: '_blank' }, 'Feedback'))
          )
        ),
        e('div', { className: 'footer-col footer-contact' },
          e('h4', null, 'Contact Us'),
          e('p', null,
            e('span', { className: 'icon' },
              e('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' },
                e('path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }),
                e('circle', { cx: 12, cy: 10, r: 3 })
              )
            ),
            ' Narsingdi, Tawadi, Dhaka, Bangladesh'
          ),
          e('p', null, e('span', { className: 'icon' }, '📞'), ' +880 1XXX-XXXXXX'),
          e('p', null, e('span', { className: 'icon' }, '✉️'), ' yousuf@zenfocusguard.com')
        )
      ),
      e('div', { className: 'footer-bottom' },
        e('p', null, '© 2026 Zen Focus & Guard. All rights reserved.'),
        e('p', { className: 'dev-credit' }, 'Developed by ', e('a', { href: 'https://github.com/hasanyousuf044-code', target: '_blank' }, 'Yousuf Hasan'))
      )
    )
  );
}

// ═══════════════════════════════════════════════════════════════
// SCROLL REVEAL HOOK
// ═══════════════════════════════════════════════════════════════
function useScrollReveal() {
  useEffect(function() {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.animate-on-scroll').forEach(function(el) { observer.observe(el); });
    return function() { observer.disconnect(); };
  }, []);
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════
function App() {
  return e(React.Fragment, null,
    e(Navbar),
    e(Hero),
    e(CrisisStats),
    e(Features),
    e(Showcase),
    e(Install),
    e(About),
    e(Feedback),
    e(Footer)
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(e(App));
