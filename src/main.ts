import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { inject as injectAnalytics } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { protectContact } from './app/core/contact-protection';
import { appConfig } from './app/app.config';
import { applyTheme, savedTheme } from './app/core/theme';

applyTheme(savedTheme());

const nebunny = /^\/nebunny(?:\/|$)/.test(window.location.pathname);

// Only pages with a contact form need a challenge. Vercel serves it on the same origin.
if (!isDevMode() && (!nebunny || /^\/nebunny\/support\/?$/.test(location.pathname))) {
  protectContact();
}

if (nebunny) {
  // Keep the game preview separate from the portfolio's initial bundle and telemetry.
  Promise.all([import('./app/nebunny/nebunny'), import('./app/nebunny/routes')])
    .then(([{ Nebunny }, { nebunnyRouting }]) =>
      bootstrapApplication(Nebunny, {
        ...appConfig,
        providers: [...appConfig.providers, nebunnyRouting],
      }),
    )
    .catch(console.error);
} else {
  // Vercel Web Analytics (cookieless) and Speed Insights; in development they only log to the console.
  injectAnalytics({ mode: isDevMode() ? 'development' : 'production' });
  injectSpeedInsights({ debug: isDevMode() });
  import('./app/app').then(({ App }) => bootstrapApplication(App, appConfig)).catch(console.error);
}
