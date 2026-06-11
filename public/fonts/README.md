# Self-hosting the display font

The brand display typeface is **Perandory Condensed**, which is not available on
Google Fonts. The site currently falls back to **Barlow Condensed** (loaded via
`next/font` in `app/layout.tsx`).

To swap in the real font once you have the files:

1. Drop the font files here, e.g. `PerandoryCondensed.woff2`.
2. Uncomment the `@font-face` block in `app/globals.css`.
3. In `app/globals.css`, set `--font-display: "Perandory Condensed", sans-serif;`
   on `:root`, **or** remove the Barlow import from `app/layout.tsx` and point
   the `--font-display` CSS variable at your self-hosted family.

Everything else (Tailwind's `font-display` utility, all headings, nav logo, and
section labels) already references the `--font-display` variable, so no markup
changes are needed.
