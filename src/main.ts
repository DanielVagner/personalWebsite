import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { inject as injectAnalytics } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { initBotId } from 'botid/client/core';
import { appConfig } from './app/app.config';
import { applyTheme, savedTheme } from './app/core/theme';
import { CONTACT_ENDPOINT } from './app/sections/contact/contact.config';

applyTheme(savedTheme());

const nebunny = /^\/nebunny(?:\/|$)/.test(window.location.pathname);

// Only pages with a contact form need a challenge. Vercel serves it on the same origin.
if (!isDevMode() && (!nebunny || /^\/nebunny\/support\/?$/.test(location.pathname))) {
  initBotId({
    protect: [{ path: CONTACT_ENDPOINT, method: 'POST', advancedOptions: { checkLevel: 'basic' } }],
  });
}

if (nebunny) {
  // Keep the game preview separate from the portfolio's initial bundle and telemetry.
  import('./app/nebunny/nebunny')
    .then(({ Nebunny }) => bootstrapApplication(Nebunny, appConfig))
    .catch(console.error);
} else {
  // Vercel Web Analytics (cookieless) and Speed Insights; in development they only log to the console.
  injectAnalytics({ mode: isDevMode() ? 'development' : 'production' });
  injectSpeedInsights({ debug: isDevMode() });
  import('./app/app')
    .then(({ App }) => bootstrapApplication(App, appConfig))
    .catch(console.error);
}
