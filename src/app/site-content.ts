/**
 * All of the site's wording and contact details live here, so you can update
 * the copy without touching any layout code.
 *
 * Anything marked TODO is a placeholder: replace it with your real details.
 */

export const BUSINESS = {
  name: 'Smith Lippincott Advertising',
  shortName: 'Smith Lippincott',
  tagline: 'Paid media for Birmingham small businesses.',
  email: 'lsmith@smith-lippincott-advertising.com',
  // Optional: add a phone number to show it in the contact section, e.g. '(205) 555-0123'.
  phone: '',
  location: 'Birmingham, Alabama',
  bookingUrl: 'https://calendly.com/lsmith-smith-lippincott-advertising/30min',
};

export const SOCIAL_LINKS = [
  { label: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/share/1DoHx464vi/' },
  {
    label: 'Instagram',
    icon: 'instagram',
    url: 'https://www.instagram.com/smithlippincottadvertising',
  },
];

export interface Service {
  icon: string;
  title: string;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  {
    icon: 'social',
    title: 'Social ads: Facebook, Instagram & TikTok',
    summary:
      'Reach local customers as they scroll, with audiences and creative designed to turn attention into calls, visits and sales.',
    points: [
      'Meta Business Manager and TikTok Ads setup',
      'Local, interest and lookalike audiences',
      'Campaign structure, placements and budgets',
      'Ad creative guidance and copywriting',
    ],
  },
  {
    icon: 'search',
    title: 'Search ads: Google & Bing',
    summary:
      'Show up at the exact moment people search for what you sell, on Google and on Microsoft Bing.',
    points: [
      'Google Ads and Microsoft Advertising setup',
      'Keyword research and negative keywords',
      'Search, Performance Max and local campaigns',
      'Ad copy, extensions and call ads',
    ],
  },
  {
    icon: 'display',
    title: 'Programmatic advertising',
    summary:
      'Put your brand in front of the right people across websites, apps, streaming TV and audio, targeted by location and audience.',
    points: [
      'Display, video and connected TV campaigns',
      'Geo-targeting around Birmingham and beyond',
      'Retargeting past website visitors',
      'Frequency and brand-safety controls',
    ],
  },
  {
    icon: 'chart',
    title: 'Tracking & reporting',
    summary:
      'Know which ads bring in leads and sales, so every dollar is spent on what actually works.',
    points: [
      'Conversion tracking and pixels on every platform',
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
    title: 'Free 30-minute call',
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
    title: 'Small, local and hands-on',
    text: 'We are a small Birmingham agency built for small businesses. You work directly with us, not a rotating account rep.',
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const FAQS: Faq[] = [
  {
    question: 'Which platform should I advertise on?',
    answer:
      'It depends on your customers. Google and Bing are great when people already search for what you offer. Facebook, Instagram and TikTok are great for building demand and reaching people by interest and location. Programmatic ads build awareness across websites, apps and streaming. We will recommend the right mix in your free consultation.',
  },
  {
    question: 'How much should I spend on ads?',
    answer:
      'There is no one-size-fits-all number. We look at your goals, your market and what a customer is worth to you, and recommend a starting budget you are comfortable with. Your ad spend is paid directly to the ad platforms.',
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
