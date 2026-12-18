import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ThemeSwitch } from '../shared/theme-switch';
import { applyTheme, savedTheme, setTheme } from './theme';

describe('Site appearance', () => {
  const initialMode = savedTheme();

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    setTheme(initialMode);
  });

  it('follows device changes until one click selects an explicit theme', () => {
    setTheme('system');
    const device = Object.assign(new EventTarget(), { matches: true });
    vi.stubGlobal('matchMedia', () => device);
    const fixture = TestBed.createComponent(ThemeSwitch);
    fixture.componentRef.setInput('lang', 'cs');
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.title).toBe('Přepnout na světlý režim');
    device.dispatchEvent(Object.assign(new Event('change'), { matches: false }));
    fixture.detectChanges();
    expect(button.title).toBe('Přepnout na tmavý režim');
    button.click();
    expect(savedTheme()).toBe('dark');
    fixture.componentRef.setInput('lang', 'en');
    fixture.detectChanges();
    expect(button.title).toBe('Switch to light mode');
    button.click();
    expect(savedTheme()).toBe('light');
  });

  it('remembers explicit choices and removes the override for the system scheme', () => {
    for (const mode of ['dark', 'light'] as const) {
      setTheme(mode);
      expect(savedTheme()).toBe(mode);
      expect(document.documentElement.getAttribute('data-mode')).toBe(mode);
    }
    setTheme('system');
    expect(savedTheme()).toBe('system');
    expect(document.documentElement.hasAttribute('data-mode')).toBe(false);
  });

  it('can change appearance even with storage disabled', () => {
    const blocked = () => {
      throw new Error('Storage disabled');
    };
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
    expect(savedTheme()).toBe('system');
    setTheme('dark');
    expect(document.documentElement.getAttribute('data-mode')).toBe('dark');
    applyTheme('system');
    expect(document.documentElement.hasAttribute('data-mode')).toBe(false);
  });
});
