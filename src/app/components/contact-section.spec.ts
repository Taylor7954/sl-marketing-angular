import { TestBed } from '@angular/core/testing';
import { ContactSection } from './contact-section';

describe('ContactSection', () => {
  afterEach(() => vi.unstubAllGlobals());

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

  it('sends the message to FormSubmit and shows a thank-you', async () => {
    const { el, fetchMock } = await submit(() =>
      Promise.resolve(new Response(JSON.stringify({ success: 'true' }), { status: 200 })),
    );
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://formsubmit.co/ajax/lsmith@smith-lippincott-advertising.com');
    expect(JSON.parse(init.body)).toMatchObject({ name: 'Jane', email: 'jane@example.com' });
    expect(el.querySelector('.form__done')).not.toBeNull();
  });

  it('shows an error with the email address when sending fails', async () => {
    const { el } = await submit(() => Promise.reject(new Error('offline')));
    expect(el.querySelector('.form__note--error')?.textContent).toContain(
      'lsmith@smith-lippincott-advertising.com',
    );
  });
});
