import { Approach } from '../components/sections/Approach';
import { Clients } from '../components/sections/Clients';
import { Cta } from '../components/sections/Cta';
import { Diagnostics } from '../components/sections/Diagnostics';
import { Experience } from '../components/sections/Experience';
import { Experts } from '../components/sections/Experts';
import { Expertise } from '../components/sections/Expertise';
import { Hero } from '../components/sections/Hero';
import { Insights } from '../components/sections/Insights';
import { Performant } from '../components/sections/Performant';

export function HomePage() {
  return (
    <>
      <title>The StratonHunter Group | Where Others Advise. We Transform.</title>
      <meta
        name="description"
        content="StratonHunter benchmarks consumer businesses against industry leaders with the System Readiness Score™ and PerformANT AI, then delivers the operational transformation. Franchise Growth, Food & Beverage Manufacturing, and M&A Advisory."
      />
      <Hero />
      <Expertise />
      <Clients />
      <Diagnostics />
      <Approach />
      <Performant />
      <Experience />
      <Experts />
      <Insights />
      <Cta />
    </>
  );
}
