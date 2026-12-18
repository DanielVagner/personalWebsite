import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButton, MatIconButton } from '@angular/material/button';
import { Nebunny } from './nebunny';
import { NebunnySupport } from './support';
@Component({
  selector: 'app-nebunny-page',
  imports: [MatButton, RouterLink, NebunnySupport],
  templateUrl: './support-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display:contents' },
})
export class SupportPage {
  readonly state = inject(Nebunny);
}
