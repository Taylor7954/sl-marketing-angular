import { Component, signal } from '@angular/core';
import { BUSINESS, SOCIAL_LINKS } from '../site-content';
import { SocialIcon } from './social-icon';

type FormStatus = 'idle' | 'sending' | 'sent' | 'error';

/**
 * The site is hosted on GitHub Pages (no server), so the form posts to
 * FormSubmit, which emails each message to the business inbox.
 */
@Component({
  selector: 'app-contact-section',
  imports: [SocialIcon],
  template: `
    <section class="section contact" id="contact">
      <div class="container contact__inner">
        <div class="contact__intro">
          <span class="eyebrow eyebrow--light">Get started</span>
          <h2>Book your free 30-minute consultation.</h2>
          <p class="contact__lead">
            Pick a time that suits you and we will talk through your goals and the best places to
            advertise. No obligation. Prefer to write? Send us a message instead.
          </p>
          <a class="btn btn--primary" [href]="business.bookingUrl" target="_blank" rel="noopener"
            >Pick a time on Calendly</a
          >
          <ul class="contact__direct">
            <li>
              <a [href]="'mailto:' + business.email">{{ business.email }}</a>
            </li>
            @if (business.phone) {
              <li>
                <a [href]="'tel:' + business.phone">{{ business.phone }}</a>
              </li>
            }
            <li>{{ business.location }}</li>
          </ul>
          <div class="contact__social">
            @for (link of socialLinks; track link.url) {
              <a [href]="link.url" target="_blank" rel="noopener" [attr.aria-label]="link.label">
                <app-social-icon [name]="link.icon" />
              </a>
            }
          </div>
        </div>

        <form class="card form" (submit)="send($event)" aria-labelledby="cf-title">
          <h3 id="cf-title" class="form__title">Send us a message</h3>
          @if (status() === 'sent') {
            <div class="form__done" role="status">
              <p><strong>Thanks, your message is on its way.</strong></p>
              <p>
                We will get back to you soon. Want to talk sooner?
                <a [href]="business.bookingUrl" target="_blank" rel="noopener">Book a free call</a>.
              </p>
            </div>
          } @else {
            <!-- Hidden from people; bots that fill it in are ignored. -->
            <input
              class="form__trap"
              type="text"
              name="_honey"
              tabindex="-1"
              autocomplete="off"
              aria-hidden="true"
            />
            <div class="field">
              <label for="cf-name">Your name</label>
              <input id="cf-name" name="name" autocomplete="name" required />
            </div>
            <div class="field">
              <label for="cf-email">Email</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                autocomplete="email"
                inputmode="email"
                required
              />
            </div>
            <div class="field">
              <label for="cf-business">Business name</label>
              <input id="cf-business" name="business" autocomplete="organization" />
            </div>
            <div class="field">
              <label for="cf-interest">I'm interested in</label>
              <select id="cf-interest" name="interest">
                <option>Not sure yet</option>
                <option>Facebook & Instagram ads</option>
                <option>TikTok ads</option>
                <option>Google & Bing search ads</option>
                <option>Programmatic ads</option>
                <option>A mix of these</option>
              </select>
            </div>
            <div class="field">
              <label for="cf-message">Anything else we should know?</label>
              <textarea id="cf-message" name="message" rows="4"></textarea>
            </div>
            <button class="btn btn--blue" type="submit" [disabled]="status() === 'sending'">
              {{ status() === 'sending' ? 'Sending…' : 'Send my request' }}
            </button>
            @if (status() === 'error') {
              <p class="form__note form__note--error" role="alert">
                Sorry, your message didn't send. Please try again, or email us directly at
                <a [href]="'mailto:' + business.email">{{ business.email }}</a
                >.
              </p>
            }
          }
        </form>
      </div>
    </section>
  `,
  styles: `
    .contact {
      background: var(--dark);
      color: var(--on-dark);
    }
    .contact__inner {
      display: grid;
      gap: 2.5rem;
    }
    .eyebrow--light {
      color: var(--dark-accent);
    }
    .contact__lead {
      color: var(--on-dark-muted);
      font-size: 1.1rem;
    }
    .contact__direct {
      list-style: none;
      padding: 0;
      margin: 1.5rem 0 0;
      display: grid;
      gap: 0.5rem;
    }
    .contact__intro .btn {
      margin-top: 0.5rem;
    }
    .contact__social {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.25rem;
    }
    .contact__social a {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      color: var(--on-dark);
      border: 1px solid color-mix(in srgb, var(--on-dark) 30%, transparent);
    }
    .contact__social a:hover {
      background: color-mix(in srgb, var(--on-dark) 12%, transparent);
    }
    .form__title {
      margin: 0;
    }
    .contact__direct a {
      color: var(--on-dark);
      font-weight: 700;
      word-break: break-word;
    }

    .form {
      color: var(--ink);
      display: grid;
      gap: 1rem;
    }
    .field {
      display: grid;
      gap: 0.35rem;
    }
    .field label {
      font-weight: 600;
      font-size: 0.95rem;
    }
    /* 16px+ font stops iOS from zooming in on focus. */
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      min-height: 48px;
      padding: 0.7rem 0.9rem;
      font: inherit;
      font-size: 1rem;
      color: var(--ink);
      background: #fff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
    }
    .field textarea {
      resize: vertical;
    }
    .field input:focus,
    .field select:focus,
    .field textarea:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px var(--primary-soft);
    }
    .form__note {
      margin: 0;
      font-size: 0.9rem;
      color: var(--muted);
    }
    .form__note--error {
      color: #b91c1c;
    }
    .form__done p {
      margin: 0 0 0.5rem;
    }
    .form__trap {
      position: absolute;
      left: -9999px;
      width: 1px;
      height: 1px;
      opacity: 0;
    }
    .form button:disabled {
      opacity: 0.7;
      cursor: wait;
    }

    @media (min-width: 960px) {
      .contact__inner {
        grid-template-columns: 1fr 1fr;
        align-items: start;
      }
    }
  `,
})
export class ContactSection {
  protected readonly business = BUSINESS;
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly status = signal<FormStatus>('idle');

  protected async send(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (this.status() === 'sending') return;

    const data = new FormData(event.target as HTMLFormElement);
    const field = (key: string) => String(data.get(key) ?? '').trim();

    this.status.set('sending');
    try {
      const response = await fetch(this.business.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: field('name'),
          email: field('email'),
          business: field('business') || '-',
          interest: field('interest'),
          message: field('message') || '-',
          _subject: `New website enquiry from ${field('name')}`,
          _template: 'table',
          _honey: field('_honey'),
        }),
      });
      const result = await response.json().catch(() => ({}));
      const ok = response.ok && String(result.success) === 'true';
      this.status.set(ok ? 'sent' : 'error');
    } catch {
      this.status.set('error');
    }
  }
}
