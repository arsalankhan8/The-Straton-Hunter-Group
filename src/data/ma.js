import meetingImage from '../assets/experience.webp';
import franchiseImage from '../assets/divisions/franchise.webp';
import manufacturingImage from '../assets/divisions/manufacturing.webp';
import boardroomImage from '../assets/hero.webp';
import luboPortrait from '../assets/people/lubo-zizakovic.png';
import { links } from './content';

/* ==========================================================================
   M&A & Transaction Advisory: all page copy. Sections only render this data.
   ========================================================================== */

export const ma = {
  /** Same Microsoft Bookings destination used by the Manufacturing page. */
  booking: links.booking,
  inquiry: links.contact,
};

export const maHero = {
  eyebrow: 'STRATONHUNTER · M&A & TRANSACTION ADVISORY',
  title: ['Your', 'Transaction.', 'Maximized.'],
  mantra: 'Listen. Learn. Communicate.',
  description:
    'Most M&A advisors enter the process when you’re ready to sell. StratonHunter gets involved earlier, helping you understand what your business is worth, what may be limiting that value, and what needs to happen before you go to market.',
  secondary:
    'Our transaction advisory team combines independent valuation, proprietary business diagnostics, and deep M&A experience to prepare, position, and guide your business from the first conversation through closing.',
  /* The `secondary` sentence, broken into the two marquee ribbons under the hero. */
  ribbons: {
    kicker: 'How we advise',
    primary: ['Independent Valuation', 'Proprietary Diagnostics', 'Deep M&A Experience'],
    secondary: [
      { label: 'Prepare', icon: 'seal' },
      { label: 'Position', icon: 'target' },
      { label: 'Guide', icon: 'compass' },
      { label: 'First Conversation', to: 'Closing', icon: 'sign' },
    ],
  },
  cta: 'Book a Confidential Conversation',
  image: meetingImage,
  imageAlt: 'An advisory team reviewing material together around a glass boardroom table',
};

export const maAdvantage = {
  title: 'The SHG Advantage.',
  intro: 'Most M&A firms begin learning about your business when the transaction starts. StratonHunter starts earlier.',
  body: 'Our proprietary PerformANT AI assessment process provides an independent, data-driven view of your operational, commercial, and financial readiness. It helps identify where enterprise value is strongest, where gaps may exist, and what could surface during due diligence.',
  closing:
    'By addressing those gaps before going to market, we help you enter the transaction process better prepared, better positioned, and with a clearer understanding of the value you’ve built.',
  /** How the conceptual model resolves. Labels only — no scores. */
  phases: [
    { title: 'Unstructured information', text: 'Business information arrives scattered across operations, customers, and finances.' },
    { title: 'Organized signals', text: 'Signals are grouped into the dimensions that matter to a transaction.' },
    { title: 'Connections and gaps', text: 'Relationships between dimensions appear, and potential readiness gaps become visible.' },
    { title: 'Transaction readiness', text: 'The picture resolves into a clear model of where enterprise value is supported.' },
  ],
  dimensions: ['Operational Readiness', 'Commercial Readiness', 'Financial Readiness', 'Due Diligence Preparedness'],
  core: 'Enterprise Value',
};

export const maProcess = {
  title: 'The Complete Transaction Process.',
  intro: 'From preparation through closing, StratonHunter manages the transaction process while you stay focused on running your business.',
  stages: [
    {
      key: 'prepare',
      name: 'Prepare',
      lead: 'Position your business for the market.',
      items: ['Information memorandum', 'Financial narrative', 'Transaction positioning', 'Deal preparation'],
      caption: 'Disconnected material becomes one structured narrative.',
    },
    {
      key: 'identify',
      name: 'Identify',
      lead: 'Find the buyers who see the strongest strategic value.',
      items: ['Strategic buyer outreach', 'Financial buyer identification', 'Industry relationships', 'Capital markets network'],
      caption: 'Pathways extend outward, then focus on the strongest fit.',
    },
    {
      key: 'negotiate',
      name: 'Negotiate',
      lead: 'Protect value throughout the deal process.',
      items: ['Offer evaluation', 'Deal structure', 'Negotiation support', 'Due diligence coordination'],
      caption: 'Competing terms move toward a structured agreement.',
    },
    {
      key: 'close',
      name: 'Close',
      lead: 'Move the transaction across the finish line.',
      items: ['Legal coordination', 'Financial workstreams', 'Commercial requirements', 'Closing management'],
      caption: 'Every workstream converges into one completed structure.',
    },
  ],
};

export const maAudiences = {
  title: 'Who We Serve.',
  intro:
    'We work with founders, CEOs, leadership teams, and investors preparing for transactions, capital events, or the next stage of enterprise growth.',
  items: [
    {
      title: 'Franchise Systems',
      body: 'Supporting multi-unit operators and franchise systems preparing for a sale, investment, or other strategic transaction.',
      image: franchiseImage,
      alt: 'A busy, warmly lit multi-unit restaurant dining room',
      tag: 'Multi-unit · Franchisor',
    },
    {
      title: 'Food & Beverage Manufacturers',
      body: 'Helping CPG, beverage, snack, bakery, and other manufacturers strengthen commercial performance and prepare for market.',
      image: manufacturingImage,
      alt: 'Bottled beverages moving along a production line',
      tag: 'CPG · Beverage · Bakery',
    },
    {
      title: 'Private Equity & Institutional Investors',
      body: 'Providing independent operational and commercial insight to support investment assessment and value creation planning.',
      image: boardroomImage,
      alt: 'Investors in silhouette around a boardroom table above a city skyline',
      tag: 'Investment assessment',
    },
    {
      title: 'Brands Seeking Investment or Capital',
      body: 'Structuring and managing growth capital, strategic investment, and partnership processes around the needs of the business.',
      image: null, // rendered as an abstract capital-structure graphic
      alt: '',
      tag: 'Growth capital · Partnership',
    },
  ],
};

export const maLeadership = {
  kicker: 'Transaction leadership',
  title: ['Leading Your', 'Transaction.'],
  intro:
    'StratonHunter combines industry knowledge with deep transaction experience across capital markets, private equity, franchise systems, and food & beverage businesses.',
  body: 'Our team has led companies, advised transactions, deployed capital, and sat on both sides of the deal table. That experience shapes how we prepare and guide every transaction.',
  leader: {
    name: 'Lubo Zizakovic',
    role: 'Principal, M&A & Transaction Advisory',
    portrait: luboPortrait,
    bio: [
      'Lubo Zizakovic brings extensive experience across capital markets, private equity, and M&A advisory, with more than 30 transactions and over $1 billion in deal activity throughout his career.',
      'Today, he leads StratonHunter’s M&A and Transaction Advisory practice, bringing his transaction experience and capital markets relationships directly to franchise systems and food & beverage businesses.',
    ],
    facts: [
      { value: '30+', label: 'Transactions' },
      { value: '$1B+', label: 'Deal activity' },
    ],
    attribution: 'Career experience of Lubo Zizakovic across capital markets, private equity, and M&A advisory roles.',
  },
};

export const maClosing = {
  title: ['Ready to Have a', 'Confidential', 'Conversation?'],
  body: [
    'Whether a transaction is approaching or still years away, preparing early gives you more options.',
    'StratonHunter helps you understand your business value, strengthen transaction readiness, and prepare for the right opportunity when the time comes.',
  ],
  cta: 'Book a Confidential Conversation',
};
