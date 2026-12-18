import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Assembly } from './assembly';

describe('Assembly', () => {
  it('advances once per click before the browser delivers any scroll events', () => {
    const fixture = TestBed.createComponent(Assembly);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const snaps = [...root.querySelectorAll<HTMLElement>('.asm__snap')];
    for (const snap of snaps) snap.scrollIntoView = vi.fn();
    const [previous, menu, next] = root.querySelectorAll<HTMLButtonElement>('.asm__steps button');
    next.click();
    next.click();
    next.click();
    fixture.detectChanges();
    expect(menu.textContent).toContain('4 / 6');
    expect(snaps[3].scrollIntoView).toHaveBeenCalledWith({ behavior: 'instant', block: 'start' });
    previous.click();
    previous.click();
    fixture.detectChanges();
    expect(menu.textContent).toContain('2 / 6');
  });
});
