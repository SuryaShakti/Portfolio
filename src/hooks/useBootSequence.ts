'use client';

import { useEffect, useRef, useState } from 'react';

interface BootLine {
  type: 'raw' | 'title' | 'hint';
  html?: string;
  delay?: number;
}

const ASCII_ART = [
  '███████╗██╗   ██╗██████╗ ██╗   ██╗ █████╗ ',
  '██╔════╝██║   ██║██╔══██╗╚██╗ ██╔╝██╔══██╗',
  '███████╗██║   ██║██████╔╝ ╚████╔╝ ███████║',
  '╚════██║██║   ██║██╔══██╗  ╚██╔╝  ██╔══██║',
  '███████║╚██████╔╝██║  ██║   ██║   ██║  ██║',
  '╚══════╝ ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝  ╚═╝',
].join('\n');

const BOOT_LINES: BootLine[] = [
  {
    type: 'raw',
    html: '<span class="term-line"><span class="user">surya</span>@<span class="host">portfolio</span>:<span class="path">~</span><span class="prompt">$</span> <span class="cmd">./introduce.sh</span> <span class="flag">--mode=editorial</span></span>',
    delay: 300,
  },
  {
    type: 'raw',
    html: '<span class="term-line dim">→ compiling portfolio…</span>',
    delay: 500,
  },
  {
    type: 'raw',
    html: `<div class="term-ascii">${ASCII_ART}</div>`,
    delay: 200,
  },
  {
    type: 'raw',
    html: '<div class="kv-table"><span class="k">name</span><span class="v">surya shakti</span><span class="k">role</span><span class="v">frontend engineer · react / next / ts</span><span class="k">experience</span><span class="v accent">3+ years</span><span class="k">focus</span><span class="v">ai-native · perf · micro-frontends</span><span class="k">scale</span><span class="v cyan">50,000+ active users shipped</span><span class="k">velocity</span><span class="v orange">6 months → 20 days</span><span class="k">status</span><span class="v accent">available · remote · q2 2026</span></div>',
    delay: 200,
  },
  { type: 'title' },
  {
    type: 'raw',
    html: '<span class="term-line"><span class="user">surya</span>@<span class="host">portfolio</span>:<span class="path">~</span><span class="prompt">$</span> <span class="cmd">scroll</span> <span class="string">"keep reading"</span></span>',
    delay: 200,
  },
  { type: 'hint' },
];

export function useBootSequence(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [complete, setComplete] = useState(false);
  const indexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function runLine() {
      const lines = BOOT_LINES;
      if (indexRef.current >= lines.length) {
        setComplete(true);
        return;
      }

      const line = lines[indexRef.current];
      indexRef.current++;

      if (line.type === 'raw' && line.html) {
        const div = document.createElement('div');
        div.innerHTML = line.html;
        container!.appendChild(div);
        timeoutRef.current = setTimeout(runLine, line.delay ?? 120);
      } else if (line.type === 'title') {
        const title = document.createElement('h1');
        title.className = 'term-hero-title';
        title.innerHTML =
          'Frontend systems that ship <span class="serif">fast</span>, scale <span class="serif">quietly</span>, and feel <span class="vermillion">inevitable</span>.';

        const sub = document.createElement('p');
        sub.className = 'term-hero-sub';
        sub.textContent =
          'AI-native React / Next.js. Micro-frontend architecture. The unreasonable habit of turning six-month roadmaps into three-week releases.';

        container!.appendChild(title);
        container!.appendChild(sub);
        timeoutRef.current = setTimeout(runLine, 400);
      } else if (line.type === 'hint') {
        const hint = document.createElement('div');
        hint.className = 'term-hint';
        hint.innerHTML =
          '<span><kbd>↓</kbd> scroll</span><span><kbd>W</kbd> work</span><span><kbd>E</kbd> experience</span><span><kbd>C</kbd> contact</span>';

        const caret = document.createElement('span');
        caret.className = 'caret';

        container!.appendChild(hint);
        container!.appendChild(caret);
        setComplete(true);
      }
    }

    timeoutRef.current = setTimeout(runLine, 350);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [containerRef]);

  return complete;
}
