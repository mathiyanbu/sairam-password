# PASS-U-PARU V3

A Tamil meme powered password checker and secure password generator. This continues the existing PASS-U-PARU app and preserves its comic visual design. Password analysis and generation stay in the browser; no backend or password service is used.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Create and preview a production build with `npm run build` and `npm run preview`. Run the browser suite with `npm run test:e2e`. Install the Playwright browser once with `npx playwright install chromium` if needed.

## Features

- English and Tamil interface text in `src/data/translations.js`; switching is instant and only the language preference is saved.
- Client-side zxcvbn password analysis, common-password and pattern warnings, score, entropy estimate, guess-time explanation, and beginner-friendly recommendations.
- Cryptographically secure generator using `crypto.getRandomValues()`, with 8–64 character length, case/digit/symbol controls, ambiguous-character exclusion, copy, and CHECK IT.
- 100 original Tamil/Tanglish/English reaction captions (20 per strength), category modes, strength-based reactions, and random selection without immediate repeats.
- Emoji-led Tamil Meme Corner with eight animated personalities: Skull, Clown, Sigma, Chad, Big Brain, Frog, Crying Face, and Fire. Captions include English and Tanglish, with category filters and a Random Roast action.
- Password-free share sheet, WhatsApp sharing, caption copy, and locally rendered PNG meme downloads. Image sharing and gallery display do not depend on meme photographs or third-party image URLs.
- Responsive comic-style interface, keyboard focus styles, and reduced-motion support.

## Meme experience

Reaction cards use emoji and text-based artwork only. The older locally hosted photo library and its source/license notes remain in the repository for provenance, but the current app components and meme export code do not load those photographs. No external meme-image URLs are requested.

## Privacy and password analysis

The checker stores password state only in React memory while the page is open. It does not send passwords in network requests or write them to localStorage, sessionStorage, cookies, logs, share text, share images or URLs. Only the interface language is saved. Use Clear or close the tab to discard the entered password.

The score is an educational estimate based on zxcvbn plus visible pattern checks. Guess times depend on one offline slow-hash scenario; they do not promise real-world safety. The zxcvbn estimator is deferred until a password is entered and retained as its own production chunk. Its dictionary is still large: approximately 820 KB minified (393 KB gzip), which triggers Vite's size warning. The attempted modular replacement made the deferred transfer larger and was rejected to preserve the fuller estimator.

## Vercel deployment

The existing Vite deployment setup is retained in `vercel.json`.

1. Import `mathiyanbu/sairam-password` in Vercel and select the repository's `main` branch.
2. Use the Vite framework preset (or configure install command `npm install`, build command `npm run build`, and output directory `dist`).
3. No environment variables are required. Deploy after the production build succeeds.

The site has no server routes or secrets to configure. The deployment status must be checked in Vercel after push; a successful local build alone does not confirm a live deployment.

## SEO metadata

`index.html` sets the title, description, theme color, Open Graph/Twitter metadata, and social preview image and SVG favicon. The preview is `public/og-image.png` (1200×630).
