import { Component } from '@angular/core';
import { PROCESS, REASONS } from '../site-content';

@Component({
  selector: 'app-process-section',
  template: `
    <section class="section section--soft" id="process">
      <div class="container">
        <div class="section__head">
          <span class="eyebrow">How it works</span>
          <h2>From first call to first leads.</h2>
          <p class="lead">A simple, transparent process, and you are in the loop at every step.</p>
        </div>

        <ol class="steps grid grid--2 grid--4">
          @for (step of steps; track step.title; let i = $index) {
            <li class="step">
              <span class="step__num" aria-hidden="true">{{ i + 1 }}</span>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>

    <section class="section" id="why-us">
      <div class="container">
        <div class="section__head">
          <span class="eyebrow">Why work with us</span>
          <h2>A partner who treats your budget like their own.</h2>
        </div>

        <div class="grid grid--2">
          @for (reason of reasons; track reason.title) {
            <div class="reason">
              <h3>{{ reason.title }}</h3>
              <p>{{ reason.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .steps { list-style: none; padding: 0; margin: 0; }
    .step { position: relative; padding: 1.5rem; background: #fff; border-radius: var(--radius); border: 1px solid var(--line); }
    .step p, .reason p { color: var(--muted); margin: 0; }
    .step__num { display: grid; place-items: center; width: 40px; height: 40px; margin-bottom: 1rem; border-radius: 50%; background: var(--dark); color: var(--dark-accent); font-weight: 800; font-family: var(--font-heading); }
    .reason { padding-left: 1.1rem; border-left: 4px solid var(--accent); }
  `,
})
export class ProcessSection {
  protected readonly steps = PROCESS;
  protected readonly reasons = REASONS;
}
