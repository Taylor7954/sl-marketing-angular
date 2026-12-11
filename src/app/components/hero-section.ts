import { Component } from '@angular/core';
import { BUSINESS } from '../site-content';

@Component({
  selector: 'app-hero-section',
  template: `
    <section class="hero" id="top">
      <div class="container hero__inner">
        <div class="hero__copy">
          <span class="hero__eyebrow">Birmingham, AL · Paid media for small businesses</span>
          <h1>More customers from every ad dollar.</h1>
          <p class="hero__lead">
            {{ business.name }} is a small, local agency helping small businesses grow with
            Facebook, Instagram, TikTok, Google, Bing and programmatic ads that bring in real
            leads and sales, not just clicks.
          </p>
          <div class="hero__actions">
            <a class="btn btn--primary" [href]="business.bookingUrl" target="_blank" rel="noopener">Book a free 30-min consultation</a>
            <a class="btn btn--ghost" href="#services">See our services</a>
          </div>
          <ul class="hero__checks">
            <li>Accounts set up in your name</li>
            <li>Conversion tracking included</li>
            <li>Clear, jargon-free reports</li>
          </ul>
        </div>

        <!-- Decorative mock of an ad results card. -->
        <div class="hero__visual" aria-hidden="true">
          <div class="mock">
            <div class="mock__row">
              <span class="mock__pill mock__pill--g">Search</span>
              <span class="mock__pill mock__pill--f">Social</span>
            </div>
            <div class="mock__label">Leads this month</div>
            <div class="mock__bars">
              @for (h of bars; track $index) {
                <span [style.height.%]="h"></span>
              }
            </div>
            <div class="mock__row mock__foot">
              <span>Cost per lead ↓</span>
              <span>Conversions ↑</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .hero {
      color: var(--hero-ink); padding: 3rem 0 4rem;
      background: var(--hero-bg);
    }
    .hero__inner { display: grid; gap: 3rem; }
    .hero__eyebrow { display: inline-block; font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--hero-eyebrow); margin-bottom: 1rem; }
    .hero__lead { font-size: 1.15rem; color: var(--hero-muted); max-width: 560px; }
    .hero__actions { display: flex; flex-direction: column; gap: 0.75rem; margin: 1.75rem 0; }
    .hero__checks { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.5rem; color: var(--hero-muted); font-size: 0.95rem; }
    .hero__checks li::before { content: '✓'; color: var(--hero-eyebrow); font-weight: 800; margin-right: 0.6rem; }

    .mock { background: #fff; color: var(--ink); border-radius: calc(var(--radius) + 4px); padding: 1.25rem; box-shadow: 0 30px 60px rgba(0, 0, 0, 0.25); border: 1px solid var(--line); max-width: 420px; margin: 0 auto; }
    .mock__row { display: flex; justify-content: space-between; gap: 0.5rem; }
    .mock__pill { font-size: 0.75rem; font-weight: 700; padding: 0.3rem 0.7rem; border-radius: 999px; }
    .mock__pill--g { background: var(--primary-soft); color: var(--primary-strong); }
    .mock__pill--f { background: color-mix(in srgb, var(--accent) 22%, white); color: color-mix(in srgb, var(--accent) 45%, black); }
    .mock__label { margin: 1.25rem 0 0.75rem; font-size: 0.85rem; font-weight: 600; color: var(--muted); }
    .mock__bars { display: flex; align-items: flex-end; gap: 0.5rem; height: 140px; }
    .mock__bars span { flex: 1; border-radius: 6px 6px 0 0; background: linear-gradient(var(--primary), color-mix(in srgb, var(--primary) 55%, white)); }
    .mock__bars span:last-child { background: linear-gradient(var(--accent), color-mix(in srgb, var(--accent) 55%, white)); }
    .mock__foot { margin-top: 1rem; font-size: 0.8rem; font-weight: 700; color: #15803d; }

    @media (min-width: 640px) {
      .hero__actions { flex-direction: row; }
    }
    @media (min-width: 960px) {
      .hero { padding: 6rem 0; }
      .hero__inner { grid-template-columns: 1.2fr 1fr; align-items: center; }
    }
  `,
})
export class HeroSection {
  protected readonly business = BUSINESS;
  protected readonly bars = [28, 40, 35, 55, 62, 74, 90];
}
