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
- 100 Tamil/Tanglish/English reaction captions (20 per strength), category modes, random selection without immediate repetition, and strength-based reactions.
- Filterable photo and reaction gallery, share sheet/WhatsApp caption sharing, caption copy, and PNG download for categories with verified local photos. Shared content never contains the checked password. Attribution is included with shared/downloaded photos.
- Responsive comic-style interface, keyboard focus styles, photo loading fallback, and reduced-motion support.

## Photo library

The app includes **16 distinct licensed photographs**: ten Vijay event photographs, one TVK politician photograph, and five Rajinikanth photographs. They are locally hosted under `public/memes/`; the photo manifest includes the source, license, credit and alt text. The gallery displays **PHOTO NEEDED** rather than an illustration when a category has no verified image.

See [public/memes/README.md](public/memes/README.md) for the image-by-image sources and remaining photo target. Current category status: Thalapathy 10/10; TVK 1/10; Vadivelu 0/10; Rajinikanth 5/5; Goundamani/Senthil 0/5; General Tamil 0/10. **34 images remain to reach the requested 50**, and no cinema screenshots or scraped social images are included.

## Privacy and password analysis

The checker stores password state only in React memory while the page is open. It does not send passwords in network requests or write them to localStorage, sessionStorage, cookies, logs, share text, share images or URLs. Only the interface language is saved. Use Clear or close the tab to discard the entered password.

The score is an educational estimate based on zxcvbn plus visible pattern checks. Guess times depend on one offline slow-hash scenario; they do not promise real-world safety. The zxcvbn estimator is deferred until a password is entered and retained as its own production chunk. Its dictionary is still large: approximately 820 KB minified (393 KB gzip), which triggers Vite's size warning. The attempted modular replacement made the deferred transfer larger and was rejected to preserve the fuller estimator. Gallery images are lazy-loaded; the current local photo files total about 3 MB.

## Vercel deployment

The existing Vite deployment setup is retained in `vercel.json`.

1. Import `mathiyanbu/sairam-password` in Vercel and select the repository's `main` branch.
2. Use the Vite framework preset (or configure install command `npm install`, build command `npm run build`, and output directory `dist`).
3. No environment variables are required. Deploy after the production build succeeds.

The site has no server routes or secrets to configure. The deployment status must be checked in Vercel after push; a successful local build alone does not confirm a live deployment.

## SEO metadata

`index.html` sets the title, description, theme color, Open Graph/Twitter metadata, and social preview image and SVG favicon. The preview is `public/og-image.png` (1200×630).
