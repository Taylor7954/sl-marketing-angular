import { Component } from '@angular/core';
import { FAQS } from '../site-content';

@Component({
  selector: 'app-faq-section',
  template: `
    <section class="section section--soft" id="faq">
      <div class="container faq">
        <div class="section__head">
          <span class="eyebrow">FAQ</span>
          <h2>Questions we hear a lot.</h2>
        </div>

        <div class="faq__list">
          @for (faq of faqs; track faq.question) {
            <details class="faq__item">
              <summary>{{ faq.question }}</summary>
              <p>{{ faq.answer }}</p>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .faq { max-width: 800px; }
    .faq__list { display: grid; gap: 0.75rem; }
    .faq__item { background: #fff; border: 1px solid var(--line); border-radius: var(--radius); }
    .faq__item summary {
      display: flex; justify-content: space-between; align-items: center; gap: 1rem;
      min-height: 56px; padding: 1rem 1.25rem; font-weight: 700; cursor: pointer; list-style: none;
    }
    .faq__item summary::-webkit-details-marker { display: none; }
    .faq__item summary::after { content: '+'; flex-shrink: 0; font-size: 1.5rem; line-height: 1; color: var(--primary); transition: transform 0.2s ease; }
    .faq__item[open] summary::after { transform: rotate(45deg); }
    .faq__item p { padding: 0 1.25rem 1.25rem; margin: 0; color: var(--muted); }
  `,
})
export class FaqSection {
  protected readonly faqs = FAQS;
}
