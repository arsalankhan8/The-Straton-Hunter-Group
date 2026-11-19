# StratonHunter redesign

## Scope and audit
The existing React 19 / Vite 8 / Tailwind 4 / React Router application is retained. There are two local pages: Home and Franchise Growth. Manufacturing, M&A, contact, team, privacy, and article destinations retain their existing links. Existing brand logos, division photography, client logos, affiliations, team biographies, and insights remain available.

The prior presentation repeated rounded leaf panels, curve edges, heading/paragraph/card layouts, and a shared fade-and-lift reveal. The redesign concentrates motion in business diagrams and interaction, removes the shared reveal animation, and changes both local pages without adding dependencies.

## Reference research and limits
Opened all five requested Awwwards category URLs. Animation, Scrolling, and GSAP returned readable listings; Business/Corporate and Interaction Design timed out. The GSAP listing included Bulletproof, Genomines, Avilus, Psychoactive, and mowa.studio.

Read the actual website content at the five addresses below. Browser-host access was unavailable; the native Chrome access attempt timed out. Consequently, these are content/structure observations and design translations, not claims of visually inspecting their animation, scrolling, hover behavior, or rendering.

| Reference | Observed content/structure | Translation for StratonHunter |
| --- | --- | --- |
| [Bulletproof](https://www.wearebulletproof.com/) | An emphatic, broken-line proposition followed by brand work | Use the existing positioning as large, deliberate typographic composition; put business context and conversion beside it |
| [Genomines](https://www.genomines.com/) | Technology explained through distinct engine, payload, scale, and systemic-return chapters | Explain the connected business model through separate analytical chapters rather than repeating service cards |
| [Avilus](https://www.avilus.com/) | A clear three-part proposition and individually navigable product/mission sections | Preserve practical navigation and communicate the advisory remit immediately |
| [Psychoactive Studios](https://www.psychoactive.co.nz/) | Audience categories, recent work, and an explicitly interactive audit offering | Give visitors obvious ways to explore capabilities, but clearly distinguish SHG's conceptual diagnostic from a live tool |
| [mowa.studio](https://mowa.studio/) | Describes selectively loaded 3D and readable content beneath its interactive presentation | Keep graphics lightweight and content in HTML; implement these analytical diagrams with SVG rather than introduce WebGL |

The principles are recombined for the firm's needs; none of these sites is reproduced. [Awwwards GSAP listing](https://www.awwwards.com/websites/gsap/) is the discovery source.

## Design system
- Enterprise navy #0A1326: immersive hero and methodology.
- Brand navy #15203F: headings and analytical surfaces.
- Brand green #5F8A2B: actions and connections on light surfaces.
- Leaf green #76C11F: network paths and brand continuity.
- Pale lime #A4EC4B: high-contrast diagnostic focus on dark surfaces.
- White #FFFFFF and cool grey #E9EEF3: open editorial chapters.

Inter Tight carries the large display and diagram hierarchy; Inter carries body text and controls. Source Serif remains for the existing executive quotation. Content aligns to the existing centered 1320px grid. Asymmetry is concentrated in the hero, division scene, and diagnostic composition. Green identifies actionable connections rather than decorating a single headline word.

Plan review: a dark hero with bright green could become a generic technology landing page. The design instead uses the firm's existing brand colors, operating/growth/value network labels, consulting-specific copy, and a quiet static structure around a single initial network drawing. Repeated gradient blobs, counters, floating objects, and staggered cards are absent.

## Section concepts
| Section | Purpose and composition | Interaction and scroll behavior | Transition and mobile treatment |
| --- | --- | --- | --- |
| Hero | Explain the firm immediately; oversized proposition beside an SVG enterprise network | One text-mask/network entrance; restrained pointer depth with reduced-motion bypass; standard page scrolling | A division navigation baseline leads to the light chapter. Mobile stacks copy, smaller network, CTA, and division links |
| Divisions | Show three fields of executive expertise through a large image and editorial narrative | Keyboard tabs (arrows, Home, End), direct navigation from header/hero, image-mask entrance, expandable capability details | Photo and narrative replace in place without scroll hijacking; tabs become full-width choices and image/copy stack on mobile |
| Client evidence | Preserve named clients and memberships | Existing logo interaction retained; no repeated entrance effect | Quiet light chapter before the diagnostic; responsive logo grid |
| System Readiness Score | Make four connected dimensions tangible, without invented scores | Pointer hover, focus, or click updates pillar state, connections, explanation, and implications; accessible pressed buttons | Cool grey section with a dark analytical map; sticky editorial introduction on desktop, stacked and static on mobile |
| Listen. Learn. Act. | Connect scattered signals, organized insights, and strategic direction | Scroll selects the visual stage; buttons provide an explicit override and reveal the full narrative. Reduced motion keeps manual navigation | Dark visual chapter; native scrolling. Diagram and stages stack on mobile |
| PerformANT AI | Explain inputs → analysis → readiness → action | Four buttons update conceptual inputs and explanatory text; a connected SVG funnels into the AI core | Return to a light background; controls wrap to two columns and graphic/content stack. Explicit non-live disclosure |
| Experience | Preserve executive credibility and leadership details | Existing links, portraits, and quotation; content stays visible | Editorial image/quote split; mobile text first |
| People | Preserve all expert biographies and team links | Existing hover/focus biography panels, touch-visible copy | Cool grey chapter and simpler square-cut portraits |
| Insights | Preserve current articles and reading destinations | Existing expanding article panels and article links | Image-led chapter, with full stacked articles on mobile |
| Conversion/footer | Keep discovery-call and inquiry pathways | Existing contact, privacy, social, and division destinations | Shared restrained surface treatment and responsive CTA wrapping |
| Franchise page | Apply the same art direction to the existing service journey | New image/network hero, shared readiness map and AI workflow; existing roadmap/audience navigation retained | Same type, palette, diagram language, reduced motion, and mobile stack |

## Implementation and verification
New components: SystemNetwork and Performant. Hero, Expertise, Diagnostics, Approach, ScoreCard, and FgHero were redesigned. Shared typography labels and surface shapes were refined. The shared Reveal wrapper now renders visible content immediately.

Keyboard focus styles remain; the mobile menu includes Tab containment, Escape, and body-scroll cleanup. Pending scroll animation frames are canceled during cleanup. No animation library, WebGL runtime, or new dependency was installed.

Verified:
- npm.cmd run build passes.
- node scripts/check-render.mjs renders both pages, checks the diagnostic disclosures, and verifies one H1 per page.
- Both local routes return HTTP 200.
- Responsive rules cover desktop, tablet, and mobile, including reduced-motion alternatives.

Not verified: visual rendering at device sizes, actual pointer/touch/keyboard interactions in the browser, runtime browser console, and visual overflow/contrast. Browser automation was blocked by the unavailable browser host and the timed-out native-app access attempt. These remain review items; HTTP/build/server-render checks do not substitute for them.

Preview: run npm.cmd run dev, then open http://localhost:5173/. This is an existing local-codebase task; no hosted Site was registered or published.

