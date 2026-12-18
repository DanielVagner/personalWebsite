import { ThemeSwitch } from '../shared/theme-switch';
import { RevealDirective } from '../core/reveal.directive';
import { MatButton, MatIconButton } from '@angular/material/button';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  inject,
} from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LogoMark } from '../shared/logo-mark';
import { operator, privacy, privacyUpdated, PolicyLanguage } from './privacy';
import { NebunnySupport } from './support';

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
    preview: 'Pracovní návrh — není připraven k odeslání do obchodu.',
    termsTitle: 'Podmínky používání',
    termsIntro:
      'Pracovní návrh podmínek bude doplněn podle finálního vydání, licence a pravidel nákupů.',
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
    preview: 'Working draft — not ready for store submission.',
    termsTitle: 'Terms of use',
    termsIntro:
      'Draft terms will be completed according to the final release, licence and purchase rules.',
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

const policyNavigation = {
  de: {
    explore: 'Zum Spiel',
    privacy: 'Datenschutz',
    support: 'Support (EN)',
    back: 'Zurück zu Nebunny',
    footer: 'Weltraumabenteuer für Familien',
    terms: 'Nutzungsbedingungen (EN)',
  },
  es: {
    explore: 'Ver el juego',
    privacy: 'Privacidad',
    support: 'Asistencia (EN)',
    back: 'Volver a Nebunny',
    footer: 'Aventura espacial en familia',
    terms: 'Condiciones (EN)',
  },
};

@Component({
  selector: 'app-root',
  imports: [ThemeSwitch, RevealDirective, MatButton, MatIconButton, LogoMark, NebunnySupport],
  templateUrl: './nebunny.html',
  styleUrl: './nebunny.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nebunny {
  protected readonly page = location.pathname.split('/').filter(Boolean)[1] ?? '';
  protected readonly isPolicy = this.page === 'privacy-policy';
  protected readonly languages = this.isPolicy ? languages : languages.slice(0, 2);
  private readonly requested = new URLSearchParams(location.search).get('lang');
  protected readonly locale = signal<PolicyLanguage>(
    this.languages.find((item) => item.code === this.requested)?.code ??
      (this.isPolicy
        ? (languages.find((item) => item.code === navigator.language.split('-')[0])?.code ?? 'en')
        : 'cs'),
  );
  protected readonly languageLabel = computed(
    () => languages.find((item) => item.code === this.locale())!.group,
  );
  protected readonly lang = computed(() => (this.locale() === 'cs' ? 'cs' : 'en'));
  protected readonly t = computed(() => {
    const locale = this.locale();
    return locale === 'de' || locale === 'es'
      ? { ...copy.en, ...policyNavigation[locale] }
      : copy[locale];
  });
  protected readonly policy = computed(() => privacy[this.locale()]);
  protected readonly operator = operator;
  protected readonly updated = privacyUpdated;
  protected readonly home = signal(location.pathname + location.search);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  protected readonly selected = signal(0);
  protected readonly screenshots = [1, 2, 3, 4, 5, 6, 7, 8];

  constructor() {
    this.meta.updateTag({ name: 'robots', content: 'noindex, follow' });
    this.updateDocument();
    // The browser may look up a fragment before the lazy-loaded page exists.
    if (location.hash) {
      afterNextRender(() => {
        document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
      });
    }
  }
  private updateDocument(): void {
    document.documentElement.lang = this.locale();
    const url = new URL(this.link(this.page), 'https://daniel-vagner.dev').href;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });
    this.title.setTitle(
      this.isPolicy ? this.policy().title + ' | Nebunny' : 'Nebunny | Daniel Vágner',
    );
    this.meta.updateTag({
      name: 'description',
      content: this.isPolicy ? this.policy().summary : this.t().description,
    });
  }
  protected setLang(lang: PolicyLanguage): void {
    this.locale.set(lang);
    this.updateDocument();
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
    this.home.set(url.pathname + url.search);
  }
  protected link(page = ''): string {
    const locale = page === 'privacy-policy' ? this.locale() : this.lang();
    return '/nebunny' + (page ? '/' + page : '') + '?lang=' + locale;
  }
  protected playTrailer(player: HTMLVideoElement): void {
    // The anchor still leads to the native controls if the browser blocks playback.
    void player.play().catch(() => player.focus({ preventScroll: true }));
  }
  protected move(direction: number): void {
    this.selected.update(
      (i) => (i + direction + this.screenshots.length) % this.screenshots.length,
    );
  }
}
