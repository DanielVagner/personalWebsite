import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LanguageService } from '../../core/language.service';
import { Contact } from './contact';
import { CONTACT_ENDPOINT } from './contact.config';

describe('Contact', () => {
  const originalLang = document.documentElement.lang;
  const storedLang = localStorage.getItem('dv.lang');
  afterEach(() => {
    vi.restoreAllMocks();
    document.documentElement.lang = originalLang;
    if (storedLang === null) localStorage.removeItem('dv.lang');
    else localStorage.setItem('dv.lang', storedLang);
  });

  it('validates Material inputs, keeps values across languages, and resets after success', async () => {
    const post = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(new Response(null, { status: 204 }));
    const fixture = TestBed.createComponent(Contact);
    const root: HTMLElement = fixture.nativeElement;
    const language = TestBed.inject(LanguageService);
    language.set('cs');
    fixture.detectChanges();

    const submit = root.querySelector<HTMLButtonElement>('button[type=submit]')!;
    submit.click();
    await fixture.whenStable();
    expect(post).not.toHaveBeenCalled();
    expect(root.querySelectorAll('mat-error')).toHaveLength(3);
    expect(root.querySelector('#brief-type-error')).not.toBeNull();

    function enter(id: string, value: string) {
      const field = root.querySelector<HTMLInputElement>('#brief-' + id)!;
      field.value = value;
      field.dispatchEvent(new Event('input'));
    }
    enter('name', 'Alex');
    enter('email', 'alex@example.com');
    enter('description', 'A bilingual website for a local bookshop.');
    root.querySelector<HTMLInputElement>('input[type=radio]')!.click();
    root.querySelector<HTMLElement>('#brief-deadline .mat-mdc-select-trigger')!.click();
    fixture.detectChanges();
    const options = [...document.querySelectorAll<HTMLElement>('mat-option')];
    options.find((option) => option.textContent.trim() === 'Do měsíce')!.click();
    language.set('en');
    fixture.detectChanges();
    expect(root.querySelector('#brief-deadline')?.textContent).toContain('Within a month');
    expect(root.querySelector('mat-error')).toBeNull();

    submit.click();
    await fixture.whenStable();
    expect(post).toHaveBeenCalledOnce();
    const [url, request] = post.mock.calls[0];
    expect(url).toBe(CONTACT_ENDPOINT);
    expect(JSON.parse(String(request?.body))).toMatchObject({
      name: 'Alex',
      email: 'alex@example.com',
      deadline: 'Within a month',
      projectType: 'Web app',
      hp_field: '',
    });
    root.querySelector<HTMLButtonElement>('.success button')!.click();
    await fixture.whenStable();
    expect(root.querySelector<HTMLInputElement>('#brief-name')?.value).toBe('');
    expect(root.querySelector('mat-error')).toBeNull();
  });
});
