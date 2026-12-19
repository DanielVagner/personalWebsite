import { ThemeSwitch } from '../shared/theme-switch';
import { NebunnyLanguage } from './language-switch';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { ViewportScroller } from '@angular/common';
import {
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  inject,
  afterNextRender,
  Injector,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LogoMark } from '../shared/logo-mark';
import type { PolicyLanguage } from './privacy';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { protectContact } from '../core/contact-protection';

const copy = {
  cs: {
    title: 'Malý zajíček.',
    headline: 'Velké vesmírné dobrodružství.',
    description:
      'Vydej se s Nebunnym za hvězdami. Objevuj kouzelné planety, překonávej překážky a pomoz novým kamarádům vrátit světlo do vesmíru.',
    explore: 'Objev hru',
    privacy: 'Ochrana soukromí',
    support: 'Podpora',
    terms: 'Podmínky',
    back: 'Zpět na Nebunny',
    planets: 'Sedm světů k objevování.',
    planetsDesc: 'Každá planeta přináší nové prostředí, schopnosti a přátele.',
    gallery: [
      'Mořská perla',
      'Podmořský svět',
      'Krystalové jeskyně',
      'Mlhovina Cukrová vata',
      'Vesmírné dobrodružství',
      'Přátelé a výzvy',
      'Jetpack a skoky',
      'Hra pro každého',
    ],
    family: 'Dobrodružství pro celou rodinu.',
    familyDesc: 'Jednoduché ovládání pro nejmenší hráče, více výzev pro zkušenější objevitele.',
    features: [
      ['7 planet', 'Jedinečné světy plné překvapení.'],
      ['3 obtížnosti', 'Každý si najde vlastní tempo.'],
      ['3 planety zdarma', 'Jednorázové odemčení celého dobrodružství.'],
      ['Bez reklam', 'Soustřeď se jen na hraní.'],
    ],
    trailer: 'Přehrát trailer',
    legal: 'Informace pro rodiče',
    legalDesc: 'Informace o soukromí, podmínkách používání a kontakt na podporu.',
    termsTitle: 'Podmínky používání',
    supportTitle: 'Podpora Nebunny',
    supportIntro:
      'Formulář je pro rodiče a další dospělé. Pokud jsi dítě, popros o pomoc dospělého.',
    footer: 'Rodinná vesmírná adventura',
  },
  en: {
    title: 'Little bunny.',
    headline: 'Big space adventure.',
    description:
      'Join Nebunny on a journey to the stars. Explore magical planets, overcome obstacles and help new friends bring light back to the universe.',
    explore: 'Explore the game',
    privacy: 'Privacy policy',
    support: 'Support',
    terms: 'Terms of use',
    back: 'Back to Nebunny',
    planets: 'Seven worlds to discover.',
    planetsDesc: 'Every planet brings a new environment, abilities and friends.',
    gallery: [
      'Pearl Sea',
      'Underwater world',
      'Crystal Caves',
      'Cotton Candy Nebula',
      'Space adventure',
      'Friends and challenges',
      'Jetpack and jumps',
      'A game for everyone',
    ],
    family: 'An adventure for the whole family.',
    familyDesc:
      'Simple controls for little players, with more challenges for experienced explorers.',
    features: [
      ['7 planets', 'Unique worlds full of surprises.'],
      ['3 difficulties', 'Play at your own pace.'],
      ['3 free planets', 'A single purchase unlocks the adventure.'],
      ['No ads', 'Just enjoy the game.'],
    ],
    trailer: 'Watch trailer',
    legal: 'For parents',
    legalDesc: 'Privacy information, terms of use and contact details for support.',
    termsTitle: 'Terms of use',
    supportTitle: 'Nebunny support',
    supportIntro:
      'This form is for parents and other adults. If you’re a child, please ask a grown-up for help.',
    footer: 'Family space adventure',
  },
} as const;

const languages = [
  { code: 'cs', label: 'CZ', name: 'Čeština', group: 'Jazyk' },
  { code: 'en', label: 'EN', name: 'English', group: 'Language' },
  { code: 'de', label: 'DE', name: 'Deutsch', group: 'Sprache' },
  { code: 'es', label: 'ES', name: 'Español', group: 'Idioma' },
] as const;

function isLegalPage(page: string) {
  return page === 'privacy-policy' || page === 'terms';
}

const legalNavigation = {
  de: {
    explore: 'Zum Spiel',
    privacy: 'Datenschutz',
    support: 'Support (EN)',
    back: 'Zurück zu Nebunny',
    footer: 'Weltraumabenteuer für Familien',
    terms: 'Nutzungsbedingungen',
    termsTitle: 'Nutzungsbedingungen',
    legal: 'Informationen für Eltern',
    legalDesc: 'Nutzungsbedingungen für Nebunny, Käufe, Erstattungen und Hilfe bei Problemen.',
  },
  es: {
    explore: 'Ver el juego',
    privacy: 'Privacidad',
    support: 'Asistencia (EN)',
    back: 'Volver a Nebunny',
    footer: 'Aventura espacial en familia',
    terms: 'Condiciones de uso',
    termsTitle: 'Condiciones de uso',
    legal: 'Información para las familias',
    legalDesc: 'Condiciones de uso de Nebunny, compras, reembolsos y asistencia.',
  },
};

@Component({
  selector: 'app-root',
  imports: [
    ThemeSwitch,
    NebunnyLanguage,
    MatButton,
    MatIconButton,
    MatMenuModule,
    LogoMark,
    RouterLink,
    RouterOutlet,
  ],
  templateUrl: './nebunny.html',
  styleUrl: './nebunny.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'nebunny' },
})
export class Nebunny {
  private readonly route = signal(location.pathname);
  get page(): string {
    return this.route().split('/').filter(Boolean)[1] ?? '';
  }
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);
  get isLegal(): boolean {
    return isLegalPage(this.page);
  }
  get languages() {
    return this.isLegal ? languages : languages.slice(0, 2);
  }
  private resolveLocale(params: URLSearchParams): PolicyLanguage {
    const selected = this.languages.find((item) => item.code === params.get('lang'));
    if (selected) return selected.code;
    if (!this.isLegal) return 'cs';
    const preferred = navigator.language.split('-')[0];
    return languages.find((item) => item.code === preferred)?.code ?? 'en';
  }
  readonly locale = signal(this.resolveLocale(new URLSearchParams(location.search)));
  readonly languageLabel = computed(
    () => languages.find((item) => item.code === this.locale())!.group,
  );
  readonly lang = computed(() => (this.locale() === 'cs' ? 'cs' : 'en'));
  readonly t = computed(() => {
    const locale = this.locale();
    return locale === 'de' || locale === 'es'
      ? { ...copy.en, ...legalNavigation[locale] }
      : copy[locale];
  });
  readonly home = signal(location.pathname + location.search);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  readonly selected = signal(0);
  readonly screenshots = [1, 2, 3, 4, 5, 6, 7, 8];

  constructor() {
    inject(ViewportScroller).setOffset(() => [
      0,
      (document.querySelector('header.bar')?.clientHeight ?? 0) + 8,
    ]);
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    this.updateDocument();
    this.router.events.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      const url = new URL(event.urlAfterRedirects, location.origin);
      this.route.set(url.pathname);
      this.locale.set(this.resolveLocale(url.searchParams));
      this.home.set(url.pathname + url.search);
      this.updateDocument();
      if (this.page === 'support') protectContact();
    });
  }
  focusPage(): void {
    if (
      this.router.currentNavigation()?.trigger !== 'imperative' ||
      !this.router.currentNavigation()?.previousNavigation
    )
      return;
    afterNextRender(
      () => {
        const heading = document.querySelector<HTMLElement>('.page-outlet h1');
        heading?.setAttribute('tabindex', '-1');
        heading?.focus({ preventScroll: true });
      },
      { injector: this.injector },
    );
  }
  private updateDocument(): void {
    document.documentElement.lang = this.locale();
    const url = new URL(this.link(this.page), 'https://daniel-vagner.dev').href;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });
    this.title.setTitle(
      this.page === 'privacy-policy'
        ? {
            cs: 'Zásady ochrany soukromí',
            en: 'Privacy policy',
            de: 'Datenschutzerklärung',
            es: 'Política de privacidad',
          }[this.locale()] + ' | Nebunny'
        : this.page === 'terms'
          ? this.t().termsTitle + ' | Nebunny'
          : 'Nebunny | Daniel Vágner',
    );
    this.meta.updateTag({
      name: 'description',
      content: this.page === 'terms' ? this.t().legalDesc : this.t().description,
    });
  }
  setLang(lang: PolicyLanguage): void {
    const url = this.router.parseUrl(this.router.url || location.pathname);
    url.queryParams['lang'] = lang;
    void this.router.navigateByUrl(url, { replaceUrl: true });
  }
  link(page = ''): string {
    const locale = isLegalPage(page) ? this.locale() : this.lang();
    return '/nebunny' + (page ? '/' + page : '') + '?lang=' + locale;
  }
  routeLink(page = '') {
    return this.router.parseUrl(this.link(page));
  }
  playTrailer(player: HTMLVideoElement): void {
    // The anchor still leads to the native controls if the browser blocks playback.
    void player.play().catch(() => player.focus({ preventScroll: true }));
  }
  move(direction: number): void {
    this.selected.update(
      (i) => (i + direction + this.screenshots.length) % this.screenshots.length,
    );
  }
}
