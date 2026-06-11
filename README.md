# North Jersey Construction Cleanup

Marketing site for North Jersey Construction Cleanup — a post-construction and
commercial facility cleaning company serving New Jersey, New York City, and
Long Island.

Built with **Next.js 14 (App Router)** and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 14 App Router (`app/`)
- Tailwind CSS with a custom brand theme (`tailwind.config.js`)
- Fonts via `next/font/google` — DM Sans (body) + Barlow Condensed (display)
- Single-page scroll with anchor navigation and a sticky, scroll-aware navbar
- Client-side validated contact form (UI only, no backend)

## Project structure

```
app/
  layout.tsx      # metadata, fonts, grain overlay
  page.tsx        # assembles all sections
  globals.css     # base styles, grain texture, font notes
components/
  Navbar.tsx      # sticky nav, scroll shadow, mobile menu
  Hero.tsx        # full-bleed hero with SVG background
  Services.tsx    # 2x2 service cards
  WhyUs.tsx       # differentiators / stats
  Coverage.tsx    # service regions + SVG map
  Testimonials.tsx
  Contact.tsx     # validated quote form + direct contact
  Footer.tsx
public/
  favicon.svg
  fonts/README.md # how to swap in the real Perandory Condensed font
```

## Brand font note

The intended display font is **Perandory Condensed** (not on Google Fonts). The
site uses **Barlow Condensed** as a stand-in. See `public/fonts/README.md` for
how to self-host the real font — all headings reference the `--font-display`
CSS variable, so it's a one-line swap.

## Design tokens

| Token        | Value     |
| ------------ | --------- |
| `cream`      | `#FAF5EB` |
| `offwhite`   | `#FFFFF8` |
| `burnt`      | `#E8621A` |
| `secondary`  | `#F4884A` |
| `ink`        | `#1C1008` |
| `muted`      | `#7A5C3A` |
| `line`       | `#EDE4D0` |

## Contact form

The form validates name, phone, email, job type, and message on the client and
shows a success state. There is no backend — wire `handleSubmit` in
`components/Contact.tsx` to your email service or API when ready.
