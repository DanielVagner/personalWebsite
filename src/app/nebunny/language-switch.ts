import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import type { Nebunny } from './nebunny';

@Component({
  selector: 'app-nebunny-language',
  imports: [MatButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'langs', role: 'group', '[attr.aria-label]': 'state().languageLabel()' },
  template: `
    @for (language of state().languages; track language.code) {
      <button
        matButton
        type="button"
        (click)="state().setLang(language.code)"
        [attr.lang]="language.code"
        [title]="language.name"
        [attr.aria-pressed]="state().locale() === language.code"
      >
        {{ language.label }}
      </button>
    }
  `,
})
export class NebunnyLanguage {
  readonly state = input.required<Nebunny>();
}
