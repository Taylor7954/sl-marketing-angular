import { TestBed } from '@angular/core/testing';
import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  let nativeSubmit: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    nativeSubmit = vi.spyOn(HTMLFormElement.prototype, 'submit').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  async function submit(respond: () => Promise<Response>) {
    const fetchMock = vi.fn().mockImplementation(respond);
    vi.stubGlobal('fetch', fetchMock);
    const fixture = TestBed.createComponent(ContactSection);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('#cf-name') as HTMLInputElement).value = 'Jane';
    (el.querySelector('#cf-email') as HTMLInputElement).value = 'jane@example.com';
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await new Promise((r) => setTimeout(r));
    await fixture.whenStable();
    return { el, fetchMock };
  }

  it('sends plain form data to FormSubmit and shows a thank-you', async () => {
    const { el, fetchMock } = await submit(() =>
      Promise.resolve(new Response(JSON.stringify({ success: 'true' }), { status: 200 })),
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://formsubmit.co/ajax/lsmith@smith-lippincott-advertising.com');
    const body = init.body as FormData;
    expect(body.get('name')).toBe('Jane');
    expect(body.get('_subject')).toBe('New website enquiry from Jane');
    expect(init.headers).not.toHaveProperty('Content-Type');
    expect(el.querySelector('.form__done')).not.toBeNull();
    expect(nativeSubmit).not.toHaveBeenCalled();
  });

  it('falls back to a normal form submission when the request fails', async () => {
    await submit(() => Promise.reject(new TypeError('Failed to fetch')));
    expect(nativeSubmit).toHaveBeenCalledOnce();
  });

  it('falls back to a normal form submission when FormSubmit declines', async () => {
    await submit(() =>
      Promise.resolve(new Response(JSON.stringify({ success: 'false' }), { status: 200 })),
    );
    expect(nativeSubmit).toHaveBeenCalledOnce();
  });

  it('posts to FormSubmit as a normal form', async () => {
    const { el } = await submit(() => new Promise<Response>(() => {}));
    const form = el.querySelector('form')!;
    expect(form.getAttribute('action')).toBe(
      'https://formsubmit.co/lsmith@smith-lippincott-advertising.com',
    );
    expect(form.getAttribute('method')).toBe('POST');
  });
});
