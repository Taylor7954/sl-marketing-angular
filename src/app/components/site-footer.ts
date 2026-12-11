import { Component } from '@angular/core';
import { BUSINESS, SOCIAL_LINKS } from '../site-content';
import { SocialIcon } from './social-icon';

@Component({
  selector: 'app-site-footer',
  imports: [SocialIcon],
  template: `
    <footer class="footer">
      <div class="container footer__inner">
        <div>
          <strong>{{ business.name }}</strong>
          <p>{{ business.tagline }}</p>
          <p>
            {{ business.location }} ·
            <a [href]="'mailto:' + business.email">{{ business.email }}</a>
          </p>
          <div class="footer__social">
            @for (link of socialLinks; track link.url) {
              <a [href]="link.url" target="_blank" rel="noopener" [attr.aria-label]="link.label">
                <app-social-icon [name]="link.icon" />
              </a>
            }
          </div>
        </div>
        <p class="footer__legal">
          © {{ year }} {{ business.name }}. Facebook, Instagram, TikTok, Google Ads and Bing are
          trademarks of their respective owners.
        </p>
      </div>
    </footer>
  `,
  styles: `
    .footer { background: var(--footer-bg); color: var(--on-dark-muted); padding: 2.5rem 0; font-size: 0.9rem; }
    .footer strong { color: var(--on-dark); }
    .footer p { margin: 0.25rem 0 0; }
    .footer a { color: var(--on-dark); }
    .footer__social { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
    .footer__social a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; }
    .footer__social a:hover { background: color-mix(in srgb, var(--on-dark) 12%, transparent); }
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
  protected readonly socialLinks = SOCIAL_LINKS;
  protected readonly year = new Date().getFullYear();
}
