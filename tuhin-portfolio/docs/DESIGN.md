# Design system — approved implementation palette

## Direction

Premium engineering editorial: dark-first, strong hierarchy, spacious compositions and carefully chosen visual accents. The implementation uses the approved palette below. Communicate competence rather than imitate a designer's portfolio.

## Tokens

| Token          | Value   |
| -------------- | ------- |
| Background     | #09090B |
| Surface        | #18181B |
| Primary text   | #F4F4F5 |
| Secondary text | #A1A1AA |
| Accent         | #A3E635 |
| Border         | #27272A |

Typography: Space Grotesk for display, Inter for body, JetBrains Mono for technical labels. Until approved fonts are supplied, use system fallbacks. Prefer self-hosted licensed fonts and avoid external requests by default.

## Layout

- Hero: strong typographic statement, concise professional copy, primary work CTA and verified resume link.
- Can provide background portfolio user image from assets folder to make it aesthetic.
- Selected work: generous cards or editorial rows, meaningful original diagrams or real approved screenshots.
- Experience: readable timeline with clear roles, dates and impact.
- Skills: bento-inspired groupings based on actual capabilities, not arbitrary ratings.
- About, education, awards and contact: restrained layout, clear labels.

Use a consistent spacing rhythm (4, 8, 12, 16, 24, 32, 48, 64, 96 px), comfortable reading widths and responsive type with clamp(). Use 1 column on narrow screens, expanding only when content fits.

## Interaction and motion

Subtle focus, hover and reveal transitions; prefer opacity and transform. No scroll hijacking, cursor replacement or essential hover-only actions. Honor reduced motion using CSS and Motion's reduced-motion support. Content remains readable without animation.

## Assets

Use user-owned or licensed images. Verify project screenshots contain no confidential data. For missing images, use clearly labeled development placeholders or omit them; no imitation app screenshots represented as actual work.

## Review

Approve a distinct visual direction before implementation. Compare screenshots at 375, 768 and 1440 px; also check 320 px. Inspect hierarchy, contrast, spacing, wrapping, keyboard access and reduced motion. Use references as inspiration only. Avoid decorative numbering and filler labels.
