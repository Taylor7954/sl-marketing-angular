/**
 * All of the site's wording and contact details live here, so you can update
 * the copy without touching any layout code.
 *
 * Anything marked TODO is a placeholder: replace it with your real details.
 */

export const BUSINESS = {
  name: 'Smith Lippincott Advertising',
  shortName: 'Smith Lippincott',
  tagline: 'Google & Facebook ads, set up right.',
  // TODO: replace with the inbox that should receive enquiries.
  email: 'hello@smith-lippincott-advertising.com',
  // TODO: add a phone number to show a "Call us" button, e.g. '(555) 123-4567'.
  phone: '',
  // TODO: add the area you serve, e.g. 'Serving businesses across Ohio'.
  serviceArea: '',
};

export interface Service {
  icon: string;
  title: string;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    icon: 'search',
    title: 'Google Ads setup',
    summary:
      'Show up at the exact moment people search for what you sell, with campaigns built around your budget and goals.',
    points: [
      'Account and billing setup',
      'Keyword research and match types',
      'Search, Performance Max and local campaigns',
      'Ad copy, extensions and negative keywords',
    ],
  },
  {
    icon: 'social',
    title: 'Facebook & Instagram ads',
    summary:
      'Reach the right people as they scroll, with audiences and creative designed to turn attention into customers.',
    points: [
      'Business Manager and ad account setup',
      'Audience targeting and lookalikes',
      'Campaign structure and placements',
      'Ad creative guidance and copywriting',
    ],
  },
  {
    icon: 'chart',
    title: 'Tracking & reporting',
    summary:
      'Know which ads bring in leads and sales, so every dollar is spent on what actually works.',
    points: [
      'Conversion tracking and the Meta Pixel',
      'Google Analytics 4 setup',
      'Call and form tracking',
      'Plain-English performance reports',
    ],
  },
];

export interface Step {
  title: string;
  text: string;
}

export const PROCESS: Step[] = [
  {
    title: 'Free consultation',
    text: 'We learn about your business, your customers and what a win looks like for you.',
  },
  {
    title: 'Strategy & setup',
    text: 'We build your accounts, tracking and first campaigns, and walk you through everything before launch.',
  },
  {
    title: 'Launch & optimize',
    text: 'Your ads go live, and we fine-tune targeting, bids and creative based on real results.',
  },
  {
    title: 'Report & grow',
    text: 'You get clear reports on leads and costs, and a plan for scaling what works.',
  },
];

export interface Reason {
  title: string;
  text: string;
}

export const REASONS: Reason[] = [
  {
    title: 'You own everything',
    text: 'Your ad accounts, data and pixels are set up in your name. Nothing is held hostage.',
  },
  {
    title: 'No jargon',
    text: 'We explain what we are doing and why, in plain language you can act on.',
  },
  {
    title: 'Built to measure',
    text: 'Tracking comes first, so you can see exactly what your ad spend is returning.',
  },
  {
    title: 'Right-sized for you',
    text: 'Campaigns that fit small and growing businesses, not just big-budget brands.',
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Should I advertise on Google or Facebook?',
    answer:
      'It depends on your customers. Google is great when people already search for what you offer; Facebook and Instagram are great for building demand and reaching people by interest and location. We will recommend the right mix in your free consultation.',
  },
  {
    question: 'How much should I spend on ads?',
    answer:
      'There is no one-size-fits-all number. We look at your goals, your market and what a customer is worth to you, and recommend a starting budget you are comfortable with. Your ad spend is paid directly to Google or Meta.',
  },
  {
    question: 'How quickly will I see results?',
    answer:
      'Ads can start bringing in traffic within days of launch. Most campaigns improve over the first few weeks as we gather data and optimize.',
  },
  {
    question: 'I already have ad accounts. Can you help?',
    answer:
      'Yes. We can audit what you have, fix tracking and structure problems, and take it from there.',
  },
];
