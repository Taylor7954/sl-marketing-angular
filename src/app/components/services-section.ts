import { Component } from '@angular/core';
import { SERVICES } from '../site-content';

@Component({
  selector: 'app-services-section',
  template: `
    <section class="section" id="services">
      <div class="container">
        <div class="section__head">
          <span class="eyebrow">Paid media services</span>
          <h2>Paid ads, set up and managed to work from day one.</h2>
          <p class="lead">
            Paid media is all we do. Most ad accounts waste money because of rushed setup, so we
            build yours properly, with the right structure, targeting and conversion tracking, and
            keep optimizing it so your budget goes further.
          </p>
        </div>

        <div class="grid grid--3">
          @for (service of services; track service.title) {
            <article class="card service">
              <div class="service__icon" aria-hidden="true">
                @switch (service.icon) {
                  @case ('search') {
                    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                  }
                  @case ('social') {
                    <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.8 3 2.6 3.5 5.2" /></svg>
                  }
                  @case ('display') {
                    <svg viewBox="0 0 24 24"><rect x="2.5" y="4" width="19" height="13" rx="2" /><path d="M8 21h8M12 17v4M10 8.5v5l4-2.5z" /></svg>
                  }
                  @default {
                    <svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
                  }
                }
              </div>
              <h3>{{ service.title }}</h3>
              <p class="service__summary">{{ service.summary }}</p>
              <ul class="service__points">
                @for (point of service.points; track point) {
                  <li>{{ point }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .service__icon { display: grid; place-items: center; width: 52px; height: 52px; margin-bottom: 1.1rem; border-radius: var(--radius); background: var(--primary-soft); }
    .service__icon svg { width: 26px; height: 26px; fill: none; stroke: var(--primary-strong); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .service__summary { color: var(--muted); }
    .service__points { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.45rem; font-size: 0.95rem; }
    .service__points li { display: flex; gap: 0.6rem; }
    .service__points li::before { content: '✓'; color: var(--primary); font-weight: 800; }
  `,
})
export class ServicesSection {
  protected readonly services = SERVICES;
}
