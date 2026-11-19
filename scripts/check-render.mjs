import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { DivisionProvider } = await server.ssrLoadModule('/src/context/DivisionContext.jsx');
  for (const [modulePath, exportName] of [['/src/pages/HomePage.jsx', 'HomePage'], ['/src/pages/FranchiseGrowthPage.jsx', 'FranchiseGrowthPage'], ['/src/pages/ManufacturingPage.jsx', 'ManufacturingPage']]) {
    const module = await server.ssrLoadModule(modulePath);
    const html = renderToString(createElement(MemoryRouter, null, createElement(DivisionProvider, null, createElement(module[exportName]))));
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, exportName + ': expected one H1');
    assert.ok(html.includes('System Readiness Score'), exportName + ': missing diagnostic positioning');
    if (exportName === 'ManufacturingPage') {
      const data = await server.ssrLoadModule('/src/data/manufacturing.js');
      const decoded = html.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
      const copy = [data.manufacturing.description, ...data.manufacturing.introduction, data.manufacturing.leadership, data.manufacturing.biography, ...data.manufacturingStages.flatMap(s=>[s.summary,...s.items,...(s.body?[s.body]:[])]), ...data.manufacturingOutcomes.map(o=>o.body), ...data.manufacturingIndustries.map(i=>i.body)];
      for (const paragraph of copy) assert.ok(decoded.includes(paragraph), 'Manufacturing: missing supplied copy: ' + paragraph.slice(0,60));
      for (const s of data.manufacturingStages) assert.ok(html.includes('id="mfg-stage-' + s.key + '"'), 'Missing stage anchor');
      assert.equal((decoded.match(/Talk to our M&A team/g)||[]).length, 4, 'Preserve all four supplied M&A labels');
      assert.ok(html.includes('bookings.cloud.microsoft/bookwithme/'), 'Missing discovery booking destination');
      assert.ok(html.includes('No client data shown'), 'Missing conceptual-data disclosure');
      const { roadmapPoint } = await server.ssrLoadModule('/src/components/manufacturing/MfgRoadmap.jsx');
      for(let stage=0;stage<4;stage++) for(let i=0;i<20;i++) {
        const point=roadmapPoint(stage,i);
        assert.ok(Number.isFinite(point.x)&&Number.isFinite(point.y)&&point.x>=0&&point.x<=600&&point.y>=0&&point.y<=480, 'Roadmap signal outside its viewBox');
      }
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
      assert.equal(new Set(ids).size, ids.length, 'Duplicate manufacturing DOM IDs');
      for (const [,target] of html.matchAll(/aria-(?:controls|labelledby)="([^"]+)"/g)) {
        for (const id of target.split(' ')) assert.ok(ids.includes(id), 'Missing accessible control target ' + id);
      }
      console.log(exportName + ': all supplied copy, four stage anchors, CTA destinations, diagram bounds, and ARIA targets verified');
    } else {
      assert.ok(html.includes('Conceptual framework') && html.includes('This is not a live AI assessment'), exportName + ': missing diagnostic disclosures');
      console.log(exportName + ': rendered successfully; diagnostic disclosures and H1 verified');
    }
  }
  const { links, nav, footerColumns } = await server.ssrLoadModule('/src/data/content.js');
  assert.equal(links.manufacturing, '/manufacturing');
  assert.equal(nav.primary.find(n=>n.label==='Manufacturing').href, '/manufacturing');
  assert.equal(footerColumns[0].links.find(n=>n.label==='Food & Beverage Manufacturing').href, '/manufacturing');
  assert.ok(!nav.primary.find(n=>n.label==='Franchise Growth').mega, 'Franchise Growth must remain a direct link');
  console.log('Navigation: Manufacturing links and direct Franchise Growth link verified');
} finally { await server.close(); }
