import { isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { inject as injectAnalytics } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const nebunny = /^\/nebunny(?:\/|$)/.test(window.location.pathname);

if (nebunny) {
  // Keep the game preview separate from the portfolio's initial bundle and telemetry.
  import('./app/nebunny/nebunny')
    .then(({ Nebunny }) => bootstrapApplication(Nebunny, appConfig))
    .catch(console.error);
} else {
  // Vercel Web Analytics (cookieless) and Speed Insights; in development they only log to the console.
  injectAnalytics({ mode: isDevMode() ? 'development' : 'production' });
  injectSpeedInsights({ debug: isDevMode() });
  bootstrapApplication(App, appConfig).catch(console.error);
}
