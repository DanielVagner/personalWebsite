import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { Nebunny } from './nebunny';
import { NebunnyLanguage } from './language-switch';
import { operator } from './operator';
import { terms } from './terms-copy';

@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, RouterLink, NebunnyLanguage],
  templateUrl: './terms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class TermsPage {
  readonly state = inject(Nebunny);
  readonly operator = operator;
  readonly copy = computed(() => terms[this.state.locale()]);
}
