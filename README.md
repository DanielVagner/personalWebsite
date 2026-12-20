# Daniel Vágner — daniel-vagner.dev

Website for winning freelance projects: web apps, mobile apps and architecture.

**Live:** [daniel-vagner.dev](https://daniel-vagner.dev)

## Tech stack

- **Angular 22**: standalone components, signals, zoneless change detection, Signal Forms
- **Angular Material 3** supplies buttons, cards, ripple effects and form fields. Both pages share the theme in `src/styles.scss` and breakpoints in `src/styles/_mixins.scss`. The theme follows the device by default. The sun and moon button switches between light and dark and remembers the selection in `localStorage`.
- **CZ / EN**: `LanguageService` (signal) with all copy in `src/app/i18n/*.i18n.ts`; the choice is stored in `localStorage` and defaults to the browser language
- **Vercel**: static hosting, Web Analytics and the `api/contact.ts` serverless function that e-mails project briefs via nodemailer/Gmail

## Getting started

Requires Node.js 24 (`^24.15`).

```bash
npm install
npm start          # http://localhost:4200
```

The project brief and Nebunny support forms post to `/api/contact`. Angular's
`ng serve` only runs the frontend. A local 404 on support leaves the draft
available in a mailto link. The visitor sends it from their own email app.

For SMTP delivery run `vercel dev` with server-side credentials or use a Vercel
deployment. Configure `EMAIL_USER` (Gmail sender and recipient) and `EMAIL_PASS`
(app password) in each target environment. Keep these out of the frontend and Git.
Confirm the recipient matches the published support address. The visitor's address
goes in Reply-To. The support subject is always `Nebunny support` in both languages.

Both forms use Vercel BotID Basic, an empty honeypot field and a per-instance
limit of five attempts per IP in ten minutes. BotID detection requires a deployed
build. A successful local test only checks the development path. Test a valid
submission in Preview before release and check that the message reaches the inbox.

## Scripts

```bash
npm run build      # production build → dist/daniel-vagner-dev/browser
npm test           # unit tests (Vitest)
npm run check:api  # type-check the serverless function
node --test test/contact.test.mjs  # check message delivery with an in-memory mail transport
```

## Structure

- `src/app/layout`: header (navigation, CZ/EN switch, mobile menu) and footer
- `src/app/sections`: animated illustration, VS Code demo, tech strip, services, iOS and Android assembly scene, case studies, process, about, contact
- `src/app/core`: language and reduced-motion services, scroll reveal directive
- `src/app/i18n`: all copy, one file per section
- `public/images`: project screenshots and profile photo (WebP)
- `api/contact.ts`: Vercel function, needs `EMAIL_USER` and `EMAIL_PASS` environment variables

## Deployment

Vercel deploys every push: `main` goes to production, other branches get preview URLs.
Build settings live in `vercel.json` (Angular framework preset, output `dist/daniel-vagner-dev/browser`, SPA fallback, `/cv` redirects to `/`).

## Nebunny

The portfolio and the Nebunny preview load separate standalone root components.
The screenshots, icon, dubbed trailers and captions live in `public/nebunny-media`.
Nebunny uses Angular Router with lazy-loaded home, privacy, terms and support
components. The header and footer stay mounted. Router View Transitions provide
a short content crossfade, with reduced-motion support. The router restores scroll
positions on back/forward navigation and supports direct fragment links.

- `/nebunny` — game presentation, missions, outfits, rocket and home galleries and on-demand 60-second Google Play trailer (Czech and English narration and captions)
- `/nebunny/privacy-policy` — privacy policy for the game, site and support
- `/nebunny/terms` — terms of use in Czech, English, German and Spanish
- `/nebunny/support` — support contact

Append `?lang=en` for English or `?lang=cs` for Czech. Vercel rewrites these
paths to the SPA entry point and preserves the existing portfolio and contact API.
The preview remains non-indexable and excludes Vercel Analytics and Speed Insights.
Both legal pages also support `?lang=de` and `?lang=es` and preserve the selected
language when switching between documents. Without a language parameter they use
the browser language with an English fallback. From German and Spanish documents,
links to the home and support pages open the English versions.

### Before submitting Nebunny to stores

- Check the final Android and iOS builds on device, including first launch,
  store connection before purchase, purchase and restore. Verify Unity SDKs,
  diagnostics, analytics, permissions and network traffic against all four texts
  and the store privacy disclosures.
- Link the policy from the game and both store listings. Check parental gates,
  the adult support channel and any required parental consent separately. Review
  GDPR, COPPA, provider agreements and transfer safeguards for the release markets.
- Document access controls and deletion procedures. Remove routine support threads
  from Gmail including sent and archived copies within six months of resolution.
  This is manual. Handle children's data promptly as described in the policy.
- Check the terms against final store listings, licences and regional consumer requirements.
- Recheck startup traffic before release. The Android v0.1.0 (5) emulator test reached
  config.uca.cloud.unity3d.com and cdp.cloud.unity3d.com without a purchase. TLS
  prevented verification of the payload. Verify iOS separately.
