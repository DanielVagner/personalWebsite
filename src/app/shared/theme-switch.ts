import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { savedTheme, setTheme } from '../core/theme';

const copy = {
  cs: { light: 'Přepnout na světlý režim', dark: 'Přepnout na tmavý režim' },
  en: { light: 'Switch to light mode', dark: 'Switch to dark mode' },
  de: { light: 'Zum hellen Modus wechseln', dark: 'Zum dunklen Modus wechseln' },
  es: { light: 'Cambiar al modo claro', dark: 'Cambiar al modo oscuro' },
};

@Component({
  selector: 'app-theme-switch',
  imports: [MatIconButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      matIconButton
      type="button"
      (click)="toggle()"
      [title]="label()"
      [attr.aria-label]="label()"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path [attr.d]="icons[target()]" />
      </svg>
    </button>
  `,
  styles: `
    :host {
      display: flex;
    }
    button[matIconButton] {
      display: grid;
      place-items: center;
      padding: 0;
      color: var(--text);
    }
    svg {
      width: 22px;
      height: 22px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linejoin: round;
      stroke-linecap: round;
    }
  `,
})
export class ThemeSwitch {
  readonly lang = input.required<keyof typeof copy>();
  private readonly mode = signal(savedTheme());
  private readonly device = window.matchMedia?.('(prefers-color-scheme: dark)');
  private readonly deviceDark = signal(this.device?.matches ?? false);
  protected readonly target = computed(() => {
    const dark = this.mode() === 'system' ? this.deviceDark() : this.mode() === 'dark';
    return dark ? 'light' : 'dark';
  });
  protected readonly label = computed(() => copy[this.lang()][this.target()]);
  protected readonly icons = {
    light:
      'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
    dark: 'M21 13A9 9 0 1 1 11 3a7.5 7.5 0 0 0 10 10Z',
  };

  constructor() {
    const onChange = (event: MediaQueryListEvent) => this.deviceDark.set(event.matches);
    this.device?.addEventListener('change', onChange);
    inject(DestroyRef).onDestroy(() => this.device?.removeEventListener('change', onChange));
  }

  protected toggle(): void {
    const mode = this.target();
    this.mode.set(mode);
    setTheme(mode);
  }
}
