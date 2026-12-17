# Agent instructions

## Mission and scope

Build Tuhin Barman's original, frontend-only developer portfolio. The owner is learning AI-assisted development; explain significant decisions, trade-offs and verification results.

- Use React, modern JavaScript (ES modules), JSX, Vite, Tailwind CSS v4, Motion and Lucide React.
- No TypeScript, backend, database, API keys, chatbot, AI API or paid service.
- Do not invent resume details, dates, metrics, links, testimonials or project screenshots.
- Use design references for principles, not exact copies; never copy another portfolio's code, images, branding or distinctive layout wholesale.
- Never push, deploy, publish personal data or add dependencies beyond the agreed stack without approval.

## Context map

Read the relevant files before changing code:

- README.md: setup and project operating instructions.
- docs/PRD.md: scope and acceptance criteria.
- docs/DESIGN.md: visual identity, accessibility and responsive rules.
- docs/REFERENCES.md: reference URLs, inspiration and review process.
- docs/ARCHITECTURE.md: component and content conventions.
- PLANS.md: milestones and status.
- content/README.md: resume intake and verification.
- docs/CODEX_WORKFLOW.md: suggested prompts and skill usage.

## Implementation rules

- Use .jsx for JSX and .js for JS. Prefer functional components, hooks, semantic HTML and native navigation.
- Separate content from presentation; put verified public-facing data in src/data/.
- Keep styling tokens in src/styles/globals.css; use Tailwind utilities consistently.
- Use Motion only when needed. Respect prefers-reduced-motion. No autoplay audio or scroll hijacking.
- Prefer simple local state over Redux or a router unless the owner approves their need.
- Build sections incrementally; test real desktop and mobile layouts if browser tools are available.
- Never expose private resume files or confidential employer screenshots in the public bundle.

## Workflow

1. Inspect repository and relevant docs. Identify outstanding questions.
2. Before major design or architecture changes, propose a plan and wait for owner approval.
3. Use the frontend-design skill for design and implementation tasks; use ui-review for visual QA.
4. Implement only the approved milestone, preserve unrelated changes, and update PLANS.md accurately.
5. Run npm run lint, npm run test, npm run build, and relevant browser tests. Report failures or skipped checks honestly.
6. Summarize changed files, why they changed, next steps, and any unresolved issues.

If the resume or screenshots are missing, use clearly identified placeholders only in the development scaffold and ask the owner to supply them. Do not ship placeholders as professional facts.