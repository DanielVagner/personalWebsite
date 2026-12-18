import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Nebunny } from './nebunny';

@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, RouterLink],
  templateUrl: './terms.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class TermsPage {
  readonly state = inject(Nebunny);
}
