# design/

The shared look of Tony's sites. This folder is the source; each site keeps a copy, so nothing
loads from another origin and no site waits on another to deploy.

| file | what it is |
| --- | --- |
| `ad.css` | the tokens (dark, light, site tints) and the components, as plain CSS |
| `ad-tailwind.css` | the tokens as Tailwind v4 utilities: `bg-panel`, `text-muted`, `border-line`, `text-tint` |
| `ad-tailwind-neutral.css` | for a v4 site built on Tailwind's `neutral-*` greys: points them at the cool greys |
| `specimen.html` | every component on one page. Open it in a browser; `?tint=sky&theme=light` tries a tint and light mode |

`DESIGN.md` at the root describes how anthnydas.com uses it.

## Using it on a site

1. Copy the files the site needs into its styles folder, unchanged (keep the header comment
   with the version).
2. Load them. Tailwind v4:

   ```css
   @import "tailwindcss";
   @import "./ad.css";
   @import "./ad-tailwind.css";
   @import "./ad-tailwind-neutral.css"; /* only for a site on neutral-* */
   ```

   Tailwind v3 (this site): `@import "../design/ad.css";` at the top of `globals.css`, with
   `postcss-import` first in `postcss.config.mjs`, so Tailwind sees the file's `@layer`s.
   Astro or plain CSS: link or import `ad.css`.
3. On `<html>`: `class="ad"` for the base (page color, font, focus ring) and `data-tint` for the
   site's tint. Each site picks one tint: `cyan`, `sky`, `purple` or `shrimp`. This site uses
   `cyan`, dark only.

Light mode is opt in: `data-theme="auto"` follows the device, `data-theme="light"` forces it.

## The rules in short

- Links are cyan everywhere. The tint colors only the nav glass, the focus ring, a selected
  chip or tab, the main button and feature cards.
- Text colors: `fg` titles, `body` reading, `muted` secondary, `faint` labels. Every one passes
  4.5:1 on `ink` and `panel`, in both modes.
- System font everywhere, unless a site already self-hosts its own.
- Corners: 4 chips, 6 fields, 8 nav and buttons, 12 cards, 16 feature cards and sheets.
- Content nests under the nav: inside its outline, a little outside its text (`.ad-nested`).
- Hovers 150ms, opening things 250ms, nothing moves on load, reduced motion stops all of it.

## Components

Class names say what a thing is, not which site made it, so any site can use any of them.

- text: `ad-display` `ad-title` `ad-heading` `ad-lead` `ad-meta` `ad-label` `ad-caps` `ad-mono` `ad-num` `ad-link` `ad-quiet`
- layout: `ad-col` (`--text` `--journal`) `ad-nested` `ad-under-nav` `ad-stack` `ad-grid`
- nav: `ad-navbar` `ad-nav` `ad-nav__brand` `ad-nav__links` `ad-nav__link[aria-current]`, phone `ad-tabbar`
- actions: `ad-btn` (`--primary` `--solid` `--ghost` `--pill` `--icon`), `ad-chip[aria-pressed]`, `ad-choice[aria-pressed][data-result]`, `ad-stepper`
- status: `ad-badge` (`--tint` `--live` `--good` `--warn` `--bad` `--pill`), `ad-status`, `ad-dot` (`--ad-dot` sets its color), `ad-kbd`
- fields: `ad-field` `ad-field-label` `ad-hint` `ad-error`
- boxes: `ad-card` (`__head` `__title`, `--feature` `--quiet` `--off`), `ad-tile` (`__label` `__value` `__sub`) in `ad-tiles`, `ad-callout`, `ad-sheet`
- lists: `ad-row` (`__title` `__meta` `__action`) with `ad-thumb`, `ad-rank`, `ad-event` (`__time`), `ad-section-head`
- views: `ad-tabs` + `ad-tab[aria-selected]`, `ad-filters` + `ad-filter[aria-current]`, `ad-fold` (a `<details>`)
- data: `ad-progress` (`--ad-value` 0 to 1), `ad-track` + `ad-span` (`--ad-from`, `--ad-to`)
- reading: `ad-crumbs` `ad-toc` (`a[aria-current]`) `ad-code` (`__head`, `[data-wrap]`) `ad-mark`

A feature card takes the page's tint, or its own `data-tint` (a shrimp-colored daily pick on a
sky page).

## Changing it

Change the file here first, bump the version in its header, check `specimen.html` in dark,
light and each tint, then copy it into each site in that site's own pull request.
