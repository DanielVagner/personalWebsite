import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Nebunny } from './nebunny';
import { RevealDirective } from '../core/reveal.directive';
const galleries = [
  {
    label: { cs: 'Mise', en: 'Missions' },
    title: { cs: 'Sedm světů k objevování.', en: 'Seven worlds to discover.' },
    description: {
      cs: 'Každá planeta přináší nové prostředí, schopnosti a přátele.',
      en: 'Every planet brings a new environment, abilities and friends.',
    },
    shots: [
      ['world-1.png', 'Mořská perla', 'Pearl Sea'],
      ['world-2.png', 'Podmořský svět', 'Underwater world'],
      ['world-3.png', 'Krystalové jeskyně', 'Crystal Caves'],
      ['world-4.png', 'Mlhovina Cukrová vata', 'Cotton Candy Nebula'],
      ['world-5.png', 'Vesmírné dobrodružství', 'Space adventure'],
      ['world-6.png', 'Přátelé a výzvy', 'Friends and challenges'],
      ['world-7.png', 'Jetpack a skoky', 'Jetpack and jumps'],
      ['world-8.png', 'Hra pro každého', 'A game for everyone'],
    ],
  },
  {
    label: { cs: 'Oblečky', en: 'Outfits' },
    title: { cs: 'Co si vezmeš do vesmíru?', en: 'Suit up for space!' },
    description: {
      cs: 'Za nasbírané mrkve můžeš zajíčkovi pořídit nový skafandr.',
      en: 'Trade the carrots you collect for a new spacesuit for Nebunny.',
    },
    shots: [
      ['carrot.webp', 'Mrkvový skafandr', 'Carrot spacesuit'],
      ['ice.webp', 'Ledově modrý skafandr', 'Ice blue spacesuit'],
      ['pink.webp', 'Růžový skafandr', 'Pink spacesuit'],
      ['gold.webp', 'Zlatý skafandr', 'Golden spacesuit'],
    ],
  },
  {
    label: { cs: 'Raketa', en: 'Rocket' },
    title: { cs: 'Raketa podle tebe.', en: 'Your very own rocket.' },
    description: {
      cs: 'Vyber si barvu i křídla a vyraz k další planetě.',
      en: 'Pick a colour and a set of wings, then set off for the next planet.',
    },
    shots: [
      ['fins.webp', 'Červená křídla', 'Red fins'],
      ['wings.webp', 'Motýlí křídla', 'Butterfly wings'],
      ['stars.webp', 'Hvězdný pohon', 'Star thrusters'],
      ['cloud.webp', 'Raketa s korunkou', 'A rocket with a crown'],
    ],
  },
  {
    label: { cs: 'Domeček', en: 'Home' },
    title: { cs: 'Doma na Mrkvánku.', en: 'At home on Carroton.' },
    description: {
      cs: 'Vypěstuj si mrkve na zahrádce, zařiď si pokoj a pozvi kamarády na návštěvu.',
      en: 'Grow carrots in the garden, decorate your room and invite friends over.',
    },
    shots: [
      ['carroton.png', 'Na houpacím koníkovi', 'A rocking horse ride'],
      ['garden-cs.webp', 'Sklizeň mrkví', 'Harvesting carrots', 'garden-en.webp'],
      ['furniture.webp', 'Výběr nábytku', 'Choosing furniture'],
      ['digger.webp', 'Ryjec na návštěvě', 'A visit from Digger'],
    ],
  },
] as const;

@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, MatIconButton, RouterLink, RevealDirective],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class HomePage {
  readonly state = inject(Nebunny);
  readonly galleries = galleries;
  readonly category = signal(0);
  readonly gallery = computed(() => galleries[this.category()]);
  readonly selected = signal(0);
  readonly screenshots = computed(() => {
    const english = this.state.lang() === 'en';
    return this.gallery().shots.map(([file, cs, en, englishFile]) => ({
      src: '/nebunny-media/' + (english && englishFile ? englishFile : file),
      caption: english ? en : cs,
    }));
  });

  selectCategory(index: number): void {
    this.selected.set(0);
    this.category.set(index);
  }

  move(direction: number): void {
    const count = this.screenshots().length;
    this.selected.update((i) => (i + direction + count) % count);
  }
}
