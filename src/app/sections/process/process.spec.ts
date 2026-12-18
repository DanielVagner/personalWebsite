import { TestBed } from '@angular/core/testing';
import { Process } from './process';

describe('Process', () => {
  it('keeps exactly one panel selected even on repeated clicks', () => {
    const fixture = TestBed.createComponent(Process);
    fixture.detectChanges();
    const root: HTMLElement = fixture.nativeElement;
    const buttons = root.querySelectorAll('button');
    expect(buttons[0].ariaExpanded).toBe('true');
    for (const index of [0, 3, 3, 1, 2, 0]) {
      buttons[index].click();
      fixture.detectChanges();
      expect([...root.querySelectorAll('[aria-expanded=true]')]).toEqual([buttons[index]]);
      const visible = root.querySelectorAll('[role=region][aria-hidden=false]');
      expect(visible).toHaveLength(1);
      expect(visible[0].id).toBe(buttons[index].getAttribute('aria-controls'));
    }
  });
});
