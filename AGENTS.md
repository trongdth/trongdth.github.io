# AGENTS.md

Personal site and blog of Trong Dinh at https://code4food.work. It is a static Astro 6 site. **A push to `main` deploys to production** through `.github/workflows/deploy.yml`, so commit or push only when asked.

## UI work: read `UI.md` first

Before any visual change, read [`UI.md`](UI.md) and finish with its checklist. That covers a new page or component, a restyle, blog post visuals, and heading or button copy. It is the design system: monochrome, Resend-inspired, with tokens in `src/styles/global.css`.

## Gotchas

- **Tokens.** New code uses the `--color-*`, `--text-*`, `--radius-*` and `--dur*` tokens. The legacy aliases (`--accent-cyan`, `--bg-card`, …) exist only for the islands.
- **Islands keep their own styling:**
  - Pomodoro: `src/styles/pomodoro.css` and `src/components/pomodoro/`
  - Resume: a light A4 print page
  - `MarginTradingSimulator.jsx`
  - `Comments.tsx`

  `pomodoro.css` loads global class names such as `.bar` on `/pomodoro`, which shares the site Header and Footer. Check for collisions before adding global or component classes.
- **Blog posts** go in `src/content/blog/<slug>.md(x)`, with images in `src/assets/blog/<slug>/` referenced by a relative path. The schema is in `src/content.config.ts`. `categories` must use the enum values in `BLOG_CATEGORIES` (`src/consts.ts`); add a display label to `BLOG_CATEGORY_LABELS` alongside any new one. Category URLs use the enum value.
- **Ads.** `AdPlaceholder` renders only in `npm run dev`. Real ads come from the AdSense auto-ads script in `BaseHead.astro`.
- **Verify** with `npm run build`, then look at the result with `npm run preview`. Dev mode shows ad placeholders that production doesn't.
