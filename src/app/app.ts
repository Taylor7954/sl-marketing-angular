import { Component } from '@angular/core';
import { ContactSection } from './components/contact-section';
import { FaqSection } from './components/faq-section';
import { HeroSection } from './components/hero-section';
import { ProcessSection } from './components/process-section';
import { ServicesSection } from './components/services-section';
import { SiteFooter } from './components/site-footer';
import { SiteHeader } from './components/site-header';

@Component({
  imports: [
    SiteHeader,
    HeroSection,
    ServicesSection,
    ProcessSection,
    FaqSection,
    ContactSection,
    SiteFooter,
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
