import { Component, ChangeDetectionStrategy, inject, computed, effect } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Nebunny } from './nebunny';
import { NebunnyLanguage } from './language-switch';
import { privacy, privacyUpdated } from './privacy';
import { operator } from './operator';
@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, RouterLink, NebunnyLanguage],
  templateUrl: './privacy-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class PrivacyPage {
  readonly state = inject(Nebunny);
  readonly policy = computed(() => privacy[this.state.locale()]);
  readonly operator = operator;
  readonly updated = privacyUpdated;
  private readonly meta = inject(Meta);
  constructor() {
    effect(() => this.meta.updateTag({ name: 'description', content: this.policy().summary }));
  }
}
