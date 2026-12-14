# PASS-U-PARU — Sairam Edition

A responsive Tamil-inspired password security awareness site. Password analysis and secure random generation run locally in the visitor's browser. No backend, database or paid API is required.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.
Run the browser checks with `npm run test:e2e` (install the Playwright Chromium browser once with `npx playwright install chromium`).

## What's included

- Local password analysis using zxcvbn, plus common-password, repetition, and sequence checks.
- Score, zxcvbn score, character classes, pattern checks, rough entropy estimate, offline slow-hash guess-time estimate, and actionable suggestions.
- Secure password generator using `crypto.getRandomValues()` with unbiased index selection.
- Tamil/Tanglish reaction library and selectable meme modes, random reactions, sharing, and a filterable lightbox gallery.
- Original, locally rendered SVG meme-style illustrations, plus locally hosted reusable photographs for TVK, Vijay Cinema, and Rajini modes. Captions are original and are not quotes; photos are not presented as endorsements.
- Responsive layout, keyboard-operable controls, reduced-motion support, privacy explanations, and deployment configuration for Vercel.

## Meme illustrations and categories

Most gallery cards are original SVG illustrations rendered by `src/components/MemeArt.jsx`, so the page does not depend on fragile remote image links. Reaction captions live in `src/data/reactions.js`. Add or edit caption variations there. Add a new illustrated character style by extending `faces` and `categoryFace` in `MemeArt.jsx` and `reactions.js` respectively.

Three locally hosted photographs are included. Each card links to its source/license and falls back to an SVG illustration if its image file fails to load:

- `public/memes/vijay/vijay-us-consulate.jpg`: U.S. Consulate General Chennai, 2013; public domain as a U.S. Department of State employee work ([Commons file/license](https://commons.wikimedia.org/wiki/File:Tamil_Film_actor_Vijay_Celebrating_World_Environment_Day_at_the_U.S._Consulate_Chennai_18.jpg)).
- `public/memes/tvk/venkataramanan-tvk.png`: P. Venkataramanan, sourced from the TVK website and dedicated CC0 by the Commons contributor ([Commons file/license](https://commons.wikimedia.org/wiki/File:P._Venkataramanan-TVK.png)). This photo is only used in TVK mode and does not imply endorsement.
- `public/memes/rajini/rajinikanth-airport.jpg`: Bollywood Hungama, 2024; Creative Commons Attribution 3.0 ([Commons file/license](https://commons.wikimedia.org/wiki/File:Rajinikanth_snapped_at_the_airport.jpg)). The card links back to the source/license and credits the photographer.

If you have authorized, licensed, or user-provided images to use, put optimized WebP files under `public/memes/` using the folders `vijay/`, `tvk/`, `vijay-cinema/`, `vadivelu/`, `rajini/`, `goundamani/`, `general/`, and `fallback/`. Reference them from a curated manifest, record the source/license and attribution with each asset, and keep an illustration as the `onError` fallback. Never use an image you do not have permission to distribute. Category labels do not imply endorsement or a real quote.

## Privacy notes

The checker has no network integration and does not write password values to storage, cookies, URLs, or logs. Password state is held in React memory while the page is open and cleared by the Clear button or on unmount. Sharing actions include the reaction caption, strength, and site URL only, never the checked password. The browser still downloads the app's JavaScript and font files; no password is part of those requests.

The zxcvbn dictionary is code-split and fetched only after the user starts a password check or generates a password. Its production chunk is about 820 KB uncompressed (about 393 KB gzip), and Vite reports this deferred chunk in its size warning. The initial app entry is about 253 KB uncompressed (about 81 KB gzip), with Framer Motion in its own 135 KB (45 KB gzip) chunk.

The score is an educational heuristic based on zxcvbn's model plus transparent pattern checks; it is not a probability of compromise. Guess-time estimates assume one zxcvbn offline slow-hash scenario and do not predict a specific attack. Actual risk varies with the stored hash, attacker resources, rate limits, and other defenses.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import that repository in Vercel.
3. Use the Vite defaults: build command `npm run build`, output directory `dist`.
4. Deploy. `vercel.json` includes a single-page application rewrite.

The GitHub link in the footer is a placeholder; replace it in `src/components/Footer.jsx` with the published repository URL.
