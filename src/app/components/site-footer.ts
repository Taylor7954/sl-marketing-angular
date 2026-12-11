import { Component } from '@angular/core';
import { BUSINESS } from '../site-content';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <div>
          <strong>{{ business.name }}</strong>
          <p>{{ business.tagline }}</p>
        </div>
        <p class="footer__legal">
          © {{ year }} {{ business.name }}. Google Ads is a trademark of Google LLC. Facebook and
          Instagram are trademarks of Meta Platforms, Inc.
        </p>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--footer-bg); color: var(--on-dark-muted); padding: 2.5rem 0; font-size: 0.9rem; }
    .footer strong { color: var(--on-dark); }
    .footer p { margin: 0.25rem 0 0; }
    .footer__inner { display: grid; gap: 1.25rem; }
    .footer__legal { font-size: 0.8rem; opacity: 0.7; }
    @media (min-width: 960px) {
      .footer__inner { grid-template-columns: 1fr 1fr; align-items: end; }
      .footer__legal { text-align: right; }
    }
  `,
})
export class SiteFooter {
  protected readonly business = BUSINESS;
  protected readonly year = new Date().getFullYear();
}
