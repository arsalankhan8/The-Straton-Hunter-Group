import { useEffect, useState } from 'react';
import { TeamClosing } from '../components/team/TeamClosing';
import { TeamDirectory } from '../components/team/TeamDirectory';
import { TeamHero } from '../components/team/TeamHero';
import '../styles/team.css';

export function TeamPage() {
  // Reveal states apply only once JS runs, so every profile is readable without it.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className={'tm-page' + (ready ? ' tm-ready' : '')}>
      <title>Backed By Experience | The StratonHunter Group</title>
      <meta
        name="description"
        content="Meet the StratonHunter leadership team: over a century of combined experience across franchise operations, food & beverage manufacturing, brand development, capital markets, and enterprise value creation."
      />
      <TeamHero />
      <TeamDirectory />
      <TeamClosing />
    </div>
  );
}
