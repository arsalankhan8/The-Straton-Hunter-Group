import franchiseConcepts from '../assets/insights/franchise-concepts.webp';
import aiProfitability from '../assets/insights/ai-profitability.webp';
import franchiseInterest from '../assets/insights/franchise-interest.webp';
import privateEquity from '../assets/insights/private-equity.webp';
import aiExecution from '../assets/insights/ai-execution.webp';
import stopMarketing from '../assets/insights/stop-marketing.webp';
import consumersSelective from '../assets/insights/consumers-selective.webp';
import aiGap from '../assets/insights/ai-gap.webp';
import buyingYourCompany from '../assets/insights/buying-your-company.webp';
import complexityTax from '../assets/insights/complexity-tax.webp';
import beverageOccasion from '../assets/insights/beverage-occasion.webp';
import glp1Consumer from '../assets/insights/glp1-consumer.webp';
import { articleBodies } from './insightArticles';

/* ==========================================================================
   Insights — titles, dates, featured images, and full article text are imported
   from https://stratonhunter.com (retrieved 2026-11-19) and published here at
   /insights/:slug. Excerpts are the published openings, ended at the last
   complete sentence (or with an ellipsis).
   ========================================================================== */

export const insightsPage = {
  title: 'Insights',
  intro: 'Perspectives from our team on franchise growth, food & beverage, artificial intelligence, and enterprise value.',
};

/** Newest first. */
export const insights = [
  {
    slug: 'five-franchise-concepts-were-watching',
    title: 'Five Franchise Concepts We’re Watching',
    date: '2026-11-04',
    excerpt: 'Every month, we highlight emerging concepts and business models offering interesting lessons for franchise growth.',
    image: franchiseConcepts,
  },
  {
    slug: 'the-ai-profitability-gap-why-companies-investing-in-ai-arent-necessarily-making-more-money',
    title: 'The AI Profitability Gap: Why Companies Investing in AI Aren’t Necessarily Making More Money',
    date: '2026-11-04',
    excerpt: 'Businesses are investing in artificial intelligence at an accelerating pace. But is that investment actually improving profitability?',
    image: aiProfitability,
  },
  {
    slug: 'franchise-interest-is-picking-up-but-franchisees-are-asking-better-questions',
    title: 'Franchise Interest Is Picking Up. But Franchisees Are Asking Better Questions.',
    date: '2026-11-04',
    excerpt: 'We’re seeing encouraging signs in franchise development.',
    image: franchiseInterest,
  },
  {
    slug: 'what-private-equity-is-looking-for-in-franchise-businesses',
    title: 'What Private Equity Is Looking for in Franchise Businesses.',
    date: '2026-10-28',
    excerpt:
      'Earlier this month, our team attended Where Franchise Meets the Money in Toronto, bringing together franchise executives, investors and private…',
    image: privateEquity,
  },
  {
    slug: 'ai-is-moving-from-experimentation-to-execution',
    title: 'AI Is Moving From Experimentation to Execution.',
    date: '2026-10-28',
    excerpt: 'We’re entering a more interesting phase of artificial intelligence.',
    image: aiExecution,
  },
  {
    slug: 'stop-marketing-to-everyone-start-creating-reasons-to-buy',
    title: 'Stop Marketing to Everyone. Start Creating Reasons to Buy.',
    date: '2026-10-28',
    excerpt: 'One of the biggest opportunities I see across franchise systems is better consumer segmentation.',
    image: stopMarketing,
  },
  {
    slug: 'consumers-are-still-spending-theyre-just-becoming-more-selective',
    title: 'Consumers Are Still Spending. They’re Just Becoming More Selective.',
    date: '2026-10-28',
    excerpt: 'Rising gasoline prices, persistent household costs and economic uncertainty are changing how Canadians spend.',
    image: consumersSelective,
  },
  {
    slug: 'the-ai-gap-experimenting-with-ai-is-not-the-same-as-implementing-it',
    title: 'The AI Gap: Experimenting With AI Is Not the Same as Implementing It',
    date: '2026-10-14',
    excerpt: 'AI adoption is accelerating quickly.',
    image: aiGap,
  },
  {
    slug: 'if-you-were-buying-your-own-company-today-what-would-you-change-first',
    title: 'If You Were Buying Your Own Company Today, What Would You Change First?',
    date: '2026-10-07',
    excerpt: 'I ask business owners a question that usually changes the conversation: If you were buying your own company today, what…',
    image: buyingYourCompany,
  },
  {
    slug: 'the-complexity-tax-when-growth-starts-making-the-business-worse',
    title: 'The Complexity Tax: When Growth Starts Making the Business Worse',
    date: '2026-10-07',
    excerpt: 'Here’s a question I think more CEOs should ask: What if some of your growth is actually making your company…',
    image: complexityTax,
  },
  {
    slug: 'the-new-beverage-occasion-why-consumers-are-drinking-their-snacks',
    title: 'The New Beverage Occasion: Why Consumers Are Drinking Their Snacks',
    date: '2026-10-07',
    excerpt: 'We may be thinking about beverages the wrong way.',
    image: beverageOccasion,
  },
  {
    slug: 'the-glp-1-consumer-is-just-the-beginning',
    title: 'The GLP-1 Consumer Is Just the Beginning',
    date: '2026-10-07',
    excerpt: 'For years, the food industry has been built around a fairly simple growth equation: sell more, larger portions, more items…',
    image: glp1Consumer,
  },
].map((post) => {
  const body = articleBodies[post.slug] || [];
  const words = body
    .map((b) => b.html || b.text || (b.items || []).join(' ') || '')
    .join(' ')
    .replace(/<[^>]+>/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return { ...post, href: `/insights/${post.slug}`, body, readingMinutes: Math.max(1, Math.round(words / 200)) };
});

export const findInsight = (slug) => insights.find((p) => p.slug === slug);
