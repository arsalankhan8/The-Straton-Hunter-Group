import { useEffect, useState } from 'react';
import { MaAdvantage } from '../components/ma/MaAdvantage';
import { MaAudiences } from '../components/ma/MaAudiences';
import { MaClosing } from '../components/ma/MaClosing';
import { MaBridge, MaHero } from '../components/ma/MaHero';
import { MaLeadership } from '../components/ma/MaLeadership';
import { MaProcess } from '../components/ma/MaProcess';
import '../styles/ma.css';

export function MaPage() {
  // Reveal states only apply once JS is running, so all copy is visible without it.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className={'ma-page' + (ready ? ' ma-ready' : '')}>
      <title>M&A & Transaction Advisory | The StratonHunter Group</title>
      <meta
        name="description"
        content="StratonHunter gets involved earlier: independent valuation, PerformANT AI business diagnostics, and deep M&A experience to prepare, position, and guide your business from the first conversation through closing."
      />
      <MaHero />
      <MaBridge />
      <MaAdvantage />
      <MaProcess />
      <MaAudiences />
      <MaLeadership />
      <MaClosing />
    </div>
  );
}
