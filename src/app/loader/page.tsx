'use client';

import { Suspense, useEffect, useRef, useCallback, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import styles from './page.module.css';

const STEPS = {
  magazine: {
    tabLabel: 'npm run build:magazine',
    hintText: 'building the magazine',
    bigWord: 'Ready.',
    readyWord: 'build complete',
    wipeClass: 'wipeMagazine',
    steps: [
      { tag: 'info',   txt: '<span class="c">$</span> npm run build:magazine' },
      { tag: 'step',   txt: 'loading fonts · <span class="k">Playfair</span>, <span class="k">Grotesk</span>, <span class="k">Mono</span>' },
      { tag: 'ok',     txt: 'fonts ready in <span class="n">142</span>ms' },
      { tag: 'step',   txt: 'composing spread <span class="p">01</span> · cover' },
      { tag: 'step',   txt: 'composing spread <span class="p">02</span> · contents' },
      { tag: 'step',   txt: 'composing spread <span class="p">03</span> · about' },
      { tag: 'step',   txt: 'composing spread <span class="p">04</span> · spectatr micro-frontends' },
      { tag: 'step',   txt: 'composing spread <span class="p">05</span> · ai studio for creators' },
      { tag: 'step',   txt: 'composing spread <span class="p">06</span> · generative-ui chatbot' },
      { tag: 'step',   txt: 'composing spread <span class="p">07</span> · epharma marketplace' },
      { tag: 'step',   txt: 'composing spread <span class="p">08</span> · skills specimen' },
      { tag: 'step',   txt: 'composing spread <span class="p">09</span> · Q&A + contact' },
      { tag: 'info',   txt: 'optimising images · <span class="n">18</span> assets' },
      { tag: 'ok',     txt: 'layout stable · CLS <span class="s">0.00</span>' },
      { tag: 'deploy', txt: 'paper printed · opening issue nº 02' },
    ],
  },
  terminal: {
    tabLabel: 'exit && cd ~/portfolio',
    hintText: 'returning to terminal',
    bigWord: 'Welcome back.',
    readyWord: 'boot complete',
    wipeClass: 'wipeTerminal',
    steps: [
      { tag: 'info',   txt: '<span class="c">$</span> exit && cd ~/portfolio' },
      { tag: 'step',   txt: 'closing issue <span class="p">nº 02</span> · saving cursor' },
      { tag: 'info',   txt: 'unmounting <span class="n">9</span> spreads' },
      { tag: 'ok',     txt: 'fonts unloaded · freed <span class="n">312</span>kB' },
      { tag: 'step',   txt: 'spinning up <span class="k">zsh</span>' },
      { tag: 'info',   txt: 'loading <span class="k">~/.zshrc</span>' },
      { tag: 'step',   txt: 'mounting <span class="p">./introduce.sh</span>' },
      { tag: 'info',   txt: 'resolving theme · tokyonight' },
      { tag: 'ok',     txt: 'terminal boot in <span class="n">0.9</span>s' },
      { tag: 'deploy', txt: 'prompt live · <span class="s">surya@portfolio</span> <span class="r">$</span>' },
    ],
  },
} as const;

type Direction = 'magazine' | 'terminal';

function pad(n: number) { return n < 10 ? '0' + n : '' + n; }
function ts() {
  const d = new Date();
  return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

const TAG_CLASS: Record<string, string> = {
  info: 'tagInfo',
  ok: 'tagOk',
  warn: 'tagWarn',
  step: 'tagStep',
  deploy: 'tagDeploy',
};

export default function LoaderPage() {
  return (
    <Suspense fallback={<div className={styles.stage} />}>
      <LoaderInner />
    </Suspense>
  );
}

function LoaderInner() {
  const params = useSearchParams();
  const direction = (params.get('to') === 'terminal' ? 'terminal' : 'magazine') as Direction;
  const cfg = STEPS[direction];
  const dest = direction === 'terminal' ? '/' : '/magazine';

  const logRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef<HTMLSpanElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const t0Ref = useRef(0);
  const cancelledRef = useRef(false);

  const [, forceUpdate] = useState(0);

  const emit = useCallback((step: { tag: string; txt: string }) => {
    const log = logRef.current;
    if (!log) return;
    const row = document.createElement('div');
    row.className = styles.line;
    row.innerHTML =
      `<span class="${styles.ts}">${ts()}</span>` +
      `<span class="${styles.tag} ${styles[TAG_CLASS[step.tag] || 'tagInfo']}">${step.tag}</span>` +
      `<span class="${styles.txt}">${step.txt}</span>`;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
  }, []);

  useEffect(() => {
    t0Ref.current = performance.now();
    cancelledRef.current = false;

    const clock = setInterval(() => {
      if (cancelledRef.current || !elapsedRef.current) return;
      elapsedRef.current.textContent = ((performance.now() - t0Ref.current) / 1000).toFixed(2) + 's';
    }, 60);

    const total = cfg.steps.length;

    function run(i: number) {
      if (cancelledRef.current) return;

      if (i >= total) {
        const log = logRef.current;
        if (!log) return;
        const ready = document.createElement('div');
        ready.className = styles.ready;
        ready.innerHTML =
          `<span class="${styles.readyCheck}"><svg viewBox="0 0 14 14" fill="none" stroke="#0a120a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l3 3 6-6"/></svg></span>` +
          `<span class="${styles.readyBig}">${cfg.readyWord}</span>` +
          `<span class="${styles.readyMeta}">${((performance.now() - t0Ref.current) / 1000).toFixed(2)}s</span>`;
        log.appendChild(ready);
        log.scrollTop = log.scrollHeight;
        if (progRef.current) progRef.current.style.width = '100%';

        setTimeout(() => {
          if (cancelledRef.current) return;
          wipeRef.current?.classList.add(styles.wipeIn);
          setTimeout(() => {
            if (!cancelledRef.current) window.location.replace(dest);
          }, 650);
        }, 900);
        return;
      }

      emit(cfg.steps[i]);
      if (progRef.current) {
        progRef.current.style.width = Math.min(98, ((i + 1) / total) * 100) + '%';
      }

      const tag = cfg.steps[i].tag;
      let delay = 110 + Math.random() * 120;
      if (tag === 'step') delay = 150 + Math.random() * 100;
      if (tag === 'ok') delay = 220;
      if (tag === 'deploy') delay = 260;

      setTimeout(() => run(i + 1), delay);
    }

    setTimeout(() => run(0), 260);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        cancelledRef.current = true;
        clearInterval(clock);
        if (history.length > 1) history.back();
        else window.location.href = dest;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      cancelledRef.current = true;
      clearInterval(clock);
      window.removeEventListener('keydown', onKey);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className={styles.prog}><div className={styles.progBar} ref={progRef} /></div>

      <main className={styles.stage}>
        <section className={styles.log}>
          <div className={styles.head}>
            <div className={styles.dots}>
              <span className={styles.dotR} />
              <span className={styles.dotY} />
              <span className={styles.dotG} />
            </div>
            <span className={styles.tab}>
              zsh — <b className={styles.tabAccent}>{cfg.tabLabel}</b>
            </span>
            <span className={styles.elapsed} ref={elapsedRef}>0.00s</span>
          </div>
          <div className={styles.body} ref={logRef} />
        </section>
      </main>

      <div className={styles.hint}>
        <span>{cfg.hintText}</span> · press <b>esc</b> to cancel<span className={styles.caret} />
      </div>

      <div
        className={`${styles.wipe} ${direction === 'magazine' ? styles.wipeMagazine : ''}`}
        ref={wipeRef}
      >
        <div className={styles.wipeHuge}>
          {direction === 'magazine' ? 'Ready.' : <>Welcome <em>back.</em></>}
        </div>
      </div>
    </>
  );
}
