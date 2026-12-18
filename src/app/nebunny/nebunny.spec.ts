import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nebunny } from './nebunny';

describe('Nebunny', () => {
  let fixture: ComponentFixture<Nebunny>;
  const originalUrl = location.href;
  const originalTitle = document.title;
  const originalLang = document.documentElement.lang;
  const originalMeta = new Map(
    ['robots', 'description'].map(name => [
      name, document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`)?.content,
    ]),
  );

  function render(path: string): HTMLElement {
    history.replaceState(null, '', path);
    fixture = TestBed.createComponent(Nebunny);
    fixture.detectChanges();
    return fixture.nativeElement;
  }

  afterEach(() => {
    history.replaceState(null, '', originalUrl);
    document.title = originalTitle;
    document.documentElement.lang = originalLang;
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
    expect(root.querySelector('a[href="/"]')).not.toBeNull();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow');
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

  it.each([
    ['privacy-policy', 'Privacy policy'],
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
});
