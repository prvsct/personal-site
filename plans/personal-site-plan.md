# Pedro Roveri Scatimburgo - Personal Site Plan

## Overview

A single-page personal portfolio site with a **tasteful brutalist aesthetic** combining modern editorial typography, print-like layouts, and a muted color palette with strategic accent colors.

---

## Design System

### Color Palette

Mixed palette using Palette 1 as base with Palette 2 deep teal for headlines:

| Token | Hex | Usage |
|-------|-----|-------|
| `--paper` | #FFFDF2 | Background, base |
| `--warm-gray` | #EDEBDF | Cards, subtle backgrounds |
| `--slate` | #606E61 | Body text, secondary elements |
| `--sage` | #A6C5A6 | Decorative accents, tags |
| `--brick` | #BA2D24 | Primary accent, CTAs, links hover |
| `--teal` | #09504B | Headlines, brand text |

### Typography

```
Headline Serif:    Crimson Pro (Google Fonts) - high-character editorial feel
UI/Mono:           JetBrains Mono (Google Fonts) - utilitarian, clean
Body Sans:         Inter (Google Fonts) - readable, modern grotesk
```

**Type Scale:**
- H1: 4.5rem / 72px - Very large, editorial headlines
- H2: 2.5rem / 40px - Section headers
- H3: 1.5rem / 24px - Subsection headers
- Body: 1.125rem / 18px - Comfortable reading
- Small/Meta: 0.875rem / 14px - Dates, labels, captions

### Layout Principles

- **Magazine column width**: max-width 720px for reading content
- **Generous whitespace**: 8rem+ section padding
- **Strong hierarchy**: oversized H1s, tight subheads
- **Restrained dividers**: thin 1px rules, subtle borders
- **Grid**: CSS Grid for experience/education cards

---

## Site Architecture

```
index.html          # Single-page site
css/
  └── styles.css    # All styles with CSS custom properties
js/
  └── main.js       # Smooth scroll, subtle animations
assets/
  └── icons/        # SVG icons for social links
```

---

## Section Structure

```mermaid
flowchart TD
    A[Navigation - Fixed minimal nav] --> B[Hero Section]
    B --> C[About Section]
    C --> D[Experience Timeline]
    D --> E[Education]
    E --> F[Publications]
    F --> G[Skills/Tools]
    G --> H[Contact/Footer]
```

### 1. Navigation
- Fixed top bar, transparent until scroll
- Logo/Name on left
- Section links on right: About, Experience, Research, Publications, Contact
- Smooth scroll behavior

### 2. Hero Section
- Full viewport height
- Large editorial headline: Pedro Roveri Scatimburgo
- Subtitle in mono: Research Economist @ Stone
- Tagline: MSc Economics FGV-EESP | Data Science and Causal Inference
- Subtle scroll indicator

### 3. About Section
- Magazine-width column
- Professional summary from LinkedIn
- Key focus areas as styled tags

### 4. Experience Timeline
- Vertical timeline with alternating cards
- Each card contains:
  - Role title in teal
  - Company and date range in mono
  - Bullet points of responsibilities
- Companies: Stone, IDB, FGV EESP, CEPER USP, LEPES USP

### 5. Education
- Two-column grid on desktop
- FGV EESP - MSc Economics
- USP - BSc Economics with honors

### 6. Research
- Featured dissertation with editorial styling
- **Dissertation**: The China Shock and the Geographic Dispersion of Innovation in Brazil
- Research interests as styled cards:
  - Causal Inference & Quasi-Experimental Methods
  - International Trade & Development Economics
  - Public Policy Evaluation
  - Fintech & Payment Systems Analytics
- Brief description of methodological focus

### 8. Publications
- Clean list with hover effects
- IDB publication on teacher recruitment
- Manchester School paper on currency returns

### 9. Skills/Tools
- Grouped by category with subtle tags
- Methods: Causal Inference, A/B Testing, Econometrics, Time Series
- Tools: R, SQL, Python, Stata
- Domains: Fintech, Public Policy, International Trade

### 10. Interests
Editorial-styled section with personal intellectual identity:

**Intellectual Focus**
- Policy-wonk and pro-market liberal tradition
- Progress Studies: accelerating scientific and technological innovation
- Economics, Geopolitics, and Institutional Design

**Core Themes** (styled as cards)
- Economics & Geopolitics
- Progress Studies
- Institutional Design

**High-Signal Reading** (styled as a curated list)
- Scott Alexander (Astral Codex Ten)
- Noah Smith (Noahpinion)
- Matt Yglesias (Slow Boring)
- Tyler Cowen (Marginal Revolution)
- Jason Crawford (The Roots of Progress)
- Patrick Collison
- Works in Progress, Institute for Progress

**Downtime** (subtle footer note)
- Science Fiction & High Fantasy literature
- Dungeons & Dragons

### 11. Contact/Footer
- Centered, minimal
- Social links: Email, LinkedIn, GitHub
- SVG icons with hover animation
- Copyright line in mono

---

## Animations and Interactions

All animations are **minimal and tasteful**:

1. **Scroll-triggered fade-in**: Elements fade up as they enter viewport
2. **Hover states**: Links get brick-red underline, cards get subtle shadow
3. **Smooth scroll**: CSS scroll-behavior: smooth
4. **Navigation**: Background opacity changes on scroll

---

## Responsive Breakpoints

| Breakpoint | Behavior |
|------------|----------|
| Desktop 1200px+ | Full layout, timeline alternates |
| Tablet 768-1199px | Stacked timeline, 2-col education |
| Mobile <768px | Single column, hamburger nav |

---

## File Structure

```
personal-site/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── icons/
│       ├── email.svg
│       ├── linkedin.svg
│       └── github.svg
├── plans/
│   └── personal-site-plan.md
├── Linkedin.txt
└── README.md
```

---

## Content Mapping from LinkedIn

### Hero
- **Name**: Pedro Roveri Scatimburgo
- **Title**: Research Economist @ Stone
- **Tagline**: MSc Economics FGV-EESP | Data Science and Causal Inference

### About
Full professional summary paragraph from LinkedIn profile.

### Experience
1. **Stone** - Research Economist - May 2024 - Present
2. **Inter-American Development Bank** - Economics Consultant - Feb 2023 - Jan 2025
3. **FGV EESP** - Teaching Assistant - Sep 2023 - Oct 2023
4. **CEPER USP** - Data Analyst - Jul 2019 - Dec 2020
5. **LEPES USP** - Data Analyst - Sep 2018 - Aug 2019

### Education
1. **FGV EESP** - MSc Economics - 2022-2023
   - Dissertation: The China Shock and the Geographic Dispersion of Innovation in Brazil
2. **USP** - BSc Economics - 2017-2021
   - Highest GPA Award - Best Student in Economics 2021

### Publications
1. Como as redes municipais e estaduais selecionam e alocam seus professores? - IDB, Jun 2024
2. Currency returns and systematic risk - The Manchester School, Jul 2022

### Skills
- Causal Inference, Econometrics, Time Series Analysis
- R, SQL, Python
- A/B Testing, Difference-in-Differences, Synthetic Control Methods

---

## Next Steps

1. Create [`index.html`](index.html) with semantic HTML structure
2. Create [`css/styles.css`](css/styles.css) with design system
3. Create [`js/main.js`](js/main.js) with smooth scroll and animations
4. Create SVG icons for social links
5. Test responsive design across breakpoints
