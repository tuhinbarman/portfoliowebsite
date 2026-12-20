# Frontend architecture

## Stack

React with JavaScript ES modules and JSX; Vite; Tailwind CSS v4 Vite plugin; Motion via motion/react; Lucide React; ESLint, Prettier, Vitest, Playwright.

## Data flow

Approved resume / project facts → src/data/*.js → section components → reusable UI components → rendered static HTML/JS/CSS in browser.

No runtime API. No authentication, database or server. A contact link uses mailto or an approved external URL; do not simulate successful contact submission.

## Directory responsibility

- src/main.jsx: mount React and load CSS.
- src/App.jsx: compose page sections.
- src/layouts/: page shell, navigation and footer composition.
- src/sections/: hero, projects, experience, skills, about, achievements, contact.
- src/components/: reusable presentational elements.
- src/data/: verified structured public data.
- src/animations/: shared motion presets.
- src/hooks/: reusable React hooks only when useful.
- src/utils/: pure utility functions.
- src/styles/globals.css: Tailwind import, theme tokens and base styles.
- public/: final approved resume, favicon and public media.
- content/: private intake inputs (excluded from Git).
- tests/: Vitest unit tests and Playwright browser tests in separate directories.
- assets/: contains reference images or screenshots for inspirations.

## Data contracts (JavaScript)

profile: { name, headline, summary, links: [{ label, href }], resumeUrl , background user image}
professional projects: { id, title, summary, contribution, technologies, impact, links, image }
personal projects : { id, title, summary, contribution, technologies, impact, links, image }
experience: { id, company, role, start, end, highlights, technologies }
skillGroup: { category, items }
achievement: { title, date, description }
Use null or empty lists for unconfirmed optional values, and omit corresponding UI instead of rendering fake information.

## Performance and accessibility

Use semantic landmarks, anchor navigation, responsive images, lazy-loading below the fold, stable image dimensions, visible focus, accessible names, reduced motion and minimal dependencies. Prefer actual HTML links over JS navigation where feasible.

## Build and test

Vite outputs dist/. ESLint checks JS/JSX; Vitest runs pure unit tests; Playwright starts Vite for browser smoke tests. CI runs these checks on pushes and PRs. Use the included package-lock.json and npm ci for reproducible installs. No auto-deployment is configured.