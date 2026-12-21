# Kampala Robotics Challenge 2027: official website

A responsive static website built on the **KRC 2027 Brand Guide v1.0** (Crested Crane). It has no build step and no dependencies.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

Upload the contents of this folder to any static host (GitHub Pages, Netlify, Cloudflare Pages, Vercel). The entry point is `index.html`.

## Structure

```
WEBSITE/
├── index.html            Page content and structure
├── site.webmanifest      App name, colours and icons for "Add to home screen"
├── css/
│   ├── tokens.css        Brand colours, type and spacing. Change brand values here only.
│   ├── base.css          Reset, defaults, container, shared typography
│   ├── components.css    Buttons, kickers, pills, icons, skip link
│   ├── layout.css        Announcement bar, header and navigation, footer
│   └── sections.css      One block per page section, in page order, each with its own breakpoints
├── js/
│   └── main.js           Mobile menu, mission filter, active nav link, finale countdown, timeline status
└── assets/
    ├── brand/            Official logo files, favicon, app icon (unmodified)
    ├── docs/             Public PDFs linked from the page
    └── img/              Illustrations
```

Load the CSS files in the order shown in `index.html`. Each file depends only on the files before it.

## Common edits

| To change… | Edit |
|---|---|
| A brand colour, font or spacing value | `css/tokens.css` |
| Key dates | The `timeline` list in `index.html`. Keep `data-start` / `data-end` (YYYY-MM-DD) in step with the visible text: they drive the "Happening now" / "Up next" badge. |
| The finale date or countdown | `data-countdown` on the metric in `index.html`, plus the copy that mentions 12 June |
| A mission | Its `<article class="mission">` in `index.html`. `data-type` (`sensing`, `navigation`, `handling`) controls which filter shows it. |
| The registration form | The `register` section in `index.html`. It embeds a Google Form: replace both form URLs (the `iframe` and the "Open it in Google Forms" link). Change the height on the `iframe` and in `css/sections.css` if the form gets longer. |
| A PDF | Replace the file in `assets/docs/` and update the "PDF · size" label next to its links |

## Behaviour without JavaScript

All content is readable without JavaScript. The mission filter buttons and the mobile menu button are hidden until the script runs (`data-requires-js`). The countdown and timeline badges are left out.

## Brand rules (from the brand guide)

- Use the supplied logo files only. Do not redraw, retype, stretch, recolour or add effects.
- Full-colour logo (`logo-light.svg`) goes on light backgrounds; the reversed logo (`logo-dark.svg`) goes on navy.
- Minimum horizontal logo width on screen is 160 px. Keep clear space of half the eye panel's width on every side.
- Coral (`--coral`) is for reversed (dark background) use only.
- Sora ExtraBold for headlines and names; Sora Regular for body text.
- Show partner logos separately from the KRC logo, and only with each partner's written consent.

The full guide is in `../docs/KRC-2027-Brand-Guide.pdf`. It is kept outside this folder so it is not deployed.

## Pre-launch checklist

- [ ] Change `og:image` (and add `og:url`) in `index.html` to absolute URLs on the live domain. Social networks ignore relative image paths.
- [ ] Confirm the exact finale venue. The site currently says "Kampala metropolitan area" only.
- [x] School registration: the official Google Form is embedded in the Register section.
- [ ] Confirm school participation, school allocations, dates and kit delivery commitments before final publication.
- [ ] Get technical committee sign-off on competition rules. The linked guide is clearly labelled a technical *draft*.
- [ ] Set an official organisation email for registration questions.
- [ ] The registration form collects personal contact details: add a privacy notice explaining how they are used, especially any information about minors.
- [ ] Show partner logos only after written agreement, and separate from the KRC logo.
- [ ] The public site makes no United Nations endorsement claim. Keep it that way.
