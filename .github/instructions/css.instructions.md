---
applyTo: "src/styles/**/*.css,src/templates/**/*.html"
---

For CSS changes in BudgetManager:

- Use CSS custom properties (`--token-name`) defined in `src/styles/tokens.css` — do not hardcode color or spacing values.
- Respect the `@layer` ordering: `tokens → base → layout → components → animations → gamification → themes → a11y`. Add rules to the appropriate layer.
- Use logical properties (`inline-size`, `block-size`, `margin-inline-start`) instead of directional equivalents for RTL support.
- Support all three themes: light (default), dark (`.theme-dark`), and high contrast (`.theme-hc`). Add theme-specific overrides in `src/styles/themes.css`.
- Respect `prefers-reduced-motion` for all transitions and animations. Use the `.reduced-motion` utility class.
- Minimum tap target size: 44×44 px. Do not reduce interactive element sizes below this.
- All focus styles must be visible and meet WCAG 2.1 AA contrast. Do not remove `outline` without a replacement focus indicator.
- Prefer `color-mix()` and `color-contrast()` over hardcoded color values for theme-aware colors.
