import type { Article } from '@/types/magazine';

export const ARTICLES: Article[] = [
  {
    section: '§ 08 · Article 01 · Frontend deep-dive',
    readTime: '8 minute read · pp. 10',
    headlineParts: ['Five teams,', 'one application.'],
    headlineEmParts: [1],
    dek: 'A field guide to Micro Frontend Module Federation — the pattern I used to decouple five team codebases without sacrificing a shared shell.',
    photoUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    photoAlt: 'servers',
    photoCap: 'Five remotes, one host. Independent deploys.',
    dropLetter: 'M',
    bodyHtml: `<p class="dropcap"><span class="drop">M</span>odule Federation changed the shape of the legacy app I inherited at SpectatrAI. Before: a single 2.1 MB bundle shipped on every merge, five teams blocked on one CI queue, and a release train nobody trusted. After: a host shell with five lazy-loaded remotes, each deploying on its own cadence.</p>
<p class="pullquote">Host owns the critical path. Remotes own the features. Nothing in between.</p>
<p>The design is simple on the surface and subtle underneath. The <em>host</em> owns routing, auth, the design system, and the critical-path bundle. Each <em>remote</em> exposes a handful of route-level components and nothing else — no global state, no shared mutable modules.</p>
<p>The sharp edges live in three places: version-pinning shared singletons (React, the router, the design tokens), cache-busting the remote entries without breaking the host, and keeping the TypeScript contract between host and remote honest. I solved the third with a generated <em>types-manifest</em> published alongside each remote.</p>
<p>The pay-off: five teams shipping independently, zero host redeploys for remote updates, and a blast radius measured in one team instead of five.</p>`,
    pullQuote: 'Host owns the critical path. Remotes own the features. Nothing in between.',
    signature: '— S.S., April 2026',
    nums: [
      { dt: 'Nº 01', dd: 'Host owns critical path. Remotes own features.' },
      { dt: 'Nº 02', dd: 'Pin shared singletons. Always.', emPart: 'shared singletons' },
      { dt: 'Nº 03', dd: 'Publish a types-manifest with every remote.' },
      { dt: 'Nº 04', dd: 'Measure blast radius before measuring speed.', emPart: 'blast radius' },
    ],
  },
  {
    section: '§ 09 · Article 02 · Frontend deep-dive',
    readTime: '6 minute read · pp. 11',
    headlineParts: ['340 → 136.', 'A perf rescue,', 'explained.'],
    headlineEmParts: [1],
    dek: 'How I cut 60% of runtime on an AI chat route by treating performance as a product decision — not a clean-up ticket.',
    photoUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    photoAlt: 'dashboard',
    photoCap: 'The flamegraph, after. All CWV green.',
    dropLetter: 'T',
    bodyHtml: `<p class="dropcap"><span class="drop">T</span>he chat route was missing its SLA. 340ms of scripting on an interaction that needed to feel instant. The instinct is to reach for React.memo. The right move is to open the flamegraph.</p>
<p class="pullquote">Budgets before features. Flamegraphs before assumptions.</p>
<p>Three findings drove the fix. One: a widget registry was eagerly importing all 50 widget modules on mount — a single lazy boundary around the registry alone cut 110ms. Two: streaming LLM parsers were blocking the main thread; I moved them into a dedicated worker. Three: a deep Jotai atom family was re-rendering siblings on every token; I split the atom by widget id.</p>
<p>Result: <em>340ms → 136ms</em> scripting. LCP <em>2.8s → 1.1s.</em> Every Core Web Vital green, the SLA restored, and a playbook the team has now re-applied to six other routes.</p>
<p>The lesson isn't the specific fix. It's the framing. <em>Budgets before features. Flamegraphs before assumptions.</em> Performance is a product decision.</p>`,
    pullQuote: 'Budgets before features. Flamegraphs before assumptions.',
    signature: '— S.S., April 2026',
    nums: [
      { dt: 'Scripting', dd: '340ms → 136ms', emPart: '136ms' },
      { dt: 'Rendering', dd: '220ms → 88ms', emPart: '88ms' },
      { dt: 'LCP', dd: '2.8s → 1.1s', emPart: '1.1s' },
      { dt: 'CWV', dd: 'all green', emPart: 'green' },
    ],
  },
];
