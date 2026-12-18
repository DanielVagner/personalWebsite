import { provideRouter, Routes, withInMemoryScrolling, withViewTransitions } from '@angular/router';

export const nebunnyRoutes: Routes = [
  {
    path: 'nebunny',
    pathMatch: 'full',
    loadComponent: () => import('./home').then((m) => m.HomePage),
  },
  {
    path: 'nebunny/privacy-policy',
    loadComponent: () => import('./privacy-page').then((m) => m.PrivacyPage),
  },
  {
    path: 'nebunny/support',
    loadComponent: () => import('./support-page').then((m) => m.SupportPage),
  },
  { path: 'nebunny/terms', loadComponent: () => import('./terms').then((m) => m.TermsPage) },
  { path: '**', redirectTo: 'nebunny' },
];

export const nebunnyRouting = provideRouter(
  nebunnyRoutes,
  withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
  withViewTransitions({
    skipInitialTransition: true,
    onViewTransitionCreated: ({ transition, from, to }) => {
      if (
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        from.firstChild?.routeConfig === to.firstChild?.routeConfig
      ) {
        transition.skipTransition();
      }
    },
  }),
);
