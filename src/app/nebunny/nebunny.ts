import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { LogoMark } from '../shared/logo-mark';

const copy = {
  cs: {
    title: 'Malý zajíček.', headline: 'Velké vesmírné dobrodružství.',
    description: 'Vydej se s Nebunnym za hvězdami. Objevuj kouzelné planety, překonávej překážky a pomoz novým kamarádům vrátit světlo do vesmíru.',
    explore: 'Objev hru', privacy: 'Ochrana soukromí', support: 'Podpora', terms: 'Podmínky', back: 'Zpět na Nebunny',
    planets: 'Sedm světů k objevování.', planetsDesc: 'Každá planeta přináší nové prostředí, schopnosti a přátele.',
    gallery: ['Mořská perla','Podmořský svět','Krystalové jeskyně','Mlhovina Cukrová vata','Vesmírné dobrodružství','Přátelé a výzvy','Jetpack a skoky','Hra pro každého'],
    family: 'Dobrodružství pro celou rodinu.', familyDesc: 'Jednoduché ovládání pro nejmenší hráče, více výzev pro zkušenější objevitele.',
    features: [['7 planet','Jedinečné světy plné překvapení.'],['3 obtížnosti','Každý si najde vlastní tempo.'],['3 planety zdarma','Jednorázové odemčení celého dobrodružství.'],['Bez reklam','Soustřeď se jen na hraní.']],
    trailer: 'Přehrát trailer',
    legal: 'Informace pro rodiče', legalDesc: 'Informace o soukromí, podmínkách používání a kontakt na podporu.',
    preview: 'Pracovní návrh — není připraven k odeslání do obchodu.',
    privacyTitle: 'Zásady ochrany soukromí', privacyIntro: 'Nebunny je rodinná hra primárně určená mladším dětem. Tato stránka bude obsahovat informace o zpracování údajů při používání hry.',
    privacyItems: [['Údaje a oprávnění','Před zveřejněním ověříme skutečné zpracování údajů v Unity, nákupy, diagnostiku a oprávnění.'],['Údaje dětí','Zásady budou zahrnovat specifickou ochranu dětí a kontaktní mechanismus pro rodiče.'],['Uchování a odstranění','Doplníme ověřené informace o uchovávání a možnostech odstranění údajů.']],
    termsTitle: 'Podmínky používání', termsIntro: 'Pracovní návrh podmínek bude doplněn podle finálního vydání, licence a pravidel nákupů.',
    supportTitle: 'Podpora Nebunny', supportIntro: 'Potřebujete pomoc s hraním, nákupem nebo máte otázku ohledně soukromí?', contact: 'Napsat na podporu', footer: 'Rodinná vesmírná adventura', portfolio: 'Osobní web',
  },
  en: {
    title: 'Little bunny.', headline: 'Big space adventure.',
    description: 'Join Nebunny on a journey to the stars. Explore magical planets, overcome obstacles and help new friends bring light back to the universe.',
    explore: 'Explore the game', privacy: 'Privacy policy', support: 'Support', terms: 'Terms of use', back: 'Back to Nebunny',
    planets: 'Seven worlds to discover.', planetsDesc: 'Every planet brings a new environment, abilities and friends.',
    gallery: ['Pearl Sea','Underwater world','Crystal Caves','Cotton Candy Nebula','Space adventure','Friends and challenges','Jetpack and jumps','A game for everyone'],
    family: 'An adventure for the whole family.', familyDesc: 'Simple controls for little players, with more challenges for experienced explorers.',
    features: [['7 planets','Unique worlds full of surprises.'],['3 difficulties','Play at your own pace.'],['3 free planets','A single purchase unlocks the adventure.'],['No ads','Just enjoy the game.']],
    trailer: 'Watch trailer',
    legal: 'For parents', legalDesc: 'Privacy information, terms of use and contact details for support.',
    preview: 'Working draft — not ready for store submission.',
    privacyTitle: 'Privacy policy', privacyIntro: 'Nebunny is a family game designed primarily for young children. This page will explain how information is handled while using the game.',
    privacyItems: [['Data and permissions','Before publishing, we will verify Unity data processing, purchases, diagnostics and permissions.'],['Children’s data','The policy will cover protections for children and a contact mechanism for parents.'],['Retention and deletion','Verified details on retention and deletion options will be added.']],
    termsTitle: 'Terms of use', termsIntro: 'Draft terms will be completed according to the final release, licence and purchase rules.',
    supportTitle: 'Nebunny support', supportIntro: 'Need help playing, making a purchase or have a privacy question?', contact: 'Contact support', footer: 'Family space adventure', portfolio: 'Personal website',
  },
} as const;

@Component({
  selector: 'app-root',
  imports: [LogoMark],
  templateUrl: './nebunny.html',
  styleUrl: './nebunny.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nebunny {
  protected readonly lang = signal<'cs' | 'en'>(new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'cs');
  protected readonly t = computed(() => copy[this.lang()]);
  protected get home(): string { return location.pathname + location.search; }
  protected readonly page = location.pathname.split('/').filter(Boolean)[1] ?? '';
  protected readonly selected = signal(0);
  protected readonly screenshots = [1,2,3,4,5,6,7,8];

  constructor() {
    inject(Title).setTitle('Nebunny | Daniel Vágner');
    inject(Meta).updateTag({ name: 'robots', content: 'noindex, follow' });
    inject(Meta).updateTag({ name: 'description', content: 'Nebunny — a family space adventure.' });
    document.documentElement.lang = this.lang();
  }
  protected setLang(lang: 'cs' | 'en'): void {
    this.lang.set(lang);
    document.documentElement.lang = lang;
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
  protected link(page = ''): string { return '/nebunny' + (page ? '/' + page : '') + '?lang=' + this.lang(); }
  protected playTrailer(player: HTMLVideoElement): void {
    // The anchor still leads to the native controls if the browser blocks playback.
    void player.play().catch(() => player.focus({ preventScroll: true }));
  }
  protected move(direction: number): void { this.selected.update(i => (i + direction + this.screenshots.length) % this.screenshots.length); }
}
