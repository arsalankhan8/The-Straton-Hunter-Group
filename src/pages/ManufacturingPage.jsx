import { MfgHero } from '../components/manufacturing/MfgHero';
import { CommercialSystem } from '../components/manufacturing/CommercialSystem';
import { MfgLeadership } from '../components/manufacturing/MfgLeadership';
import { MfgRoadmap } from '../components/manufacturing/MfgRoadmap';
import { MfgOutcomes } from '../components/manufacturing/MfgOutcomes';
import { MfgIndustries } from '../components/manufacturing/MfgIndustries';
import { MfgClosing } from '../components/manufacturing/MfgClosing';
import '../styles/manufacturing.css';

export function ManufacturingPage() {
  return <div className="mfg-page">
    <title>Food & Beverage Manufacturing Consulting | The StratonHunter Group</title>
    <meta name="description" content="Executive-led food and beverage manufacturing consulting. PerformANT AI diagnostics, commercial strategy, pricing, trade optimization, and a clear roadmap for profitable growth."/>
    <MfgHero/><CommercialSystem/><MfgLeadership/><MfgRoadmap/><MfgOutcomes/><MfgIndustries/><MfgClosing/>
  </div>;
}

