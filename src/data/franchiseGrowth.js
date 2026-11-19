/* ==========================================================================
   Franchise Growth page — copy and links.
   ========================================================================== */
import heroImage from '../assets/divisions/franchise.webp';
import { links } from './content';

export const fgHero = {
  eyebrow: 'StratonHunter · Franchise Growth',
  title: 'Your Franchise System.',
  titleAccent: 'Optimized.',
  tagline: 'Listen. Learn. Communicate.',
  lead: 'Our proprietary PerformANT AI performs a complete X-ray of your franchise system, from Head Office functionality to system operations and performance, delivering your proprietary System Readiness Score.',
  body: 'Know exactly where to optimize, strengthen, focus, and scale, all while increasing valuation and confidence at every stage.',
  primary: { label: 'Get Your System Readiness Score', href: '#contact' },
  secondary: { label: 'Send an Inquiry', href: links.contact },
  image: heroImage,
};

export const fgScore = {
  title: 'The System Readiness Score™',
  description: 'A single, quantified view of performance and readiness across four critical pillars.',
};

export const fgFoundation = {
  title: 'Built For Every Consumer-Facing Franchise System.',
  intro:
    'Restaurant franchisors are the world’s most advanced consumer-facing franchise operators, and StratonHunter built its expertise working alongside some of the most iconic brands in the industry.',
  brands: ['McDonald’s', 'Tim Hortons', 'A&W', 'Starbucks', 'Chick-fil-A'],
  body: 'Years of industry knowledge and best practices working alongside these global leaders are the foundation of everything we do.',
  pillars: [
    { title: 'Deep Industry Knowledge', body: 'Decades of experience across restaurants and consumer-facing franchises worldwide.' },
    { title: 'Proven Methodology', body: 'PerformANT AI measures the key inputs that drive System Readiness Score.' },
    { title: 'Actionable Clarity', body: 'Clear direction on where to focus and how to improve for maximum impact.' },
    { title: 'Stronger Outcomes', body: 'Better performance today. Higher valuation tomorrow. Confidence at every stage.' },
  ],
};

export const fgRoadmap = {
  title: 'Where the Roadmap Takes You',
  intro: [
    'Every StratonHunter engagement begins with your System Readiness Score. What comes next depends entirely on what it reveals — and what your organization needs most. For some that means a focused engagement on one or two areas. For others it means a comprehensive growth program across multiple disciplines. And for many of our clients, it becomes an annual performance review — measuring progress against the previous score, identifying new opportunities, and building the next stage of the growth plan.',
    'Wherever the roadmap takes you, we have the expertise to go there with you.',
  ],
  /** `key` doubles as the URL hash, e.g. /franchise-growth#system-performance */
  areas: [
    {
      key: 'growth-relevance',
      title: 'Growth & Relevance',
      summary:
        'The brands that lead their category don’t just grow — they stay relevant. We help franchisors build the consumer intelligence, technology foundation, and market positioning to compete and win.',
      items: [
        {
          title: 'Brand Strength & Consumer Segmentation',
          tag: 'Customer Satisfaction (CSAT)',
          body: 'Do you know who your customer is today? We identify your most valuable segments, where brand strength is building, and where it’s quietly eroding.',
        },
        {
          title: 'AI & Technology Readiness',
          body: 'Is your system built for what’s coming? We assess your AI readiness and technology stack — from POS and digital ordering to loyalty and supply chain — and define what needs to change.',
        },
        {
          title: 'Digital, Loyalty & Marketing Effectiveness',
          body: 'Is your marketing driving traffic and frequency, or just spending money? We evaluate digital presence, loyalty program performance, and marketing ROI across the system.',
        },
        {
          title: 'Market & International Expansion Readiness',
          body: 'Are you actually ready to expand — across Canada, into the US, or into international markets? We assess system readiness before you commit capital to growth.',
        },
      ],
    },
    {
      key: 'system-performance',
      title: 'System Performance',
      summary:
        'A franchise system is only as strong as what happens at the store level every single day. We help franchisors build the operational discipline, people systems, and unit economics that make every location perform.',
      items: [
        {
          title: 'Unit Economics & Franchisee Profitability',
          body: 'Are your franchisees actually making money? We identify what’s driving or destroying unit-level profitability and what needs to change to protect the health of your network.',
        },
        {
          title: 'Operational Consistency & Standards',
          body: 'Is your 50th location as good as your 5th? We assess system-wide execution and identify where brand standards are drifting before they become a crisis.',
        },
        {
          title: 'Labour, Training & People Systems',
          body: 'High turnover, inconsistent training, and underdeveloped people systems are silent performance killers. We assess your people infrastructure and define what a high-performing system looks like at every level.',
        },
        {
          title: 'Supply Chain Resilience',
          body: 'Are you too dependent on single suppliers? We evaluate supply chain vulnerability and help build the resilience to handle disruption without impacting your franchisees.',
        },
      ],
    },
    {
      key: 'enterprise-value',
      title: 'Enterprise Value',
      summary:
        'Building a great franchise system and building maximum enterprise value aren’t the same thing — unless you’re doing both intentionally. We help franchisors build organizations that are worth what they should be.',
      items: [
        {
          title: 'Leadership Depth & Organizational Structure',
          body: 'Do you have the right leaders in the right seats to scale? We assess organizational structure, leadership capacity, and whether your Head Office is built for the business you’re running today — or the one you want to build.',
        },
        {
          title: 'Valuation & Transaction Readiness',
          body: 'What is your business actually worth right now? We provide an independent valuation, identify the gaps that are suppressing it, and build the roadmap to maximize it — whether a transaction is imminent or years away.',
        },
        {
          title: 'KPI Dashboards & Performance Visibility',
          body: 'Does your leadership team have real-time visibility into the metrics that matter? We assess your reporting infrastructure and define the dashboards that keep your entire system accountable.',
        },
        {
          title: 'Scalability Infrastructure',
          body: 'Is your system built to scale, or will growth expose its weaknesses? We assess the systems, processes, and technology that need to be in place before you grow — not after.',
        },
      ],
    },
  ],
};

export const fgAudiences = {
  title: 'Built for the Leaders Who Build Industries.',
  intro: 'We partner with franchisor CEOs and growth organizations who know their system’s best performance is still ahead of them.',
  items: [
    {
      stage: 'Build',
      who: 'Founders turning a proven concept into a system',
      title: 'Emerging & Growth Franchisors',
      body: 'You have the brand. You have the ambition. Now you need the system to match. We work alongside emerging and growth-stage franchisors to build the operational infrastructure, communication strategies, and strategic clarity that turn a promising brand into a scalable, high-value franchise system. PerformANT AI shows you exactly where you stand — and exactly what to do next.',
      cta: { label: 'Talk to our M&A team', href: links.ma },
    },
    {
      stage: 'Scale',
      who: 'Operators running complexity across locations',
      title: 'Multi-Unit Operators',
      body: 'Running multiple locations means managing complexity at scale — and complexity left unmanaged quietly destroys margin, consistency, and growth potential. We help multi-unit operators build the systems, dashboards, and operational discipline that drive unit-level profitability, franchisee satisfaction, and the kind of performance that makes your next location easier to open than your last.',
      cta: { label: 'Talk to our M&A team', href: links.ma },
    },
    {
      stage: 'Invest',
      who: 'Capital evaluating a franchise opportunity',
      title: 'Private Equity & Investors',
      body: 'Before you invest, you need to know what you’re actually buying. PerformANT AI gives private equity firms and investors an independent, data-driven X-ray of any franchise system — revealing true operational health, scalability potential, and the value creation roadmap that turns a good investment into a great one.',
      cta: { label: 'Talk to our M&A team', href: links.ma },
    },
    {
      stage: 'Exit',
      who: 'Owners building value ahead of a deal',
      title: 'Brands Preparing for Transaction',
      body: 'Enterprise value isn’t created at closing—it’s built long before. SHG guides you through valuation, optimization, deal preparation, positioning, negotiation, and closing, helping maximize your valuation whether you’re pursuing acquisition, investment, or a liquidity event.',
      cta: { label: 'Talk to our M&A team', href: links.ma },
    },
  ],
};
