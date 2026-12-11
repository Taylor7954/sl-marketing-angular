import { Component, HostListener, signal } from '@angular/core';
import { BUSINESS } from '../site-content';

@Component({
  selector: 'app-site-header',
  template: `
    <header class="header" [class.header--open]="menuOpen()">
      <div class="container header__bar">
        <a class="brand" href="#top" (click)="close()">
          <span class="brand__mark" aria-hidden="true">SL</span>
          <span class="brand__name">{{ business.shortName }}</span>
        </a>

        <button
          type="button"
          class="menu-btn"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="site-nav"
          (click)="toggle()"
        >
          <span class="visually-hidden">{{ menuOpen() ? 'Close menu' : 'Open menu' }}</span>
          <span class="menu-btn__bars" aria-hidden="true"></span>
        </button>

        <nav id="site-nav" class="nav" aria-label="Main">
          @for (link of links; track link.href) {
            <a class="nav__link" [href]="link.href" (click)="close()">{{ link.label }}</a>
          }
          <a class="nav__link" href="#contact" (click)="close()">Contact</a>
          <a class="btn btn--primary nav__cta" [href]="business.bookingUrl" target="_blank" rel="noopener" (click)="close()">Book a call</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .header { position: sticky; top: 0; z-index: 50; background: var(--header-bg); color: var(--header-ink); }
    .header__bar { display: flex; align-items: center; justify-content: space-between; height: var(--header-h); }
    .brand { display: flex; align-items: center; gap: 0.6rem; color: var(--header-ink); text-decoration: none; font-weight: 800; }
    .brand__mark { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 10px; background: var(--accent); color: var(--on-accent); font-size: 0.9rem; font-family: var(--font-heading); }
    .brand__name { font-size: 1.05rem; letter-spacing: -0.01em; }

    .menu-btn { display: grid; place-items: center; width: 48px; height: 48px; margin-right: -0.5rem; background: none; border: 0; cursor: pointer; }
    .menu-btn__bars, .menu-btn__bars::before, .menu-btn__bars::after {
      display: block; width: 24px; height: 2px; background: var(--header-ink); border-radius: 2px; transition: transform 0.2s ease, background 0.2s ease;
    }
    .menu-btn__bars { position: relative; }
    .menu-btn__bars::before, .menu-btn__bars::after { content: ''; position: absolute; left: 0; }
    .menu-btn__bars::before { top: -7px; }
    .menu-btn__bars::after { top: 7px; }
    .header--open .menu-btn__bars { background: transparent; }
    .header--open .menu-btn__bars::before { transform: translateY(7px) rotate(45deg); }
    .header--open .menu-btn__bars::after { transform: translateY(-7px) rotate(-45deg); }

    /* Phone: nav is a drop-down panel under the bar. */
    .nav {
      position: absolute; top: var(--header-h); left: 0; right: 0;
      display: none; flex-direction: column; gap: 0.25rem;
      padding: 0.75rem 1.25rem 1.5rem; background: var(--header-bg);
      border-top: 1px solid var(--header-line); box-shadow: 0 20px 30px rgba(0, 0, 0, 0.25);
    }
    .header--open .nav { display: flex; }
    .nav__link { display: block; padding: 0.85rem 0; color: var(--header-ink); text-decoration: none; font-weight: 600; font-size: 1.1rem; border-bottom: 1px solid var(--header-line); }
    .nav__cta { margin-top: 1rem; }

    /* Desktop: nav sits inline in the bar. */
    @media (min-width: 900px) {
      .menu-btn { display: none; }
      .nav { position: static; display: flex; flex-direction: row; align-items: center; gap: 1.75rem; padding: 0; border: 0; box-shadow: none; background: none; }
      .nav__link { padding: 0; border: 0; font-size: 0.95rem; opacity: 0.85; }
      .nav__link:hover { opacity: 1; }
      .nav__cta { margin-top: 0; min-height: 44px; padding: 0.5rem 1.25rem; }
    }
  `,
})
export class SiteHeader {
  protected readonly business = BUSINESS;
  protected readonly menuOpen = signal(false);
  protected readonly links = [
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'How it works' },
    { href: '#why-us', label: 'Why us' },
    { href: '#faq', label: 'FAQ' },
  ];

  protected toggle(): void {
    this.menuOpen.update((open) => !open);
  }

  protected close(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.close();
  }
}
