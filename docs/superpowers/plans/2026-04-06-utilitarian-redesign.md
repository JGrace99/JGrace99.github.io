# Utilitarian Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refactor the portfolio to a Swiss/International typographic utilitarian aesthetic with a dark hero/footer, light content sections, IBM Plex Sans typography, hard-rectangle components, and a decorative barcode in the hero.

**Architecture:** CSS full overhaul (`styles.css`) + additive HTML changes (`index.html`). The JS (`script.js`) and all section structure remain untouched. HTML changes are: font link swap, section title text updates, hero restructured to two-column with a new barcode div.

**Tech Stack:** Vanilla HTML/CSS/JS, IBM Plex Sans (Google Fonts), Jest + jsdom for tests.

---

## Pre-existing Note

The test file checks `src="/img/JackG_2026_v1.pdf"` but `index.html` currently has `src="/img/Jack_Grace_Resume.pdf"`. This mismatch is pre-existing and **out of scope**. Do not fix it — leave those tests failing as they are now.

---

## File Map

| File | Change |
|------|--------|
| `index.html` | Swap font link; update 4 section titles; restructure hero to two-column; add `.hero-barcode` SVG |
| `styles.css` | Full overhaul: variables, global rules, nav, hero, about, skills, projects, resume, footer, responsive |
| `portfolio.test.js` | Add tests for new HTML structure (section label format, barcode element, hero layout) |

---

## Task 1: Write Failing Tests for New HTML Structure

**Files:**
- Modify: `portfolio.test.js`

- [ ] **Step 1: Add tests for section title format, hero barcode, and hero layout**

Replace the entire contents of `portfolio.test.js` with:

```js
/**
 * @jest-environment jsdom
 */

const fs = require('fs');
const path = require('path');

describe('Portfolio Website', () => {
  let document;

  beforeEach(() => {
    const html = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf8');
    document = new DOMParser().parseFromString(html, 'text/html');
  });

  describe('Resume Section', () => {
    test('correctly embeds the PDF file', () => {
      const resumeEmbed = document.querySelector('.resume-embedded');

      expect(resumeEmbed).not.toBeNull();
      expect(resumeEmbed.tagName.toLowerCase()).toBe('embed');
      expect(resumeEmbed.getAttribute('src')).toBe('/img/JackG_2026_v1.pdf');
      expect(resumeEmbed.getAttribute('type')).toBe('application/pdf');
    });

    test('download button initiates PDF download', () => {
      const downloadButton = document.querySelector('.resume-content a[download]');

      expect(downloadButton).not.toBeNull();
      expect(downloadButton.getAttribute('href')).toBe('/img/JackG_2026_v1.pdf');
      expect(downloadButton.hasAttribute('download')).toBe(true);
      expect(downloadButton.getAttribute('download')).toBe('Jack_Grace_Resume');
      expect(downloadButton.textContent.trim()).toBe('Download');
    });
  });

  describe('Profile Picture', () => {
    test('displays correctly using the correct image source', () => {
      const profilePicture = document.querySelector('.about-image .image-placeholder');

      expect(profilePicture).not.toBeNull();
      expect(profilePicture.tagName.toLowerCase()).toBe('img');
      expect(profilePicture.getAttribute('src')).toBe('img/profilePicture.jpg');
      expect(profilePicture.getAttribute('alt')).toBe('profile picture');
    });
  });

  describe('Utilitarian Design Structure', () => {
    test('section titles use utilitarian label format with § prefix', () => {
      const titles = Array.from(document.querySelectorAll('.section-title'));
      const utilitarian = titles.filter(t => t.textContent.trim().startsWith('§'));
      expect(utilitarian.length).toBe(4);
    });

    test('hero contains a barcode element', () => {
      const barcode = document.querySelector('.hero-barcode');
      expect(barcode).not.toBeNull();
    });

    test('hero barcode contains an SVG', () => {
      const svg = document.querySelector('.hero-barcode svg');
      expect(svg).not.toBeNull();
    });

    test('hero contains a hero-text wrapper', () => {
      const heroText = document.querySelector('.hero-text');
      expect(heroText).not.toBeNull();
    });

    test('hero contains a hero-label element', () => {
      const label = document.querySelector('.hero-label');
      expect(label).not.toBeNull();
      expect(label.textContent.trim()).toBe('PORTFOLIO — 2026');
    });
  });
});
```

- [ ] **Step 2: Run tests to verify new tests fail**

```bash
npm test
```

Expected: The 5 new tests in "Utilitarian Design Structure" fail. The pre-existing Resume and Profile Picture tests fail due to the pre-existing PDF path mismatch — that is expected and unchanged.

- [ ] **Step 3: Commit failing tests**

```bash
git add portfolio.test.js
git commit -m "test: add failing tests for utilitarian HTML structure"
```

---

## Task 2: Update HTML — Font, Section Titles, Hero Structure, Barcode

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Swap Google Fonts from Inter to IBM Plex Sans**

In `index.html`, replace lines 8–13:

```html
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
```

With:

```html
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
```

- [ ] **Step 2: Restructure the hero section**

Replace the entire `<section id="hero" class="hero">` block (lines 33–47) with:

```html
    <section id="hero" class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-label">PORTFOLIO — 2026</p>
          <h1 class="hero-name">Jack Grace</h1>
          <h2 class="hero-title">Software Engineer</h2>
          <p class="hero-description">
            Toronto based Software Engineer with a growing passion for data
            engineering and database architecture, bringing a unique persepctive
            from my
            <span class="highlight">Molecular Biology & Biotechnology</span> and
            <span class="highlight">Software Engineering</span> background.
          </p>
          <a href="#projects" class="btn btn-primary">View My Work</a>
        </div>
        <div class="hero-barcode" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="120" height="60" viewBox="0 0 120 60">
            <rect x="0"   y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="4"   y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="7"   y="0" width="3" height="60" fill="#FBF9F5"/>
            <rect x="12"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="15"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="20"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="24"  y="0" width="4" height="60" fill="#FBF9F5"/>
            <rect x="30"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="33"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="37"  y="0" width="3" height="60" fill="#FBF9F5"/>
            <rect x="42"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="46"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="50"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="54"  y="0" width="3" height="60" fill="#FBF9F5"/>
            <rect x="59"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="63"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="67"  y="0" width="4" height="60" fill="#FBF9F5"/>
            <rect x="73"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="76"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="80"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="84"  y="0" width="3" height="60" fill="#FBF9F5"/>
            <rect x="89"  y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="93"  y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="97"  y="0" width="3" height="60" fill="#FBF9F5"/>
            <rect x="102" y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="105" y="0" width="2" height="60" fill="#FBF9F5"/>
            <rect x="109" y="0" width="4" height="60" fill="#FBF9F5"/>
            <rect x="115" y="0" width="1" height="60" fill="#FBF9F5"/>
            <rect x="118" y="0" width="2" height="60" fill="#FBF9F5"/>
          </svg>
          <p class="barcode-label">JG-2026-SWE</p>
          <p class="barcode-sub">TORONTO, CA</p>
        </div>
      </div>
    </section>
```

- [ ] **Step 3: Update the About section title**

Change line 51:
```html
        <h2 class="section-title">About Me</h2>
```
To:
```html
        <h2 class="section-title">§ 01 — PROFILE</h2>
```

- [ ] **Step 4: Update the Skills section title**

Change line 97:
```html
        <h2 class="section-title">Skills & Technologies</h2>
```
To:
```html
        <h2 class="section-title">§ 02 — CAPABILITIES</h2>
```

- [ ] **Step 5: Update the Projects section title**

Change line 142:
```html
        <h2 class="section-title">Featured Projects</h2>
```
To:
```html
        <h2 class="section-title">§ 03 — WORK</h2>
```

- [ ] **Step 6: Update the Resume section title**

Change line 387:
```html
        <h2 class="section-title">Resume</h2>
```
To:
```html
        <h2 class="section-title">§ 04 — RESUME</h2>
```

- [ ] **Step 7: Run tests to verify new HTML tests pass**

```bash
npm test
```

Expected: All 5 "Utilitarian Design Structure" tests pass. Resume/PDF tests remain failing (pre-existing issue, unchanged).

- [ ] **Step 8: Commit HTML changes**

```bash
git add index.html portfolio.test.js
git commit -m "feat: update HTML for utilitarian layout — barcode, section labels, IBM Plex Sans"
```

---

## Task 3: CSS Variables, Global Rules, Buttons, Section Titles

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the CSS Variables & Reset block**

Replace lines 1–17 (`:root` block) with:

```css
/* ============================================
   CSS Variables & Reset
   ============================================ */
:root {
    --color-bg: #0D0D0D;
    --color-surface: #FBF9F5;
    --color-primary: #4B0082;
    --color-secondary: #2B4C7E;
    --color-tertiary: #007ACC;
    --color-ink: #1C1C1C;
    --color-muted: #A09C96;
    --color-rule: #D0CCC6;
    --color-surface-text: #FBF9F5;
    --font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, sans-serif;
    --transition: all 0.15s ease;
}
```

- [ ] **Step 2: Update body styles**

Replace the `body` rule (lines 32–37):

```css
body {
    font-family: var(--font-family);
    background-color: var(--color-bg);
    color: var(--color-surface-text);
    line-height: 1.5;
    overflow-x: hidden;
}
```

- [ ] **Step 3: Update section-title styles**

Replace the `.section-title` and `.section-title::after` rules (lines 52–67):

```css
.section-title {
    font-size: 0.8rem;
    font-weight: 600;
    margin-bottom: 48px;
    display: block;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--color-primary);
}

.section-title::after {
    display: none;
}
```

- [ ] **Step 4: Update button styles**

Replace the `.btn`, `.btn-primary`, `.btn-primary:hover` rules (lines 69–90):

```css
.btn {
    display: inline-block;
    padding: 14px 28px;
    border-radius: 0;
    font-weight: 500;
    text-decoration: none;
    transition: var(--transition);
    cursor: pointer;
    border: 2px solid var(--color-primary);
    font-size: 0.85rem;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}

.btn-primary {
    background-color: var(--color-primary);
    color: var(--color-surface-text);
}

.btn-primary:hover {
    background-color: var(--color-secondary);
    border-color: var(--color-secondary);
    transform: none;
    box-shadow: none;
}
```

- [ ] **Step 5: Update highlight class**

Replace `.highlight` rule (lines 92–95):

```css
.highlight {
    font-weight: 600;
    color: var(--color-surface-text);
}
```

- [ ] **Step 6: Run tests**

```bash
npm test
```

Expected: Same pass/fail as after Task 2. No regressions.

- [ ] **Step 7: Commit**

```bash
git add styles.css
git commit -m "feat: CSS variables, global rules, buttons, section titles — utilitarian base"
```

---

## Task 4: Navigation CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Navigation CSS block**

Replace the entire `/* Navigation */` section (lines 99–182):

```css
/* ============================================
   Navigation
   ============================================ */
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-primary);
}

.nav-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 70px;
}

.nav-logo {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--color-tertiary);
    text-decoration: none;
    transition: var(--transition);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.nav-logo:hover {
    color: var(--color-primary);
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 32px;
}

.nav-link {
    color: var(--color-surface-text);
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 500;
    transition: var(--transition);
    position: relative;
    text-transform: uppercase;
    letter-spacing: 0.1em;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: var(--color-primary);
    transition: var(--transition);
}

.nav-link:hover,
.nav-link.active {
    color: var(--color-tertiary);
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 5px;
}

.nav-toggle span {
    width: 25px;
    height: 2px;
    background-color: var(--color-surface-text);
    transition: var(--transition);
}
```

- [ ] **Step 2: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian navigation CSS"
```

---

## Task 5: Hero CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Hero Section CSS block**

Replace the entire `/* Hero Section */` block (lines 184–228):

```css
/* ============================================
   Hero Section
   ============================================ */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: 0 24px;
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-primary);
}

.hero-content {
    max-width: 1100px;
    margin: 0 auto;
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 48px;
    animation: fadeInUp 1s ease;
}

.hero-text {
    flex: 1;
}

.hero-label {
    color: var(--color-tertiary);
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin-bottom: 16px;
}

.hero-greeting {
    display: none;
}

.hero-name {
    font-size: clamp(3rem, 10vw, 6rem);
    font-weight: 700;
    line-height: 1.0;
    margin-bottom: 8px;
    color: var(--color-surface-text);
    text-transform: uppercase;
    letter-spacing: 0.02em;
}

.hero-title {
    font-size: clamp(1rem, 3vw, 1.5rem);
    font-weight: 600;
    color: var(--color-primary);
    margin-bottom: 24px;
    text-transform: uppercase;
    letter-spacing: 0.1em;
}

.hero-description {
    font-size: 1rem;
    color: var(--color-muted);
    max-width: 480px;
    margin-bottom: 40px;
    line-height: 1.7;
}

.hero-barcode {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
}

.barcode-label {
    font-size: 0.65rem;
    color: var(--color-muted);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin: 0;
}

.barcode-sub {
    font-size: 0.6rem;
    color: var(--color-muted);
    letter-spacing: 0.15em;
    text-transform: uppercase;
    margin: 0;
}
```

- [ ] **Step 2: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian hero CSS — two-column layout, barcode, dark background"
```

---

## Task 6: About Section CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the About Section CSS block**

Replace the entire `/* About Section */` block (lines 230–283):

```css
/* ============================================
   About Section
   ============================================ */
.about {
    background-color: var(--color-surface);
    border-top: 1px solid var(--color-primary);
}

.about-content {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 48px;
    align-items: start;
}

.about-text p {
    color: var(--color-ink);
    margin-bottom: 16px;
    line-height: 1.6;
}

.about-image {
    display: flex;
    justify-content: center;
}

.image-wrapper {
    position: relative;
}

.image-wrapper::before {
    display: none;
}

.image-placeholder {
    width: 288px;
    height: 360px;
    display: block;
    object-fit: cover;
    border-radius: 0;
    border: 2px solid var(--color-primary);
}
```

- [ ] **Step 2: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian about section CSS — hard border photo, light surface"
```

---

## Task 7: Skills Section CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Skills Section CSS block**

Replace the entire `/* Skills Section */` block (lines 285–335):

```css
/* ============================================
   Skills Section
   ============================================ */
.skills {
    background-color: var(--color-surface);
    border-top: 1px solid var(--color-rule);
}

.skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 32px;
}

.skill-category {
    background: var(--color-surface);
    padding: 32px;
    border-radius: 0;
    border: 1px solid var(--color-rule);
    transition: var(--transition);
}

.skill-category:hover {
    border-color: var(--color-primary);
    transform: none;
    box-shadow: none;
}

.skill-category h3 {
    color: var(--color-primary);
    font-size: 0.78rem;
    font-weight: 600;
    margin-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    border-left: 2px solid var(--color-tertiary);
    padding-left: 8px;
}

.skill-list {
    list-style: none;
}

.skill-list li {
    color: var(--color-ink);
    padding: 8px 0;
    position: relative;
    padding-left: 20px;
    font-size: 0.95rem;
}

.skill-list li::before {
    content: '—';
    position: absolute;
    left: 0;
    color: var(--color-tertiary);
}
```

- [ ] **Step 2: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian skills section CSS — hard borders, dash prefixes, light surface"
```

---

## Task 8: Projects Section CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Projects Section CSS block**

Replace the entire `/* Projects Section */` block (lines 337–424):

```css
/* ============================================
   Projects Section
   ============================================ */
.projects {
    background-color: var(--color-surface);
    border-top: 1px solid var(--color-rule);
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, 320px);
    justify-content: center;
    gap: 32px;
}

.project-card {
    background: var(--color-surface);
    border-radius: 0;
    overflow: hidden;
    border: 1px solid var(--color-rule);
    transition: border-left 0.15s ease;
}

.project-card:hover {
    border-left: 3px solid var(--color-primary);
    transform: none;
    box-shadow: none;
}

.project-image {
    height: 280px;
    overflow: hidden;
}

.project-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 0;
}

.project-placeholder {
    width: 100%;
    height: 100%;
    background: var(--color-rule);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-ink);
    font-size: 0.9rem;
}

.project-content {
    padding: 24px;
}

.project-title {
    font-size: 1.05rem;
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--color-ink);
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.project-description {
    color: var(--color-secondary);
    font-size: 0.9rem;
    margin-bottom: 16px;
    line-height: 1.6;
}

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    list-style: none;
    margin-bottom: 20px;
}

.project-tech li {
    font-size: 0.72rem;
    color: var(--color-tertiary);
    background: transparent;
    padding: 3px 8px;
    border-radius: 0;
    border: 1px solid var(--color-tertiary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.project-links {
    display: flex;
    gap: 16px;
}

.project-link {
    color: var(--color-secondary);
    transition: var(--transition);
}

.project-link:hover {
    color: var(--color-primary);
    transform: none;
}
```

- [ ] **Step 2: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian projects section CSS — hard borders, rectangular tags"
```

---

## Task 9: Resume Section, Social Links, and Footer CSS

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Contact/Resume CSS block**

Replace the entire `/* Contact Section */` block (lines 426–471):

```css
/* ============================================
   Resume Section
   ============================================ */
.contact {
    background-color: var(--color-surface);
    border-top: 1px solid var(--color-rule);
}

.resume {
    text-align: center;
}

.resume-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    margin: 0 auto;
}

.resume-container {
    width: 700px;
    height: 900px;
    border: 1px solid var(--color-rule);
    border-radius: 0;
    overflow: hidden;
    flex-shrink: 0;
}

.resume-embedded {
    width: 100%;
    height: 100%;
    border: none;
}

.social-links {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 48px;
}

.social-link {
    color: var(--color-secondary);
    transition: var(--transition);
}

.social-link:hover {
    color: var(--color-primary);
    transform: none;
}
```

- [ ] **Step 2: Replace the Footer CSS block**

Replace the `/* Footer */` block (lines 473–485):

```css
/* ============================================
   Footer
   ============================================ */
.footer {
    padding: 24px;
    text-align: center;
    border-top: 1px solid var(--color-primary);
    background-color: var(--color-bg);
}

.footer p {
    color: var(--color-muted);
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}
```

- [ ] **Step 3: Run tests**

```bash
npm test
```

Expected: No regressions.

- [ ] **Step 4: Commit**

```bash
git add styles.css
git commit -m "feat: utilitarian resume and footer CSS — dark footer bookend, hard borders"
```

---

## Task 10: Responsive CSS Updates

**Files:**
- Modify: `styles.css`

- [ ] **Step 1: Replace the Responsive Design block**

Replace the entire `/* Responsive Design */` block (lines 513–584):

```css
/* ============================================
   Responsive Design
   ============================================ */
@media (max-width: 768px) {
    .nav-menu {
        position: fixed;
        top: 70px;
        left: 0;
        right: 0;
        background: var(--color-bg);
        flex-direction: column;
        align-items: center;
        padding: 32px;
        gap: 24px;
        border-bottom: 1px solid var(--color-primary);
        transform: translateY(-150%);
        transition: var(--transition);
    }

    .nav-menu.active {
        transform: translateY(0);
    }

    .nav-toggle {
        display: flex;
    }

    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }

    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }

    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
    }

    .hero-content {
        flex-direction: column;
        align-items: flex-start;
        gap: 32px;
    }

    .hero-barcode {
        display: none;
    }

    .about-content {
        grid-template-columns: 1fr;
    }

    .about-image {
        order: -1;
    }

    .resume-container {
        width: 100%;
        height: 600px;
    }

    .section {
        padding: 80px 0;
    }

    .section-title {
        font-size: 0.75rem;
    }
}

@media (max-width: 480px) {
    .hero-description {
        font-size: 0.95rem;
    }

    .projects-grid {
        grid-template-columns: 1fr;
    }

    .btn {
        padding: 12px 24px;
    }
}
```

- [ ] **Step 2: Run full test suite**

```bash
npm test
```

Expected: All "Utilitarian Design Structure" tests pass. Pre-existing Resume/PDF path tests remain failing (unchanged).

- [ ] **Step 3: Commit**

```bash
git add styles.css
git commit -m "feat: responsive CSS updates for utilitarian redesign"
```

---

## Self-Review Checklist

- [x] **Font swap** (Task 2 Step 1): IBM Plex Sans link in `index.html` ✓
- [x] **Section titles** (Task 2 Steps 3–6): All 4 titles updated to `§ XX — LABEL` format ✓
- [x] **Barcode** (Task 2 Step 2): `.hero-barcode` SVG added to hero ✓
- [x] **Hero two-column** (Task 2 Step 2 + Task 5): `.hero-text` wrapper + flex row layout ✓
- [x] **Zero border-radius** (Tasks 3–9): All components set to `border-radius: 0` ✓
- [x] **No box-shadow** (Tasks 3–8): All hover states have `box-shadow: none` ✓
- [x] **No transform on hover** (Tasks 3–8): All `transform: translateY(-Xpx)` hover effects removed ✓
- [x] **Dark bookends** (Tasks 4, 5, 9): Nav, hero, footer all use `--color-bg` (`#0D0D0D`) ✓
- [x] **Light sections** (Tasks 6–9): About, Skills, Projects, Resume all use `--color-surface` ✓
- [x] **Photo border** (Task 6): `border: 2px solid var(--color-primary)`, `border-radius: 0` ✓
- [x] **Image-wrapper pseudo-element removed** (Task 6): `display: none` ✓
- [x] **Skill list dash prefix** (Task 7): `content: '—'` in `#007ACC` ✓
- [x] **Skill category left border** (Task 7): `border-left: 2px solid var(--color-tertiary)` on `h3` ✓
- [x] **Project card hover** (Task 8): `border-left: 3px solid var(--color-primary)` ✓
- [x] **Tech tags rectangular** (Task 8): `border-radius: 0`, `border: 1px solid var(--color-tertiary)` ✓
- [x] **Barcode hidden on mobile** (Task 10): `.hero-barcode { display: none }` at 768px ✓
- [x] **CSS variable `--color-bg-secondary` and `--color-card` removed**: Old dark card colors no longer needed — replaced by `--color-surface`. No stale references in new CSS. ✓
- [x] **`--shadow` and `--shadow-lg` removed**: No longer used in new design. ✓
- [x] **`--color-border` removed**: Replaced by `--color-rule` and `--color-primary`. ✓
