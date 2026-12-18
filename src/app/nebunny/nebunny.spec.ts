import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Nebunny } from './nebunny';

describe('Nebunny', () => {
  let fixture: ComponentFixture<Nebunny>;
  const originalUrl = location.href;
  const originalTitle = document.title;
  const originalLang = document.documentElement.lang;
  const originalCanonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const originalOgUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content');
  const originalMeta = new Map(
    ['robots', 'description'].map((name) => [
      name,
      document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content,
    ]),
  );

  function render(path: string): HTMLElement {
    history.replaceState(null, '', path);
    fixture = TestBed.createComponent(Nebunny);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  afterEach(() => {
    vi.restoreAllMocks();
    history.replaceState(null, '', originalUrl);
    document.title = originalTitle;
    document.documentElement.lang = originalLang;
    if (originalCanonical)
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', originalCanonical);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (originalOgUrl) ogUrl?.setAttribute('content', originalOgUrl);
    else ogUrl?.remove();
    for (const [name, content] of originalMeta) {
      const meta = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
      if (content === undefined) meta?.remove();
      else if (meta) meta.content = content;
    }
  });

  it('renders the home, all gallery thumbnails and links to the subpages', () => {
    const root = render('/nebunny?lang=en');
    expect(root.querySelector('h1')?.textContent).toContain('Little bunny.');
    expect(root.querySelectorAll('.thumbs button')).toHaveLength(8);
    for (const path of ['privacy-policy', 'terms', 'support']) {
      expect(root.querySelector(`a[href="/nebunny/${path}?lang=en"]`)).not.toBeNull();
    }
    expect(root.querySelector('a[href="/"]')).toBeNull();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
  });

  it('cycles the gallery and selects a thumbnail', () => {
    const root = render('/nebunny?lang=en');
    const image = root.querySelector<HTMLImageElement>('.gallery-main img')!;
    root.querySelector<HTMLButtonElement>('[aria-label="Previous screenshot"]')!.click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-8.png');
    root.querySelector<HTMLButtonElement>('[aria-label="Next screenshot"]')!.click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-1.png');
    root.querySelectorAll<HTMLButtonElement>('.thumbs button')[2].click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-3.png');
  });

  it('loads one trailer on demand in the selected language', () => {
    const root = render('/nebunny?lang=en');
    const video = root.querySelector<HTMLVideoElement>('video#trailer')!;
    expect(root.querySelector('a[href="/nebunny?lang=en#trailer"]')).not.toBeNull();
    expect(root.querySelector('a[href="/nebunny?lang=en#game"]')).not.toBeNull();
    expect(video.controls).toBe(true);
    expect(video.preload).toBe('none');
    expect(video.getAttribute('src')).toBe('/nebunny-media/trailer-en.mp4');
    root.querySelector<HTMLButtonElement>('.langs button')!.click();
    fixture.detectChanges();
    expect(video.getAttribute('src')).toBe('/nebunny-media/trailer-cs.mp4');
    expect(video.querySelector('track')?.getAttribute('src')).toBe('/nebunny-media/trailer-cs.vtt');
    expect(root.querySelector('a[href="/nebunny?lang=cs#trailer"]')).not.toBeNull();
  });

  it('switches language and preserves it in the URL and links', () => {
    const root = render('/nebunny?lang=en');
    root.querySelector<HTMLButtonElement>('.langs button')!.click();
    fixture.detectChanges();
    expect(document.documentElement.lang).toBe('cs');
    expect(location.search).toBe('?lang=cs');
    expect(root.querySelector('h1')?.textContent).toContain('Malý zajíček.');
    expect(root.querySelector('a[href="/nebunny/support?lang=cs"]')).not.toBeNull();
  });

  it('keeps the support draft across languages and retries with a fixed mail subject', async () => {
    const post = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 429 }))
      .mockResolvedValueOnce(Response.json({ success: true }));
    const root = render('/nebunny/support?lang=cs');
    const submit = root.querySelector<HTMLButtonElement>('button[type=submit]')!;
    submit.click();
    await fixture.whenStable();
    expect(post).not.toHaveBeenCalled();
    expect(root.querySelectorAll('mat-error')).toHaveLength(2);
    root.querySelector<HTMLElement>('mat-select .mat-mdc-select-trigger')!.click();
    fixture.detectChanges();
    const topics = [...document.querySelectorAll<HTMLElement>('mat-option')];
    expect(topics).toHaveLength(5);
    topics.find((option) => option.textContent.trim() === 'Technický problém')!.click();
    const address = root.querySelector<HTMLInputElement>('input[type=email]')!;
    address.value = 'player@example.org';
    address.dispatchEvent(new Event('input'));
    const message = root.querySelector('textarea')!;
    message.value = 'Where can I find the map? & more';
    message.dispatchEvent(new Event('input'));
    root.querySelectorAll<HTMLButtonElement>('.langs button')[1].click();
    fixture.detectChanges();
    submit.click();
    await fixture.whenStable();
    expect(root.querySelector('[role=alert]')?.textContent).toContain('10 minutes');
    const fallback = new URL(root.querySelector<HTMLAnchorElement>('a[href^="mailto:"]')!.href);
    expect(fallback.searchParams.get('subject')).toBe('Nebunny support');
    expect(fallback.searchParams.get('body')).toContain(message.value);
    expect(message.value).toContain('find the map');
    submit.click();
    await fixture.whenStable();
    expect(post).toHaveBeenCalledTimes(2);
    const [url, options] = post.mock.calls[1];
    expect(url).toBe('/api/contact');
    expect(JSON.parse(String(options?.body))).toEqual({
      source: 'nebunny-support',
      topic: 'Technical issue',
      language: 'en',
      email: 'player@example.org',
      message: message.value,
      hp_field: '',
    });
    expect(root.querySelector('[role=status]')?.textContent).toContain('Message received');
    root.querySelector<HTMLButtonElement>('app-nebunny-support button')!.click();
    fixture.detectChanges();
    expect(root.querySelector('textarea')?.value).toBe('');
  });

  it.each([
    [404, 'local preview'],
    [403, 'spam check'],
    [503, 'spam check'],
    [500, 'couldn’t send'],
  ] as const)('keeps the message available by email after HTTP %s', async (status, explanation) => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status }));
    const root = render('/nebunny/support?lang=en');
    const address = root.querySelector<HTMLInputElement>('input[type=email]')!;
    address.value = 'player@example.org';
    address.dispatchEvent(new Event('input'));
    const message = root.querySelector('textarea')!;
    message.value = 'My question & more';
    message.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    root.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await fixture.whenStable();
    expect(root.querySelector('[role=alert]')?.textContent).toContain(explanation);
    expect(root.querySelector('button[type=submit]') === null).toBe(status === 404);
    const fallback = new URL(root.querySelector<HTMLAnchorElement>('a[href^="mailto:"]')!.href);
    expect(fallback.searchParams.get('subject')).toBe('Nebunny support');
    expect(fallback.searchParams.get('body')).toContain('My question & more');
  });

  it.each([
    ['terms', 'Terms of use'],
    ['support', 'Nebunny support'],
  ])('renders /nebunny/%s directly', (path, heading) => {
    const root = render(`/nebunny/${path}?lang=en`);
    expect(root.querySelector('h1')?.textContent).toContain(heading);
    expect(root.querySelector('a.back')?.getAttribute('href')).toBe('/nebunny?lang=en');
    if (path === 'support') {
      expect(root.querySelector('a[href^="mailto:"]')).not.toBeNull();
    } else {
      expect(root.querySelector('.notice')?.textContent).toContain('Working draft');
    }
  });

  it.each([
    ['cs', 'Zásady ochrany soukromí', '6 měsíců'],
    ['en', 'Privacy policy', '6 months'],
    ['de', 'Datenschutzerklärung', '6 Monate'],
    ['es', 'Política de privacidad', '6 meses'],
  ])('publishes the full privacy policy in %s', (lang, title, retention) => {
    const root = render('/nebunny/privacy-policy?lang=' + lang);
    expect(document.documentElement.lang).toBe(lang);
    expect(document.title).toContain(title);
    expect(root.querySelector('h1')?.textContent).toBe(title);
    expect(root.querySelector('.notice')).toBeNull();
    expect(root.querySelector('address')?.textContent).toContain('01673459');
    expect(root.querySelector('address a[href^="tel:"]')).toBeNull();
    expect(root.querySelector('#support')?.textContent).toContain(retention);
    expect(root.querySelector('#website')?.textContent).toContain('BotID Basic');
    expect(root.querySelectorAll('.langs button')).toHaveLength(4);
    expect(root.querySelector('a[href="/"]')).toBeNull();
    for (const link of root.querySelectorAll<HTMLAnchorElement>('.contents a')) {
      expect(link.search).toBe('?lang=' + lang);
      expect(root.querySelector(link.hash)).not.toBeNull();
    }
    root.querySelector<HTMLButtonElement>('.langs [lang=es]')!.click();
    fixture.detectChanges();
    expect(location.search).toBe('?lang=es');
    expect(root.querySelector('h1')?.textContent).toBe('Política de privacidad');
    expect(root.querySelector('a[href="/nebunny/support?lang=en"]')).not.toBeNull();
  });
});
