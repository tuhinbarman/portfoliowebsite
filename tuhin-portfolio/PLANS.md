# Implementation plan

Use this file as the milestone tracker. Mark an item complete only after verifying it; record approved design and remaining blockers.

- [x] Prepare repository scaffold, context documents and agent skills (starter delivered).
- [x] Validate starter dependency installation, lint, unit tests and production build in the preparation environment.
- [ ] Repeat setup and browser smoke tests on your own machine.
- [x] Owner provides resume and approves public content.
- [x] Inspect inspiration websites/screenshots; propose three original concepts.
- [x] Owner approves visual direction and updated design specification.
- [x] Implement navigation and hero.
- [x] Implement selected personal projects and enterprise projects and project storytelling.
- [x] Implement experience, skills, education and awards.
- [x] Implement about, contact and footer. Resume download omitted pending public-download review.
- [x] Refine responsive layouts and motion.
- [x] Implement hovering effect for all the cards when cursor on top.
- [ ] Run UI review across viewport sizes; keyboard and reduced-motion checks.
- [ ] Finalize SEO, assets, content accuracy and performance.
- [ ] Run complete verification and obtain owner's deployment approval.
- [ ] Deploy to approved static host and verify published site.

## Decisions and status

- Stack: React + JavaScript/JSX, Vite, Tailwind, Motion and Lucide.
- Design: owner-approved Systems editorial direction; dark background, monochrome hero portrait and lime accents per docs/DESIGN.md.
- Resume: supplied PDF used for visible professional facts. Both PDFs in public/ are copied by Vite despite having no download link. Resolve before publishing.
- References: used the supplied screenshot for the portrait and grid treatment. See docs/REFERENCES.md.
- Implementation: React, JavaScript/JSX, Vite, Tailwind CSS v4, Motion, and Lucide React.
- Preparation verification: npm ci, lint, all 3 unit tests and production build passed. Browser smoke tests could not run because Chromium was unavailable and the browser download was blocked. Repeat on your machine.
- Hero and card verification: lint and production build passed. Chrome showed no horizontal overflow at 320, 375, 768, 1024 and 1440 px. Keyboard menu activation passed at 375 px. All eight card styles changed color on hover and suppressed lift with reduced motion. The current package has no test script.
- Personal projects now follow the two enterprise cards. The backend résumé lists one personal project, YouTube Trending Data Pipeline. Its GitHub URL returned HTTP 200. Lint, build and Chrome checks passed across the five target widths, including link focus and a desktop hover check.
- Cards slide up 48px on first entry and retain the independent hover lift. Verified simultaneous animation and hover plus repeat scrolling at 375 and 1440px in Chrome. Reduced motion showed all 14 cards immediately at 768px. Lint and build passed.
