# Zen Focus & Guard — Landing Page v2

A production-grade, psychologically optimized landing page built with **React 18**, **JSX**, and **modern CSS**.

## Tech Stack
- **React 18** (via CDN — no build step required)
- **JSX** (transpiled by Babel standalone in browser)
- **Vanilla CSS** (custom design system matching extension UI)
- **HTML5**

## File Structure
```
zen-focus-landing/
├── index.html          # Main landing page
├── terms.html          # Terms & Conditions
├── privacy.html        # Privacy Policy
├── css/
│   └── styles.css      # All styles (design system)
├── js/
│   └── app.js          # React application (components)
├── icons/              # ADD YOUR ICON FILES HERE
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Setup Instructions

### 1. Add Your Icons
Copy your extension icon files into the `icons/` folder:
- `icons/icon32.png` — Favicon
- `icons/icon48.png` — About section creator badge
- `icons/icon128.png` — Hero logo, navbar, footer

### 2. Open the Page
Simply open `index.html` in any modern browser. No server or build process needed.

Or serve it locally:
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve .

# PHP
php -S localhost:8000
```

### 3. Add the Download File
When you have the `.crx` extension file:
1. Place it in the root folder (e.g., `zen-focus-guard.crx`)
2. Open `js/app.js`
3. Find the `handleDownload` function in the `Install` component
4. Replace the `alert()` with:
   ```javascript
   window.location.href = 'zen-focus-guard.crx';
   ```

### 4. Add Screenshots
When you receive the screenshots, replace the `.screenshot-placeholder` divs in the `Showcase` and `Install` components with `<img>` tags.

### 5. Update Contact Info
In the `Footer` component, update:
- Phone number
- Email address
- Social media links (remove `href="#"` placeholders)

## Pages
- **index.html** — Main landing page with all sections
- **terms.html** — Terms of Use & Intellectual Property Notice
- **privacy.html** — Full Privacy Policy

## What's Included
- **Crisis Stats Section** — "Attention Crisis" stats (3+ hours, 54× interrupts, 23min refocus)
- **Rounded Download Button** — Cyan/mint rounded button
- **Compact About Section** — Two-column layout with mission cards
- **Post-Install Cards** — Pin to toolbar, All shields active, Chrome security warning
- **Chrome Web Store Notice** — "Coming Soon" banner in install section
- **Professional Footer** — 4-column layout with brand, quick links, company, contact
- **Terms & Privacy Pages** — Full legal pages matching the design system
- **GitHub Icon** — Official GitHub SVG icon linked to your profile
- **Home Nav Link** — Added to navbar and mobile menu

## Browser Compatibility
- Chrome / Edge / Brave (recommended)
- Firefox
- Safari
- Mobile browsers

## License
© 2026 Yousuf Hasan. All rights reserved.
