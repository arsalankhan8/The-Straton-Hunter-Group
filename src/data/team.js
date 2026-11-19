import robertCarter from '../assets/people/robert-carter.png';
import robCarmichael from '../assets/people/rob-carmichael.png';
import luboZizakovic from '../assets/people/lubo-zizakovic.png';
import jenniferHennings from '../assets/people/jennifer-hennings.png';
import timCrowe from '../assets/people/tim-crowe.png';
import jenLacey from '../assets/people/jen-lacey.png';
import nicholePinnegar from '../assets/people/nichole-pinnegar.png';
import stephanieRoche from '../assets/people/stephanie-roche.png';
import scottAckerl from '../assets/people/scott-ackerl.png';
import ramaKrishna from '../assets/people/rama-krishna.jpg';
import robertMauro from '../assets/people/robert-mauro.jpg';
import { links } from './content';

/* ==========================================================================
   Backed By Experience — page copy and the structured team model.

   Biographies are reproduced from https://stratonhunter.com/backed-by-experience/
   (retrieved 2026-11-19). Excerpts are the supplied introductions.

   @typedef {Object} TeamMember
   @property {string} id
   @property {string} name
   @property {string} title
   @property {string} image        authentic portrait (most sources are ~118–162px circular crops)
   @property {string} imageAlt
   @property {{scale?: number, x?: string, y?: string}} [crop]  framing inside the circular mask
   @property {string} excerpt      short introduction shown in the directory
   @property {string[]} fullBio    biography paragraphs
   @property {string} [quote]      authentic quotation from the published biography
   @property {boolean} [featured]  CEO and Managing Partners receive the larger treatment
   ========================================================================== */

export const teamPage = {
  booking: links.booking,
  hero: {
    title: ['Backed By', 'Experience.'],
    description:
      'What sets The StratonHunter Group apart isn’t just what we know — it’s what we’ve done. Our team brings together over a century of combined experience across franchise operations, food & beverage manufacturing, brand development, capital markets, and enterprise value creation.',
    statement: 'We’ve built systems, led turnarounds, launched brands, closed deals, and sat in the seat you’re in.',
    mantra: 'We don’t just advise. We work alongside you.',
  },
  intro: {
    title: ['Executive Leadership.', 'Commercial Intelligence.', 'Real Results.'],
  },
  closing: {
    title: ['Experience That Moves', 'Business Forward.'],
    body: 'Work with leaders who understand the realities of building, operating, growing, and preparing businesses for their next stage.',
    cta: 'Book a Discovery Call',
  },
};

/** Ringed circular sources are scaled slightly so the baked-in border sits outside the mask. */
const RING = { scale: 1.08 };

/** @type {TeamMember[]} */
export const team = [
  {
    id: 'robert-carter',
    name: 'Robert Carter',
    title: 'CEO',
    image: robertCarter,
    imageAlt: 'Portrait of Robert Carter',
    crop: RING,
    featured: true,
    excerpt:
      'Robert Carter has spent two decades at the intersection of growth strategy, consumer intelligence, and enterprise value creation — working alongside North America’s leading restaurant, retail, franchise, FoodTech, and consumer brands.',
    fullBio: [
      'Robert Carter has spent two decades at the intersection of growth strategy, consumer intelligence, and enterprise value creation — working alongside North America’s leading restaurant, retail, franchise, FoodTech, and consumer brands through expansion, disruption, acquisition, and transformation. He has led strategic planning sessions for McDonald’s, Tim Hortons, A&W, Starbucks, and other global franchise leaders, and played an instrumental role in bringing Chick-fil-A to Canada.',
      'Today his focus is on what comes next.',
      'Robert believes AI will fundamentally reshape how companies operate, how consumers discover brands, how decisions get made, and how enterprise value is built. The next generation of market leaders won’t be defined by size alone — but by intelligence, adaptability, leadership alignment, and system discipline. It’s this conviction that sits at the heart of PerformANT AI and the System Readiness Score.',
      'As President of The StratonHunter Group, Robert helps franchisor CEOs rethink growth through the lens of AI, operational intelligence, scalability, and long-term strategic positioning. A Stanford Executive Program graduate in Strategy and Organization, and inductee of the Ontario Hostelry Institute Hall of Fame.',
    ],
    quote:
      'The companies that lead the next decade will not simply grow faster. They will think smarter, adapt earlier, and build systems designed for continuous evolution.',
  },
  {
    id: 'rob-carmichael',
    name: 'Rob Carmichael',
    title: 'Managing Partner',
    image: robCarmichael,
    imageAlt: 'Portrait of Rob Carmichael',
    crop: RING,
    featured: true,
    excerpt:
      'Rob Carmichael is an operator first. With 30+ years scaling multi-unit restaurant and retail brands across Canada, he has sat in the seat you’re in — managing P&L, driving unit-level performance, and building scalable systems.',
    fullBio: [
      'Rob Carmichael is an operator first. With 30+ years scaling multi-unit restaurant and retail brands across Canada, he has sat in the seat you’re in — managing P&L, driving unit-level performance, and building the systems that turn a good brand into a scalable one.',
      'As a fractional COO and strategic advisor, Rob works directly alongside CEOs and ownership groups to connect strategy to execution — ensuring what gets planned actually works at the store level. He has led operational turnarounds, built franchise systems from the ground up, and guided founder-led businesses through the critical transition to structured, scalable organizations.',
      'His focus is simple: grow in a disciplined, profitable, and scalable way.',
    ],
    quote: 'I’m not a career consultant. I’m an operator who understands what it takes to run the business day-to-day — and how to scale it.',
  },
  {
    id: 'lubo-zizakovic',
    name: 'Lubo Zizakovic',
    title: 'Managing Partner, M&A',
    image: luboZizakovic,
    imageAlt: 'Portrait of Lubo Zizakovic',
    crop: RING,
    featured: true,
    excerpt:
      'Lubo Zizakovic brings deep capital markets experience and a proven track record of executing transactions at scale, with extensive experience across investment banking, private equity, and M&A.',
    fullBio: [
      'Lubo Zizakovic brings something most franchise advisors simply don’t have — deep capital markets experience and a proven track record of doing deals at scale. With a career spanning investment banking, institutional securities, private equity, and M&A advisory, Lubo has spent three decades at the intersection of capital, strategy, and enterprise value creation.',
      'Beginning at Scotia Capital in corporate finance before rising to Vice President of Business Operations at HSBC Securities, Lubo later co-founded Barrier Ridge Capital — a self-sponsored private equity firm where he and his team bought and sold over 30 companies across more than 20 transactions, transacting nearly $1 billion during his tenure.',
      'For franchisor CEOs thinking about their next stage — whether attracting investment, preparing for acquisition, or building toward a liquidity event — Lubo is the person in the room who has done it before, at scale.',
    ],
  },
  {
    id: 'jennifer-hennings',
    name: 'Jennifer Hennings',
    title: 'Managing Partner',
    image: jenniferHennings,
    imageAlt: 'Portrait of Jennifer Hennings',
    crop: RING,
    featured: true,
    excerpt:
      'Jennifer Hennings brings nearly 20 years of frontline and enterprise-level operational leadership across some of Canada’s most recognized hospitality and franchise organizations.',
    fullBio: [
      'Jennifer Hennings brings a rare combination of frontline mastery and enterprise-level operational leadership that few advisors can match. With nearly 20 years inside some of Canada’s most recognized hospitality and franchise brands — including Recipe Unlimited, Cara Operations, and Sir Corp — she has led from every level of the organization, from the kitchen to the boardroom.',
      'As Director of Operations Excellence & Planning at Recipe Unlimited, Jennifer built and led the systems that drive consistent execution across one of Canada’s largest multi-unit franchise organizations. Her superpower is turning operational complexity into scalable simplicity — the kind of clarity that shows up in your P&L, your franchisee satisfaction, and your system’s readiness to grow.',
    ],
  },
  {
    id: 'tim-crowe',
    name: 'Tim Crowe',
    title: 'Director Client Success',
    image: timCrowe,
    imageAlt: 'Portrait of Tim Crowe',
    crop: RING,
    excerpt:
      'Tim Crowe brings deep experience in multi-unit restaurant operations, franchisee training, customer success, and the operational systems that enable sustainable growth.',
    fullBio: [
      'Tim Crowe began his career at The Keg Steakhouse + Bar, where he mastered the operational standards, training disciplines, and customer service culture that define one of North America’s most respected restaurant brands.',
      'He then spent a decade at St. Louis Bar & Grill leading operations across 75+ locations and $125M+ in annual revenue — driving a 95% customer satisfaction rating through a national quality control initiative, building training programs that created consistent guest experiences system-wide, and developing the franchisee frameworks that ensure every location opens strong and performs consistently. He also launched the Wing City brand from concept to national expansion.',
      'Tim brings to SHG deep expertise in multi-unit operations, franchisee training and success, customer satisfaction, and the systems that drive performance, consistency, and scalability across a growing franchise network.',
    ],
    quote: 'Well-executed operations is the engine that enables strategic ambition. Growth is only sustainable when the systems beneath it are built to last.',
  },
  {
    id: 'jen-lacey',
    name: 'Jen Lacey',
    title: 'Director Franchising and Development',
    image: jenLacey,
    imageAlt: 'Portrait of Jen Lacey',
    crop: RING,
    excerpt:
      'Jen Lacey has led franchise sales for more than 10 recognizable industry brands, with experience spanning franchise development, compliance, site selection, and execution.',
    fullBio: [
      'Jen Lacey has led franchise sales for more than 10 of the industry’s most recognizable brands — bringing a rare end-to-end perspective that spans franchise sales, legal compliance, site selection, and construction. From the first conversation with a prospective franchisee to the moment the doors open, she owns the entire development process.',
      'With Director of Development roles at Topper’s Pizza, Cinnzeo Bakery Cafe, and beyond, Jen has built franchise pipelines that consistently prioritize the right partners over deal volume, brand integrity over short-term growth, and franchisee success over signatures on a page.',
      'She brings to SHG something every growing franchisor needs — a development leader who knows how to scale a system the right way, with the right people, from day one.',
    ],
    quote: 'Sustainable franchise growth comes from selecting the right partners, securing the right sites, and building relationships that last beyond the deal.',
  },
  {
    id: 'nichole-pinnegar',
    name: 'Nichole Pinnegar',
    title: 'Chief of Staff',
    image: nicholePinnegar,
    imageAlt: 'Portrait of Nichole Pinnegar',
    crop: RING,
    excerpt:
      'As Chief of Staff, Nichole Pinnegar connects strategic priorities with effective execution, supporting leadership alignment, operational efficiency, and cross-functional coordination.',
    fullBio: [
      'As Chief of Staff at The StratonHunter Group, Nichole Pinnegar is the operational backbone and a dedicated force multiplier for the executive team. A strategic problem-solver, she seamlessly translates the company’s high-level vision into daily operational success. By driving cross-functional initiatives and streamlining workflows, Nichole allows the leadership team to focus entirely on growth and strategy.',
      'Bringing deep expertise in resource optimization and stakeholder management, Nichole serves as a critical bridge across departments. She ensures organizational alignment and expertly navigates complex priorities by proactively anticipating executive needs and strengthening administrative infrastructure.',
      'Before her current role, Nichole built an exceptional seven-year track record in high-stakes public sector environments. Notably, as operational lead for the Mayor of Waterloo, she advised on rapidly changing challenges, championed productivity-boosting cloud technologies, and managed communications for 130,000 residents. She also optimized complex judicial resources for the Ontario Government.',
      'Today, Nichole leverages her sharp organizational skills and forward-thinking mindset to drive continuous excellence at The StratonHunter Group.',
    ],
  },
  {
    id: 'stephanie-roche',
    name: 'Stephanie Roche',
    title: 'Director Learning and Development',
    image: stephanieRoche,
    imageAlt: 'Portrait of Stephanie Roche',
    crop: RING,
    excerpt:
      'Stephanie Roche brings more than 25 years of restaurant-industry experience, helping organizations strengthen leadership capability, training effectiveness, and operational performance.',
    fullBio: [
      'Stephanie believes that great training doesn’t just happen in a classroom—it happens in the day-to-day moments where leaders coach, teams grow, and exceptional guest experiences are created.',
      'With more than 25 years in the restaurant industry and over 13 years leading Learning & Development for some of Canada’s most recognized restaurant organizations; Recipe Unlimited, Cara Operations and Prime Restaurants Inc., Stephanie began her career in restaurant operations, progressing into executive Learning & Development roles.',
      'Having worked on both sides of the business, she understands that successful training must do more than look good—it must fit seamlessly into the realities of a busy restaurant and be easy for managers to execute.',
      'Stephanie believes that great Learning & Development is one of the most powerful drivers of business success and her work is grounded in one principle: learning should improve performance, not add complexity.',
      'When leaders are equipped to coach effectively and employees are given the right tools to succeed, organizations build stronger cultures, deliver more consistent guest experiences, and achieve lasting results.',
    ],
  },
  {
    id: 'scott-ackerl',
    name: 'Scott Ackerl',
    title: 'Director Data Analytics & AI',
    image: scottAckerl,
    imageAlt: 'Portrait of Scott Ackerl',
    crop: { scale: 1.06 },
    excerpt:
      'Scott leads digital strategy and artificial intelligence initiatives, with expertise in Microsoft Copilot, AI agents, advanced analytics, and business-process modernization.',
    fullBio: [
      'Scott leads our digital strategy and artificial intelligence initiatives, bringing deep expertise in Microsoft Copilot, AI agents, and advanced data analytics to modernize business operations. With a background in engineering consulting and certifications as a Microsoft Data Analyst and Excel Expert, Scott specializes in turning legacy systems into automated, scalable digital workflows backed by Azure Cloud services. His client track record includes delivering tailored solutions for organizations such as Amazon, Johnson & Johnson, Assante Wealth Management, and the International Trade Centre.',
    ],
  },
  {
    id: 'rama-krishna',
    name: 'Rama Krishna',
    title: 'Client Relations Manager',
    image: ramaKrishna,
    imageAlt: 'Portrait of Rama Krishna Shikaram',
    crop: { scale: 1.75, x: '50%', y: '16%' },
    excerpt:
      'Rama Krishna Shikaram brings over 20 years of experience across hospitality, multi-unit restaurants, hotels, airport operations, and retail.',
    fullBio: [
      'Rama Krishna Shikaram is a hospitality and business operations leader with over 20 years of experience across multi-unit restaurants, hotels, airport hospitality, and retail. He brings a strong focus on operational excellence, business growth, financial performance, and exceptional guest experiences.',
      'With a hands-on, people-first approach, Rama helps businesses improve performance, strengthen systems, and develop confident, capable leaders. He believes lasting success comes from empowering people, fostering accountability, and turning opportunities into measurable results.',
    ],
  },
  {
    id: 'robert-mauro',
    name: 'Robert Mauro',
    title: 'Director Manufacturing Services',
    image: robertMauro,
    imageAlt: 'Portrait of Robert Mauro',
    crop: { scale: 1.6, x: '50%', y: '18%' },
    excerpt:
      'Robert Mauro brings more than 25 years of operating and finance leadership across food and beverage manufacturing, packaging, and consumer products businesses.',
    fullBio: [
      'Robert Mauro is a senior operating and finance executive with over 25 years of experience across food and beverage manufacturing, packaging, and consumer products businesses. He has held President, General Manager, and senior finance leadership roles for founder-led, family-owned, and private equity-backed organizations, combining hands-on operational leadership with deep financial expertise.',
      'Robert’s core strength is helping mid-sized manufacturers of consumer brands grow profitably by strengthening how the business operates. He has led manufacturing and supply chain teams to improve efficiency, shorten lead times, and reduce costs, while building the planning, reporting, and financial discipline that owners and boards rely on. He works alongside owners, boards, and private equity sponsors, and brings the same hands-on approach whether the business is integrating an acquisition, working through a turnaround, or preparing to scale.',
      // The published text ends without closing punctuation; only the full stop is added.
      'A Chartered Professional Accountant (CPA, CMA), Robert is known for building genuine partnerships with founders and ownership, translating financial and operational complexity into clear priorities that teams can act on.',
    ],
  },
];
