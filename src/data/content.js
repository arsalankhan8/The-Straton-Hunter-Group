/* ==========================================================================
   All homepage copy, links and images. Sections only render this data.
   ========================================================================== */

const images = import.meta.glob('../assets/**/*.{png,jpg,webp,svg,avif}', { eager: true, import: 'default' });
/** img('clients/subway') → resolved asset URL */
const img = (name) => {
  const key = Object.keys(images).find((k) => k.replace(/\.\w+$/, '').endsWith(`/assets/${name}`));
  if (!key) throw new Error(`Missing image: ${name}`);
  return images[key];
};

const SITE = 'https://stratonhunter.com';

export const links = {
  contact: '/contact',
  /** The one "Book a Discovery Call" destination, used everywhere on the site. */
  booking: 'https://bookings.cloud.microsoft/bookwithme/user/f0f7a81dbef54212b5d2ea93183a2fb7%40stratonhunter.com?anonymous&ismsaljsauthenabled',
  insights: '/insights',
  team: '/backed-by-experience',
  franchise: '/franchise-growth',
  manufacturing: '/manufacturing',
  ma: '/ma-activity',
  privacy: `${SITE}/privacy-policy/`,
  home: `${SITE}/`,
  linkedin: 'https://www.linkedin.com/company/the-stratonhunter-group/home/',
};

export const brand = {
  name: 'The StratonHunter Group',
  location: 'Toronto, Ontario, Canada',
  logoLight: img('brand/logo-light'),
  logoDark: img('brand/logo-dark'),
};

/* ---------- Navigation ---------- */
export const nav = {
  utility: [
    { label: 'Insights', href: links.insights },
    { label: 'Send an Inquiry', href: links.contact },
  ],
  primary: [
    {
      label: 'Franchise Growth',
      href: links.franchise,
    },
    { label: 'Manufacturing', href: links.manufacturing },
    { label: 'M&A Activity', href: links.ma },
    { label: 'Backed by Experience', href: links.team },
    { label: 'Insights', href: links.insights },
    { label: 'Contact', href: links.contact },
  ],
  cta: { label: 'Book a Discovery Call', href: links.booking },
};

/* ---------- Hero ---------- */
export const hero = {
  eyebrowPrefix: 'The StratonHunter Group',
  eyebrow: 'Listen. Learn. Act.',
  title: 'Where Others Advise.',
  titleAccent: 'We Transform.',
  image: img('hero'),
};

/* ---------- Divisions (Expertise) ---------- */
export const divisions = [
  {
    key: 'franchise',
    num: '01',
    title: 'Franchise Growth',
    summary: 'Scale your franchise with clarity, structure, and sustainable performance.',
    lead: 'Led by Rob Carmichael, Managing Partner',
    body: 'Our Franchise Growth division works with consumer-facing franchisor brands across every vertical — restaurant, retail, fitness, and beyond. Powered by PerformANT AI, the System Readiness Score diagnoses Head Office functionality, system operations, and scalability for franchisors ready to grow, optimize, or transact.',
    tags: [
      'Unit Economics & Franchisee Profitability',
      'Operational Consistency',
      'AI & Technology Readiness',
      'Expansion Readiness',
      'Valuation & Transaction Readiness',
    ],
    cta: { label: 'Explore Franchise Growth', href: links.franchise },
    image: img('divisions/franchise'),
    alt: 'A busy, warmly lit restaurant dining room',
  },
  {
    key: 'manufacturing',
    num: '02',
    title: 'Food & Beverage Manufacturing',
    summary: 'Strengthen operations, improve margins, and drive long-term growth.',
    lead: 'Led by Kim Cunningham, former COO of Mother Parkers Tea & Coffee',
    body: 'Our Manufacturing division offers direct executive oversight to mid-tier food & beverage manufacturers. Powered by PerformANT AI, our Growth Diagnostic identifies where margin, channel, and commercial opportunity are being missed — then builds a clear roadmap for profitable growth.',
    tags: ['Customer & SKU Profitability', 'Pricing & Gross Margin', 'Trade Spend ROI', 'Channel Effectiveness', 'Growth Performance Dashboard'],
    cta: { label: 'Explore Manufacturing Growth', href: links.manufacturing },
    image: img('divisions/manufacturing'),
    alt: 'Bottled beverages moving along a production line',
  },
  {
    key: 'ma',
    num: '03',
    title: 'M&A & Transaction Advisory',
    summary: 'Navigate transactions with confidence and maximize value.',
    lead: 'Led by Lubo Zizakovic — 30+ deals, nearly $1B transacted',
    body: "We know what drives high-performing businesses — it's the foundation of everything we do. So when you're ready to sell, raise capital, or transact, you're working with a team that already knows where your value lives, and how to maximize it further.",
    tags: ['Independent Valuation', 'Transaction Positioning', 'Buyer Identification', 'Negotiation & Due Diligence', 'Closing Management'],
    cta: { label: 'Talk to Our M&A Team', href: links.ma },
    image: img('divisions/ma'),
    alt: 'Two executives shaking hands across a boardroom table',
  },
];

/* ---------- Clients ---------- */
export const clients = [
  { name: 'Chick-fil-A', image: img('clients/chick-fil-a'), square: true },
  { name: 'Subway', image: img('clients/subway') },
  { name: 'HelloFresh', image: img('clients/hellofresh'), square: true },
  { name: 'St. Louis Bar & Grill', image: img('clients/st-louis'), square: true },
  { name: 'Sunset Grill', image: img('clients/sunset-grill'), square: true },
  { name: 'Good Earth Coffeehouse', image: img('clients/good-earth') },
  { name: 'Kettlemans Bagel', image: img('clients/kettlemans') },
  { name: 'Chefs Plate', image: img('clients/chefs-plate'), square: true },
  { name: 'Redberry Restaurants', image: img('clients/redberry') },
  { name: 'Quesada Burritos & Tacos', image: img('clients/quesada') },
  { name: 'Basil Box', image: img('clients/basil-box') },
  { name: 'Demetres', image: img('clients/demetres'), square: true },
  { name: 'Boardwalk Fries Burgers Shakes', image: img('clients/boardwalk'), square: true },
  { name: "Tahini's Mediterranean Cuisine", image: img('clients/tahinis') },
  { name: 'Grill Hut Mediterranean Cuisine', image: img('clients/grill-hut') },
  { name: 'Egg Club', image: img('clients/egg-club') },
  { name: 'Red Swan Pizza', image: img('clients/red-swan') },
  { name: 'Pizzaiolo', image: img('clients/pizzaiolo'), square: true },
  { name: 'Dspot Dessert Cafe', image: img('clients/dspot') },
  { name: "Heather's Kitchen", image: img('clients/heathers-kitchen') },
  { name: 'TOBEN', image: img('clients/toben'), square: true },
  { name: 'Loyalty Markets', image: img('clients/loyalty-markets') },
  { name: "Grinner's Food Systems", image: img('clients/grinners'), square: true },
];

export const affiliations = [
  { name: 'Canadian Franchise Association member', image: img('affiliations/cfa') },
  { name: 'Restaurants Canada', image: img('affiliations/restaurants-canada') },
  { name: 'Canadian Food Innovation Network', image: img('affiliations/cfin') },
  { name: 'Ontario Hostelry Institute Hall of Fame', image: img('affiliations/ohi') },
];

/* ---------- Diagnostics ---------- */
export const pillars = ['Operating Performance', 'Brand & Demand Strength', 'Expansion Capability', 'Enterprise & Financial Readiness'];

export const diagnosticSteps = [
  {
    title: 'Evaluate the whole system',
    body: 'PerformANT AI performs a complete X-ray — from Head Office functionality to system operations and performance — capturing the signals, patterns, and gaps shaping your organization from within.',
  },
  {
    title: 'Benchmark against industry leaders',
    body: "Your score shows how you compare with the best-run consumer businesses: where you're strong, where you're vulnerable, and where growth and valuation are being left on the table.",
  },
  {
    title: 'Prioritize what matters most',
    body: 'Clear direction on where to focus and how to improve for maximum impact — a roadmap to strengthen your systems, unlock opportunity, and move forward with confidence.',
  },
  {
    title: 'Implement the transformation',
    body: "Your dedicated SHG team turns the score into a Communication Playbook, builds what's missing, and works alongside your leadership to drive the next stage of growth and enterprise value.",
  },
];

/* ---------- Approach ---------- */
export const processSteps = [
  {
    title: 'Listen',
    summary: 'A complete X-ray of your business, in four to six weeks.',
    body: 'Before anything else, we listen. PerformANT AI captures what your system is telling you — whether you can hear it or not — uncovering the signals, patterns, gaps, and opportunities shaping your organization from within.',
  },
  {
    title: 'Learn',
    summary: 'Your business, seen clearly — for the first time.',
    body: "We walk your leadership team through your System Readiness Score: where you're strong, where you're vulnerable, and where value is being missed. Then we build the roadmap to strengthen your systems and move forward with purpose.",
  },
  {
    title: 'Act',
    summary: 'A clear plan, and the discipline to deliver it.',
    body: "Your SHG team turns the score into a Communication Playbook — aligning leadership, clarifying priorities, and strengthening what works. We build what's missing and drive your next stage of growth and enterprise valuation.",
  },
];

/* ---------- Experience ---------- */
export const experience = {
  image: img('experience'),
  quote:
    '“The companies that lead the next decade will not simply grow faster. They will think smarter, adapt earlier, and build systems designed for continuous evolution.”',
  quoteAuthor: { name: 'Robert Carter', role: 'CEO, The StratonHunter Group', image: img('people/robert-carter') },
};

export const leaders = [
  {
    name: 'Robert Carter',
    role: 'CEO',
    note: "Two decades alongside McDonald's, Tim Hortons, A&W and Starbucks. Ontario Hostelry Institute Hall of Fame.",
    image: img('people/robert-carter'),
  },
  {
    name: 'Rob Carmichael',
    role: 'Managing Partner',
    note: '30+ years scaling multi-unit restaurant and retail brands across Canada.',
    image: img('people/rob-carmichael'),
  },
  {
    name: 'Lubo Zizakovic',
    role: 'Managing Partner, M&A',
    note: 'Three decades across investment banking, private equity and M&A — nearly $1B transacted.',
    image: img('people/lubo-zizakovic'),
  },
];

/* ---------- Experts ---------- */
export const experts = [
  {
    id: 'robert-carter',
    name: 'Robert Carter',
    role: 'CEO',
    bio: 'Robert Carter has spent two decades at the intersection of growth strategy, consumer intelligence, and enterprise value creation — working alongside North America’s leading restaurant, retail, franchise, FoodTech, and consumer brands.',
    image: img('people/robert-carter'),
    alt: 'Portrait of Robert Carter',
  },
  {
    id: 'rob-carmichael',
    name: 'Rob Carmichael',
    role: 'Managing Partner',
    bio: 'Rob Carmichael is an operator first. With 30+ years scaling multi-unit restaurant and retail brands across Canada, he has sat in the seat you’re in — managing P&L, driving unit-level performance, and building scalable systems.',
    image: img('people/rob-carmichael'),
    alt: 'Portrait of Rob Carmichael',
  },
  {
    id: 'jennifer-hennings',
    name: 'Jennifer Hennings',
    role: 'Managing Partner',
    bio: 'Jennifer Hennings brings a rare combination of frontline mastery and enterprise-level operational leadership. With nearly 20 years inside Canada’s most recognized hospitality and franchise brands — including Recipe Unlimited, Cara Operations, and Sir Corp — she has led from the kitchen to the boardroom.',
    image: img('people/jennifer-hennings'),
    alt: 'Portrait of Jennifer Hennings',
  },
];

export const team = {
  faces: [
    { name: 'Tim Crowe, Director Client Success', image: img('people/tim-crowe') },
    { name: 'Jen Lacey, Director Franchising and Development', image: img('people/jen-lacey') },
    { name: 'Stephanie Roche, Director Learning and Development', image: img('people/stephanie-roche') },
    { name: 'Nichole Pinnegar, Chief of Staff', image: img('people/nichole-pinnegar') },
    { name: 'Scott Ackerl, Director Data Analytics & AI', image: img('people/scott-ackerl') },
  ],
  text: "Tim Crowe, Jen Lacey, Stephanie Roche, Nichole Pinnegar, Scott Ackerl and more — operators from Recipe Unlimited, The Keg, St. Louis Bar & Grill and Topper's Pizza.",
};

/* ---------- Insights ---------- */
export const featuredInsights = [
  {
    category: 'Franchising',
    date: '2026-11-04',
    title: "Five Franchise Concepts We're Watching",
    excerpt: 'Every month, we highlight emerging concepts and business models offering interesting lessons for franchise growth.',
    href: '/insights/five-franchise-concepts-were-watching',
    image: img('insights/franchise-concepts'),
  },
  {
    category: 'AI & Performance',
    date: '2026-11-04',
    title: "The AI Profitability Gap: Why Companies Investing in AI Aren't Necessarily Making More Money",
    excerpt: 'Businesses are investing in artificial intelligence at an accelerating pace. But is that investment actually improving profitability?',
    href: '/insights/the-ai-profitability-gap-why-companies-investing-in-ai-arent-necessarily-making-more-money',
    image: img('insights/ai-profitability'),
  },
  {
    category: 'Franchise Development',
    date: '2026-11-04',
    title: 'Franchise Interest Is Picking Up. But Franchisees Are Asking Better Questions.',
    excerpt: "We're seeing encouraging signs in franchise development — and an uptick in interest across our own franchise sales team.",
    href: '/insights/franchise-interest-is-picking-up-but-franchisees-are-asking-better-questions',
    image: img('insights/franchise-interest'),
  },
];

export const moreInsights = [
  { date: '2026-10-28', title: 'What Private Equity Is Looking for in Franchise Businesses.', href: '/insights/what-private-equity-is-looking-for-in-franchise-businesses' },
  { date: '2026-10-28', title: 'AI Is Moving From Experimentation to Execution.', href: '/insights/ai-is-moving-from-experimentation-to-execution' },
  { date: '2026-10-07', title: 'If You Were Buying Your Own Company Today, What Would You Change First?', href: '/insights/if-you-were-buying-your-own-company-today-what-would-you-change-first' },
];

/* ---------- CTA ---------- */
export const ctaBenefits = [
  { strong: 'A complete X-ray', rest: ' of your business with PerformANT AI' },
  { strong: 'Your System Readiness Score™', rest: ' across four critical pillars' },
  { strong: 'A clear roadmap', rest: ' and the executive team to deliver it' },
  { strong: 'Delivered in four to six weeks', rest: ' — clarity without the wait' },
];

/* ---------- Footer ---------- */
export const footerColumns = [
  {
    title: 'Expertise',
    links: [
      { label: 'Franchise Growth', href: links.franchise },
      { label: 'Food & Beverage Manufacturing', href: links.manufacturing },
      { label: 'M&A & Transaction Advisory', href: links.ma },
      { label: 'System Readiness Score™', href: '/#diagnostics' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', href: links.home },
      { label: 'Backed by Experience', href: links.team },
      { label: 'Insights', href: links.insights },
      { label: 'Contact', href: links.contact },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Book a Discovery Call', href: links.booking },
      { label: 'Contact the Team', href: links.contact },
      { label: 'LinkedIn', href: links.linkedin, newTab: true },
    ],
  },
];

/** "2026-11-04" → "November 4, 2026" (long) or "Nov 4, 2026" (short) */
export function formatDate(iso, month = 'long') {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month, day: 'numeric', year: 'numeric' });
}
