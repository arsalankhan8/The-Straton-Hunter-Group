import manufacturingImage from '../assets/divisions/manufacturing.webp';
import { links } from './content';

export const manufacturing = {
  image: manufacturingImage,
  booking: links.booking,
  inquiry: links.contact,
  ma: links.ma,
  description: 'StratonHunter’s proprietary PerformANT AI assessment process helps uncover your System Readiness Score, providing C-suite level intelligence across the areas that drive performance, growth, and enterprise value.',
  introduction: [
    'Scaling a food & beverage business profitably requires more than growth alone. Channel complexity, SKU proliferation, trade spend, and customer profitability can quickly create pressure across the organization.',
    'StratonHunter combines AI-powered diagnostic intelligence with executive-level commercial leadership to identify the highest-value opportunities, sharpen priorities, and build a clear roadmap for profitable growth.',
  ],
  leadership: 'StratonHunter brings together deep experience across food & beverage manufacturing, franchise operations, brand development, capital markets, and enterprise value creation. We’ve led businesses, built growth strategies, managed complex commercial operations, and worked through the same challenges our clients face. We don’t just advise. We work alongside you.',
  biography: 'Kim Cunningham leads StratonHunter’s Manufacturing practice, bringing C-suite commercial leadership and extensive food & beverage industry experience. As former Chief Commercial Officer of Mother Parkers Tea & Coffee, Kim led commercial strategy, P&L management, marketing, insights, category management, and innovation across a complex multi-channel manufacturing business.',
};

export const commercialChallenges = [
  { title: 'Channel Complexity', detail: 'Understand channel effectiveness and customer profitability across a complex commercial operation.', x: 150, y: 125, dx: -45, dy: -45 },
  { title: 'SKU Proliferation', detail: 'Examine product and SKU performance to bring portfolio priorities into focus.', x: 650, y: 125, dx: 65, dy: -25 },
  { title: 'Trade Spend', detail: 'Connect pricing, trade, and margin drivers to the opportunities with the greatest return.', x: 720, y: 390, dx: 15, dy: 60 },
  { title: 'Customer Profitability', detail: 'Identify where value is being created and where customer economics need closer attention.', x: 400, y: 490, dx: -75, dy: 25 },
  { title: 'Margin Pressure', detail: 'Bring pricing governance, channel clarity, and commercial discipline together to strengthen margins.', x: 90, y: 390, dx: -35, dy: 50 },
];

export const manufacturingStages = [
  { key: 'assess', title: 'Assess', summary: 'See where value is being created — and where it’s being lost.', items: ['Customer profitability', 'Product and SKU performance', 'Channel effectiveness', 'Pricing, trade, and margin drivers', 'Sales and marketing effectiveness'], graphic: 'Make the whole commercial system visible.', annotation: 'Gather the signals' },
  { key: 'focus', title: 'Focus', summary: 'Prioritize the opportunities with the greatest return.', items: ['Sales effectiveness', 'Pricing and gross margin', 'Trade spend ROI', 'Customer and channel priorities', 'Market expansion opportunities'], graphic: 'Connect the evidence to the highest-value priorities.', annotation: 'Find the leverage points' },
  { key: 'execute', title: 'Execute', summary: 'Turn priorities into measurable commercial results.', items: ['Revenue growth initiatives', 'Trade ROI improvement', 'Margin enhancement', 'Channel profitability', 'EBITDA contribution'], graphic: 'Align initiatives around a clear direction of travel.', annotation: 'Move from insight to action' },
  { key: 'track', title: 'Track', summary: 'Keep performance visible and accountable.', body: 'Use a Growth Performance Dashboard to monitor revenue, gross margin, trade ROI, customer profitability, and EBITDA contribution month over month.', items: [], graphic: 'A Growth Performance Dashboard for monthly visibility.', annotation: 'Maintain visibility and accountability' },
];
export const performanceAreas = ['Revenue', 'Gross margin', 'Trade ROI', 'Customer profitability', 'EBITDA contribution'];

export const manufacturingOutcomes = [
  { title: 'Pricing Governance & Margin', body: 'Significant year-over-year improvement in gross profit through disciplined price governance, contract optimization, and portfolio rationalization — directly improving variable distribution margin across the business.', annotation: 'Pricing discipline → margin clarity', type: 'pricing' },
  { title: 'Focused Channel Growth', body: 'Meaningful volume growth through optimized production and improved distribution margins. New channel strategies that transformed underperforming revenue streams into significant growth engines within 18 months.', annotation: 'Channel clarity → focused growth', type: 'channels' },
  { title: 'Improving Sales Effectiveness', body: 'Transformational commercial leadership that materially reduced SG&A through market analysis, sales accountability frameworks, competency development, and aligned KPI systems — freeing capital for growth investment.', annotation: 'Commercial alignment → effective execution', type: 'sales' },
  { title: 'Trade Optimization', body: 'Enterprise-wide customer segmentation that improved service levels, strengthened customer relationships, and created a sustainable foundation for long-term profitable growth.', annotation: 'Customer segmentation → stronger relationships', type: 'segments' },
];

export const manufacturingIndustries = [
  { title: 'CPG & Packaged Goods Manufacturers', body: 'Scaling a CPG brand demands commercial discipline, channel clarity, and the ability to compete for shelf space against larger brands. We bring the strategic and commercial expertise to help you grow profitably and win.', type: 'cpg', caption: 'Commercial discipline. Shelf-space clarity.' },
  { title: 'Beverage Manufacturers', body: 'From private label to branded beverages, complex channels, formats, and consumer preferences create new challenges. We help beverage manufacturers build the commercial strategy and organizational capability to grow profitably across every channel.', type: 'beverage', caption: 'Every format. Every channel.' },
  { title: 'Snack Foods & Bakery', body: 'Category velocity, promotional pressure, and retailer concentration make snacks and bakery highly competitive segments. We help brands strengthen pricing, trade, and channel discipline to protect margins and drive sustainable growth.', type: 'bakery', caption: 'Protect the margin. Build the momentum.' },
  { title: 'Brands Preparing for Transaction', body: 'Enterprise value isn’t created at the closing table — it’s built long before it. We provide independent valuation, optimize commercial performance, and position your brand to command maximum value when the moment arrives.', type: 'transaction', caption: 'Build value before the transaction.' },
];

