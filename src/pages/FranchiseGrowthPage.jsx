import { FgAudiences } from '../components/franchise/FgAudiences';
import { FgFoundation } from '../components/franchise/FgFoundation';
import { FgHero } from '../components/franchise/FgHero';
import { FgRoadmap } from '../components/franchise/FgRoadmap';
import { FgScore } from '../components/franchise/FgScore';
import { Cta } from '../components/sections/Cta';
import { Performant } from '../components/sections/Performant';

export function FranchiseGrowthPage() {
  return (
    <>
      <title>Franchise Growth | The StratonHunter Group</title>
      <meta
        name="description"
        content="PerformANT AI performs a complete X-ray of your franchise system and delivers your System Readiness Score™ — so you know exactly where to optimize, strengthen, focus, and scale."
      />
      <FgHero />
      <FgScore />
      <Performant />
      <FgFoundation />
      <FgRoadmap />
      <FgAudiences />
      <Cta />
    </>
  );
}
