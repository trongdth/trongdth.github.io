# UI.md: design system for code4food.work

Read this before any visual change. It covers new pages and components, restyles, blog post visuals, and heading or button copy. Every change ends with the [checklist](#checklist).

## Direction

The site is **monochrome and editorial, modeled on [Resend](https://resend.com)**:
- a black stage
- a narrow serif for display type, with headlines in a white-to-half-white gradient
- Inter for everything else
- structure made of hairlines, not boxes
- atmosphere from soft light and grain, not from color

The restraint is the point. When you're unsure, remove something.

Sources studied (Dec 2026):
- [resend.com/design.md](https://resend.com/design.md), Resend's published brand spec
- [github.com/resend/design-skills](https://github.com/resend/design-skills)
- [Rebranding Resend](https://resend.com/blog/rebranding-resend)
- Computed styles measured live on resend.com

Resend's own fonts (Domaine, Favorit) are commercial. This site uses free substitutes.

## Tokens

All values live in `src/styles/global.css` `:root`, and that file is the single source of truth. Use the token names below and never write a raw value.

| Group | Tokens | Role |
|---|---|---|
| Color | `--color-bg` | the page background, pure black |
| | `--color-surface` | code blocks, inputs, image wells |
| | `--color-surface-tint` | a faint white wash on pills and inline code |
| | `--color-fg` | headings, emphasis, primary button fill |
| | `--color-fg-muted` | body copy |
| | `--color-fg-subtle` | meta, dates, captions (6:1 on black) |
| | `--color-border` | dividers and ruled lists |
| | `--color-hairline` | panel top edges, hover borders |
| | `--color-underline` | link underlines |
| | `--color-glass-border`, `--color-scrim` | glass edges, the scrolled header |
| | `--color-danger`, `--color-success` | form state only |
| Effects | `--gradient-headline`, `--gradient-glass`, `--glow-soft`, `--grain` | see [Surfaces](#surfaces) |
| Type | `--font-display`, `--font-sans`, `--font-mono` | see [Typography](#typography) |
| | `--text-display`, `--text-title`, `--text-wordmark` | display tier |
| | `--text-heading`, `--text-body`, `--text-sm` | body tier |
| Layout | `--container`, `--prose`, `--gutter`, `--header-h`, `--space-section` | see [Layout](#layout) |
| Shape | `--radius-sm` 8, `--radius-md` 12, `--radius-lg` 16, `--radius-xl` 24, `--radius-pill` | |
| Motion | `--ease-out`, `--dur-fast`, `--dur`, `--dur-slow` | see [Motion](#motion) |

Alpha white inside atmospheric gradients is fine as written, for example `rgb(255 255 255 / 0.17)` in a hero light. Any other new color needs a token first.

The legacy aliases at the bottom of `:root` (`--accent-cyan`, `--bg-card`, `--text-secondary`, and the rest) exist only so the islands keep working (see [Exceptions](#exceptions)). New code never uses them.

## Typography

**Families.** Use at most these three.

| Family | Use |
|---|---|
| **Instrument Serif** (`--font-display`) | Display only: the page `<h1>`, the header and footer wordmark, the one closing statement on Home, and placeholder cover art. Always weight 400, never bold or synthesized bold. |
| **Inter** (`--font-sans`) | Everything else, including section `<h2>`s (weight 500, tracking -0.035em). |
| **JetBrains Mono** (`--font-mono`) | Code only: `pre` and `code`. Never use it for labels, dates, or numbers. Use `font-variant-numeric: tabular-nums` (the `.meta` class) instead. |

Fonts load once in `BaseHead.astro` through Google Fonts with `preconnect`. Add no other font sources.

**Scale.**
- Display tier, used once per page plus the wordmark:
  - `--text-display`: the Home hero name only
  - `--text-title`: inner-page `<h1>` and post titles
- Body tier, which has **exactly three steps**:
  - `--text-heading`: `<h2>`, post-card titles, project names
  - `--text-body`: paragraphs, lists, `<h3>` (weight 600)
  - `--text-sm`: nav, buttons, meta, captions, footer

Make hierarchy with weight and color, not with a fourth size. Never set text below `--text-sm`.

**Rules.**
- Use **sentence case** for headings, buttons, nav, labels and table headers. The exception is copy written by the user and blog post titles, which are kept verbatim.
- Don't use ALL-CAPS micro-labels or tracked-out kickers.
- Keep prose at `--prose` (65ch) or narrower. Body paragraphs and lists use one size.
- Gradient headlines (`.headline-gradient`) clip to the text box. Give display text `padding-bottom: ~0.1em` so descenders are not cut.

## Color

- **Monochrome.** There is no accent hue. Interactive emphasis comes from white versus gray, an underline, or a white fill. For example, the active pill is white with black text, and the primary button is white with black text.
- Hue appears only as **state**: `--color-danger` or `--color-success` on form messages. The Pomodoro task priorities are an island exception.
- Links in prose are `--color-fg` with a 1px `--color-underline` that turns solid on hover. UI links (nav, rows, footer) go from muted to fg on hover, with no underline.

## Layout

- **Container.** `--container` (75rem) with `--gutter` on each side. `main` already applies it; `.container` reuses it outside `main`.
- **Sections** are spaced by `--space-section`. Group content with whitespace, 1px `--color-border` rules, or a `.panel`, never with cards nested inside cards.
- **Openings.**
  - The **Home** hero bleeds under the transparent header to y = 0, with `margin-top: calc(-1 * var(--header-h))`. It holds the name, at most 25 words of copy and one button.
  - **Inner pages** open with `PageHeader`: a left-aligned serif h1 and one muted line. They have no hero banner.
  - **Blog posts** use `BlogPost.astro`, which gives a centered header, a hero image up to 64rem wide, and prose at 65ch.
- **Header.** One line on desktop, down to 861px, then a hamburger. It is transparent at the top. After scrolling it gets `--color-scrim`, a 25px blur and a bottom border. The wordmark is larger than the nav links.
- **Breakpoints.** 860px is the main one (grids collapse to one column, the nav becomes a menu); 640px and 480px handle small tweaks.

## Surfaces

| Pattern | How |
|---|---|
| Panel | `.panel`: a rounded top edge (`--radius-xl`), a single top hairline, and a faint white fade. Used for the Focus timer, CTAs and the footer. |
| Ruled list | Rows separated by `--color-border`. Used for recent posts, projects and social links. Hover moves the arrow 2–3px; there is no background change. |
| Media | Images sit in a `--radius-lg` frame with a 1px `--color-border` that becomes `--color-hairline` on hover. |
| Glass | `--gradient-glass` plus `--color-glass-border` plus `backdrop-filter: blur(25px)`. Used for the secondary button, share buttons and the copy-code button. |
| Light | Radial gradients of alpha white from the top-right. On Home there is also a `.horizon` arc. |
| Grain | `.grain` on a positioned parent. Mask it out before the section edge so no seam shows. |
| Not used | Colored gradients, glows (except `--glow-soft` on button hover), drop shadows, dashed borders, and lift-on-hover cards. |

## Components

**Global classes** (`global.css`):

| Class | Purpose |
|---|---|
| `.btn` | The primary button: white fill, black text. Use **one per section**. |
| `.btn-glass` | The secondary button. `.btn-outline` is an alias for it. |
| `.link` | A standalone underlined text link. |
| `.pill` | **Interactive** filter link only. Mark the active one with `aria-current="page"`. Never use it as a decorative tag. |
| `.panel`, `.grain` | See [Surfaces](#surfaces). |
| `.headline-gradient` | Gradient text for display headings. |
| `.prose` | Article typography: links, lists, code, tables, images, and breaking long URLs. |
| `.section-head` | An h2 on the left and a muted text link on the right. |
| `.meta` | Small, subtle, tabular-nums text for dates and categories. |
| `.rise` | Entrance animation (see [Motion](#motion)). |
| `.sr-only` | Visually hidden text for screen readers. |
| `.card`, `.tag` | **Islands only.** New pages use ruled lists and plain meta text instead. |

**Astro components** (`src/components/`). Reuse these before writing new markup:

| Component | Use |
|---|---|
| `PageHeader` | Opens every inner page. |
| `PostCard` | Shows one post. Pass `as="h3"` under a section h2 and `featured` for the large split layout. |
| `PostGrid` | The two-column post grid with an empty state. |
| `CategoryFilter` | Category pills. Labels come from `BLOG_CATEGORY_LABELS` in `src/consts.ts`. |
| `ProjectList` | Ruled project rows. Tags render as plain text joined with " · ". |
| `CtaPanel` | A closing panel: h2, one sentence, one `.btn`. |
| `SocialRows` | Ruled rows of social profile links. |
| `Icon` | Inline SVG icons: brand marks and arrows. **Never use emoji or icon fonts as UI icons.** Add new icons here. |
| `BlogPlaceholder` | Cover art for posts with no `heroImage`. |
| `AdPlaceholder` | Marks ad slots. It renders in `npm run dev` only. |

## Motion

- **Interactions** take 160–240ms with `--ease-out`. **Name every transitioned property; never write `transition: all`.** Animate only `transform`, `opacity`, `color`, `background-color`, `border-color` and `box-shadow`.
- **Entrance.** `.rise` slides content up 16px and fades it in over 700ms. Stagger siblings with `animation-delay` (80–180ms). The keyframe sets only `from`, so content stays visible at rest.
- **Reduced motion.** `global.css` turns animations and transitions off under `prefers-reduced-motion: reduce`. Don't override that.
- **No idle loops.** There are no bobbing, spinning or pulsing elements, no fake "live" dots, and no scroll cues.

## Copy

- Use short headings, 2–5 words, in sentence case, that lead with the benefit to the reader ("Focus timer", "Latest writing", "Let's talk").
- Don't put eyebrow or kicker labels above headings, and don't number headings unless the steps are a real sequence.
- Write plain, direct sentences. Leave out filler ("seamless", "elevate") and stacked adjectives. Don't add new em dashes; text the user wrote keeps its own punctuation.
- Keep the user's existing copy verbatim unless they ask for an edit.

## Exceptions

Islands keep their own styling. Only touch them when the task is about them.
- **Pomodoro** (`src/styles/pomodoro.css`, `PomodoroApp.tsx`, `src/components/pomodoro/`):
  - It uses the legacy aliases, so it follows the monochrome tokens automatically.
  - Its layout, emoji glyphs, mono numerals and priority colors are pre-existing and out of scope.
  - It defines global classes such as `.bar`. **Check new global class names against `pomodoro.css` before adding them.**
- **Resume** (`src/pages/resume.astro`): a white A4 page built for printing, with its own palette.
- **MarginTradingSimulator** (`src/components/MarginTradingSimulator.jsx`): a self-contained palette used inside one MDX post.
- **Comments** (`Comments.tsx`): its inline styles use the legacy aliases.

## Checklist

A UI change is done only when **every** item passes.

- [ ] Only tokens from `global.css`. No new hex or rgb values except alpha white in atmospheric gradients.
- [ ] One `<h1>` per page, in the serif display tier. Below it, only the three body-tier sizes, with nothing smaller than `--text-sm`.
- [ ] Sentence-case labels, no emoji icons (use `Icon`), and no decorative chips, kickers or numbered headings.
- [ ] At most one `.btn` per section. Choices between modes or filters use pills, tabs or selects, not walls of buttons.
- [ ] No `transition: all`. Reduced motion still shows all content.
- [ ] Shared components were reused where one fits, and new global class names don't collide with `pomodoro.css`.
- [ ] `npm run build` passes.
- [ ] Screenshots checked at **1440×900** (opening view and scrolled) and **390×844**: no horizontal overflow (`scrollWidth <= clientWidth`), no clipped display text, the desktop nav on one line, and visible keyboard focus.
