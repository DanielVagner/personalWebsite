import { MatRipple } from '@angular/material/core';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { RevealDirective } from '../../core/reveal.directive';
import { PROCESS_TEXT } from '../../i18n/process.i18n';

let nextId = 0;

@Component({
  selector: 'app-process',
  imports: [MatRipple, RevealDirective],
  templateUrl: './process.html',
  styleUrl: './process.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Process {
  protected readonly t = inject(LanguageService).select(PROCESS_TEXT);

  protected readonly idPrefix = `process-${nextId++}`;

  protected readonly activeStep = signal(0);

  protected stepNumber(index: number): string {
    return String(index + 1).padStart(2, '0');
  }
}
