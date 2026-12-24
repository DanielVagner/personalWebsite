import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Nebunny } from './nebunny';
import { provideRouter, Router } from '@angular/router';
import { nebunnyRoutes } from './routes';

describe('Nebunny', async () => {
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

  async function render(path: string): Promise<HTMLElement> {
    TestBed.configureTestingModule({ providers: [provideRouter(nebunnyRoutes)] });
    history.replaceState(null, '', path);
    fixture = TestBed.createComponent(Nebunny);
    fixture.detectChanges();
    await TestBed.inject(Router).navigateByUrl(path);
    await fixture.whenStable();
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

  it('renders the home, all gallery thumbnails and links to the subpages', async () => {
    const root = await render('/nebunny?lang=en');
    expect(root.querySelector('h1')?.textContent).toContain('Little bunny.');
    expect(root.querySelectorAll('.thumbs button')).toHaveLength(8);
    for (const path of ['privacy-policy', 'terms', 'support']) {
      expect(root.querySelector(`header nav a[href="/nebunny/${path}?lang=en"]`)).not.toBeNull();
    }
    expect(root.querySelector('a[href="/"]')).toBeNull();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex, follow',
    );
  });

  it('announces the release and links to Nebunny on Google Play in the selected language', async () => {
    const root = await render('/nebunny');
    const download = root.querySelector<HTMLAnchorElement>('.actions a')!;
    const listing = 'https://play.google.com/store/apps/details?id=com.nebunnygame.nebunny';
    expect(root.querySelector('.game-id')?.textContent).toContain('Nově na Google Play');
    expect(download.textContent.trim()).toBe('Stáhnout hru');
    expect(download.href).toBe(listing + '&hl=cs');

    root.querySelector<HTMLButtonElement>('.langs [lang=en]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(root.querySelector('.game-id')?.textContent).toContain('Out now on Google Play');
    expect(download.textContent.trim()).toBe('Download');
    expect(download.href).toBe(listing + '&hl=en');
  });

  it('cycles the gallery and selects a thumbnail', async () => {
    const root = await render('/nebunny?lang=en');
    const image = root.querySelector<HTMLImageElement>('.gallery-main img')!;
    root.querySelector<HTMLButtonElement>('[aria-label="Previous screenshot"]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-8.png');
    root.querySelector<HTMLButtonElement>('[aria-label="Next screenshot"]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-1.png');
    root.querySelectorAll<HTMLButtonElement>('.thumbs button')[2].click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/world-3.png');
  });

  it('resets the gallery on category changes and localizes the garden in place', async () => {
    const root = await render('/nebunny?lang=en');
    const categories = root.querySelectorAll<HTMLButtonElement>('.categories button');
    const image = root.querySelector<HTMLImageElement>('.gallery-main img')!;
    root.querySelectorAll<HTMLButtonElement>('.thumbs button')[7].click();
    fixture.detectChanges();
    categories[3].click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/carroton.png');
    expect(root.querySelectorAll('.thumbs button')).toHaveLength(4);
    root.querySelector<HTMLButtonElement>('[aria-label="Next screenshot"]')!.click();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/garden-en.webp');
    root.querySelector<HTMLButtonElement>('.langs button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(image.getAttribute('src')).toBe('/nebunny-media/garden-cs.webp');
    expect(image.alt).toBe('Sklizeň mrkví');
  });

  it('navigates between lazy routes while keeping the header and theme control mounted', async () => {
    const root = await render('/nebunny?lang=cs');
    const header = root.querySelector('header');
    const theme = root.querySelector('app-theme-switch');
    const link = root.querySelector<HTMLAnchorElement>('nav a[href="/nebunny/support?lang=cs"]')!;
    const click = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
    link.dispatchEvent(click);
    await fixture.whenStable();
    expect(click.defaultPrevented).toBe(true);
    expect(TestBed.inject(Router).url).toBe('/nebunny/support?lang=cs');
    expect(root.querySelector('h1')?.textContent).toBe('Podpora Nebunny');
    expect(root.querySelector('header')).toBe(header);
    expect(root.querySelector('app-theme-switch')).toBe(theme);
    await TestBed.inject(Router).navigateByUrl('/nebunny/privacy-policy?lang=de');
    await fixture.whenStable();
    expect(root.querySelector('h1')?.textContent).toBe('Datenschutzerklärung');
    expect(root.querySelector('header')).toBe(header);
  });

  it('loads one trailer on demand in the selected language', async () => {
    const root = await render('/nebunny?lang=en');
    const video = root.querySelector<HTMLVideoElement>('video#trailer')!;
    expect(root.querySelector('a[href="/nebunny?lang=en#trailer"]')).not.toBeNull();
    expect(root.querySelector('a[href="/nebunny?lang=en#game"]')).not.toBeNull();
    expect(video.controls).toBe(true);
    expect(video.preload).toBe('none');
    expect(video.getAttribute('src')).toBe('/nebunny-media/trailer-en.mp4');
    root.querySelector<HTMLButtonElement>('.langs button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(video.getAttribute('src')).toBe('/nebunny-media/trailer-cs.mp4');
    expect(video.querySelector('track')?.getAttribute('src')).toBe('/nebunny-media/trailer-cs.vtt');
    expect(root.querySelector('a[href="/nebunny?lang=cs#trailer"]')).not.toBeNull();
  });

  it('switches language and preserves it in the URL and links', async () => {
    const root = await render('/nebunny?lang=en');
    root.querySelector<HTMLButtonElement>('.langs button')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(document.documentElement.lang).toBe('cs');
    expect(TestBed.inject(Router).url).toBe('/nebunny?lang=cs');
    expect(root.querySelector('h1')?.textContent).toContain('Malý zajíček.');
    expect(root.querySelector('a[href="/nebunny/support?lang=cs"]')).not.toBeNull();
  });

  it('keeps the support draft across languages and retries with a fixed mail subject', async () => {
    const post = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response(null, { status: 429 }))
      .mockResolvedValueOnce(Response.json({ success: true }));
    const root = await render('/nebunny/support?lang=cs');
    const submit = root.querySelector<HTMLButtonElement>('button[type=submit]')!;
    submit.click();
    await fixture.whenStable();
    expect(post).not.toHaveBeenCalled();
    expect(root.querySelectorAll('mat-error')).toHaveLength(2);
    root.querySelector<HTMLElement>('mat-select .mat-mdc-select-trigger')!.click();
    await fixture.whenStable();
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
    await fixture.whenStable();
    fixture.detectChanges();
    expect(root.querySelector('textarea')?.value).toBe('');
  });

  it.each([
    [404, 'local preview'],
    [403, 'spam check'],
    [503, 'spam check'],
    [500, 'Your message couldn’t be sent'],
  ] as const)('keeps the message available by email after HTTP %s', async (status, explanation) => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status }));
    const root = await render('/nebunny/support?lang=en');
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
  ])('renders /nebunny/%s directly', async (path, heading) => {
    const root = await render(`/nebunny/${path}?lang=en`);
    expect(root.querySelector('h1')?.textContent).toContain(heading);
    expect(root.querySelector('a.back')?.getAttribute('href')).toBe('/nebunny?lang=en');
    if (path === 'support') {
      expect(root.querySelector('a[href^="mailto:"]')).not.toBeNull();
    } else {
      expect(root.querySelector('#purchase')?.textContent).toContain('one-time');
      expect(root.querySelector('main')?.textContent).not.toContain('Working draft');
    }
  });

  it('links each Czech terms entry to the corresponding section', async () => {
    const root = await render('/nebunny/terms?lang=cs');
    expect(root.querySelector('#purchase')?.textContent).toContain('jednorázový');
    expect(root.querySelector('address')?.textContent).toContain('01673459');
    const links = root.querySelectorAll<HTMLAnchorElement>('.contents a');
    expect(links.length).toBe(6);
    for (const link of links) {
      expect(link.search).toBe('?lang=cs');
      expect(root.querySelector(link.hash + ' h2')?.textContent).toBe(link.textContent);
    }
  });

  it.each([
    ['de', 'Nutzungsbedingungen', 'Widerruf und Erstattung', 'Informationen für Eltern'],
    ['es', 'Condiciones de uso', 'Desistimiento y reembolsos', 'Información para las familias'],
  ])(
    'keeps %s when following links between legal documents',
    async (lang, title, refunds, parents) => {
      const root = await render('/nebunny/privacy-policy?lang=' + lang);
      const terms = root.querySelector<HTMLAnchorElement>(
        `header nav a[href="/nebunny/terms?lang=${lang}"]`,
      )!;
      expect(terms.textContent?.trim()).toBe(title);
      terms.click();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(document.documentElement.lang).toBe(lang);
      expect(document.title).toBe(title + ' | Nebunny');
      expect(root.querySelector('h1')?.textContent).toBe(title);
      expect(root.querySelector('.kids h2')?.textContent).toBe(parents);
      expect(root.querySelectorAll('main article')).toHaveLength(6);
      expect(root.querySelector('#refunds h2')?.textContent).toBe(refunds);
      expect(root.querySelector(`#refunds a[href$="?hl=${lang}"]`)).not.toBeNull();
      expect(root.querySelector('a.back')?.getAttribute('href')).toBe('/nebunny?lang=en');
      expect(root.querySelector('main a[href="/nebunny/support?lang=en"]')).not.toBeNull();
      const privacy = root.querySelector<HTMLAnchorElement>(
        `main a[href="/nebunny/privacy-policy?lang=${lang}"]`,
      )!;
      privacy.click();
      await fixture.whenStable();
      expect(TestBed.inject(Router).url).toBe('/nebunny/privacy-policy?lang=' + lang);
    },
  );

  it('keeps the active terms section when switching from German to Spanish', async () => {
    const root = await render('/nebunny/terms?lang=de#purchase');
    expect(root.querySelector('header .langs')).toBeNull();
    expect(root.querySelectorAll('main .langs button')).toHaveLength(4);
    expect(root.querySelector('#purchase')?.textContent).toContain('Ein einmaliger Kauf');
    root.querySelector<HTMLButtonElement>('.langs [lang=es]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/nebunny/terms?lang=es#purchase');
    expect(root.querySelector('#purchase')?.textContent).toContain('Una compra única');
    expect(root.querySelector('footer a[href="/nebunny/privacy-policy?lang=es"]')).not.toBeNull();
  });

  it.each([
    ['cs', 'Zásady ochrany soukromí', '6 měsíců'],
    ['en', 'Privacy policy', '6 months'],
    ['de', 'Datenschutzerklärung', '6 Monate'],
    ['es', 'Política de privacidad', '6 meses'],
  ])('publishes the full privacy policy in %s', async (lang, title, retention) => {
    const root = await render('/nebunny/privacy-policy?lang=' + lang);
    expect(document.documentElement.lang).toBe(lang);
    expect(document.title).toContain(title);
    expect(root.querySelector('h1')?.textContent).toBe(title);
    expect(root.querySelector('.notice')).toBeNull();
    expect(root.querySelector('address')?.textContent).toContain('01673459');
    expect(root.querySelector('address a[href^="tel:"]')).toBeNull();
    expect(root.querySelector('#support')?.textContent).toContain(retention);
    expect(root.querySelector('#website')?.textContent).toContain('BotID Basic');
    expect(root.querySelector('header .langs')).toBeNull();
    expect(root.querySelectorAll('main .langs button')).toHaveLength(4);
    expect(root.querySelector('a[href="/"]')).toBeNull();
    for (const link of root.querySelectorAll<HTMLAnchorElement>('.contents a')) {
      expect(link.search).toBe('?lang=' + lang);
      expect(root.querySelector(link.hash)).not.toBeNull();
    }
    root.querySelector<HTMLButtonElement>('.langs [lang=es]')!.click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(TestBed.inject(Router).url).toBe('/nebunny/privacy-policy?lang=es');
    expect(root.querySelector('h1')?.textContent).toBe('Política de privacidad');
    expect(root.querySelector('a[href="/nebunny/support?lang=en"]')).not.toBeNull();
  });
});
