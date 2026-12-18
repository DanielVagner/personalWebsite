import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Nebunny } from './nebunny';
import { RevealDirective } from '../core/reveal.directive';
@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, MatIconButton, RouterLink, RevealDirective],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class HomePage {
  readonly state = inject(Nebunny);
}
