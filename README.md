# Bou Saada — City of Happiness

An immersive digital tourism portal showcasing **Bou Saada**, the Algerian oasis known as the *"City of Happiness"*. Built with React, Vite, Tailwind CSS, Framer Motion, and Lenis, the site blends local heritage, history, cinema, gastronomy, and accommodations into a smooth, interactive storytelling experience.

**Live Demo:** [https://bous-sada.netlify.app/](https://bous-sada.netlify.app/)

## Features

- **Editorial Desert Aesthetic**: Warm gold-and-sand design system with custom cursor, preloader, parallax imagery, and split-text reveal animations.
- **Interactive Isometric Map**: Custom interactive map (`InteractiveMap.jsx`) highlighting landmarks such as Moulin Ferrero, the Étienne Dinet Museum, and the Old Medina.
- **Smooth Scrolling & Motion**: Powered by `lenis` and `framer-motion` with automatic support for `prefers-reduced-motion`.
- **Trilingual Support**: Full localization in **French, English, and Arabic** via `LanguageContext` and `src/i18n/translations.js`.
- **Adaptive Layouts**: Dedicated desktop (`AppDesktop.jsx`) and mobile (`AppMobile.jsx`) experiences tailored to screen size.
- **Curated Local Sections**: Dedicated modules for History, Heritage, Attractions, Cinema, Gastronomy (Zviti, Chakhchoukha, Mahjouba, etc.), Where to Sleep, Practical Guide, and Testimonials.

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS 4, `clsx`, `tailwind-merge`
- **Animation & Scrolling**: Framer Motion 12, Lenis
- **Icons**: Lucide React
- **Linting**: ESLint 9

## Project Structure

```text
boussada-city/
├── index.html
├── public/                      # Optimized WebP photography & favicon
└── src/
    ├── App.jsx                  # MotionConfig, LanguageProvider & viewport switch
    ├── AppDesktop.jsx           # Desktop layout
    ├── AppMobile.jsx            # Mobile layout
    ├── context/LanguageContext.jsx
    ├── i18n/translations.js     # FR / EN / AR translations
    └── components/
        ├── Hero.jsx
        ├── InteractiveMap.jsx
        ├── History.jsx
        ├── Heritage.jsx
        ├── Attractions.jsx
        ├── Cinema.jsx
        ├── Gastronomy.jsx
        ├── WhereToSleep.jsx
        ├── PracticalGuide.jsx
        ├── Testimonials.jsx
        └── ui/                  # MagneticButton, ParallaxImage, RevealText, SplitText, VelocityScroll
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
git clone https://github.com/one-DHia/boussada-city.git
cd boussada-city
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Author

Developed by **NB.DHIA** ([one-DHia](https://github.com/one-DHia)) as a tribute to the heritage and beauty of the Algerian Sahara.
