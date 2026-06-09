'use client';

import { useRef, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';
import { useHorizontalPager } from '@/hooks/useHorizontalPager';
import { ChromeBar } from '@/components/magazine/ChromeBar';
import { OpeningMask } from '@/components/magazine/OpeningMask';
import { PROJECTS } from '@/data/projects';
import { ARTICLES } from '@/data/articles';
import { SKILLS } from '@/data/skills';
import { SPREAD_META, TOTAL_SPREADS } from '@/data/spreads';

/* ---- skill style → CSS module class map ---- */
const SKILL_STYLE_MAP: Record<string, string> = {
  's-display': styles.sDisplay,
  's-display-it': styles.sDisplayIt,
  's-mid': styles.sMid,
  's-sans-caps': styles.sSansCaps,
  's-small-it': styles.sSmallIt,
  's-mono': styles.sMono,
  's-outline': styles.sOutline,
  's-outline-red': styles.sOutlineRed,
  's-stamp': styles.sStamp,
  's-reverse': styles.sReverse,
  's-quiet': styles.sQuiet,
};

export default function MagazinePage() {
  const router = useRouter();
  const bookRef = useRef<HTMLDivElement>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [chromeVisible, setChromeVisible] = useState(false);

  const { currentPage, animateTo } = useHorizontalPager(
    bookRef,
    contentRefs,
    styles.leaf,
    {
      total: TOTAL_SPREADS,
      storageKey: 'mag.idx',
      onEscape: () => router.push('/loader?to=terminal'),
    },
  );

  const handleMaskOpen = useCallback(() => {
    setChromeVisible(true);
  }, []);

  const labels = SPREAD_META.map((s) => s.label);
  const folios = SPREAD_META.map((s) => s.folio);

  /* Helper: assign a contentRef by spread index */
  const setContentRef = (idx: number) => (el: HTMLDivElement | null) => {
    contentRefs.current[idx] = el;
  };

  /* ---- theme class helper ---- */
  const themeClass = (theme: string) =>
    theme === 'ink'
      ? styles.pageInk
      : theme === 'split'
        ? styles.pageSplit
        : styles.pagePaper;

  return (
    <main className={styles.root}>
      <OpeningMask onOpen={handleMaskOpen} />

      <ChromeBar
        currentPage={currentPage}
        total={TOTAL_SPREADS}
        labels={labels}
        folios={folios}
        onNavigate={animateTo}
        visible={chromeVisible}
      />

      <div className={styles.book} ref={bookRef}>
        {/* ====== SPREAD 01 — COVER (Option E: Dramatic Scale Contrast) ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(0)}>
            <div className={styles.coverPage}>
              <header className={styles.coverMast}>
                <div className={styles.coverMastL}>
                  <span>Portfolio</span>
                  <span className={styles.coverMastDot} />
                  <span>Issue N&#x00BA; 02</span>
                </div>
                <div className={styles.coverMastTitle}>Surya Shakti</div>
                <div className={styles.coverMastR}>
                  <span>Apr 2026</span>
                  <span className={styles.coverMastDot} />
                  <span>Gurgaon &middot; IN</span>
                </div>
              </header>

              <section className={styles.coverHero}>
                <span className={styles.coverGlyph} aria-hidden="true">S</span>

                <div className={styles.coverContent}>
                  <div className={styles.coverLockup}>
                    <span className={styles.coverKicker}>Frontend Engineer &middot; 3+ years</span>
                    <h1 className={styles.coverName}>
                      Surya<em className={styles.coverNameEm}>Shakti.</em>
                    </h1>
                    <p className={styles.coverSell}>
                      I build <em>fast, scalable web apps</em> with React, Next.js and TypeScript — and I like shipping them early.
                    </p>
                  </div>

                  <figure className={styles.coverPhoto}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
                      alt="workspace"
                    />
                  </figure>
                </div>
              </section>

              <div className={styles.coverBelow}>
                <div className={styles.coverStats}>
                  <div className={styles.coverStat}>
                    <span className={styles.coverStatNum}>3+</span>
                    <span className={styles.coverStatLabel}>Years building for the web</span>
                  </div>
                  <div className={styles.coverStat}>
                    <span className={styles.coverStatNum}>50k+</span>
                    <span className={styles.coverStatLabel}>Active users served</span>
                  </div>
                  <div className={styles.coverStat}>
                    <span className={styles.coverStatNum}>60%</span>
                    <span className={styles.coverStatLabel}>Runtime reduction, hot route</span>
                  </div>
                  <div className={styles.coverStat}>
                    <span className={styles.coverStatNum}>20d</span>
                    <span className={styles.coverStatLabel}>AI platform shipped vs. 6-mo brief</span>
                  </div>
                </div>

                <aside className={styles.coverSells}>
                  <div className={styles.coverSellsItem}>
                    <b>Inside N&#x00BA; 02</b>
                    <p>Five shipped projects, two deep-dive articles, and a Q&amp;A — the full picture.</p>
                  </div>
                  <div className={styles.coverSellsItem}>
                    <b>The Numbers</b>
                    <p>60% faster runtime &middot; 50,000+ active users &middot; 5 production apps shipped.</p>
                  </div>
                  <div className={styles.coverSellsItem}>
                    <b>Feature</b>
                    <p>How I cut a hot chat route from 340ms to 136ms — and what I learned about performance as a product decision.</p>
                  </div>
                  <div className={styles.coverPull}>
                    <p className={styles.coverPullQuote}>&ldquo;I treat performance as a product decision, automated tests as a safety net worth writing, and small details as the things that make software feel good.&rdquo;</p>
                    <span className={styles.coverPullAttr}>&mdash; from the About spread, pp. 03</span>
                  </div>
                </aside>
              </div>

              <footer className={styles.coverFoot}>
                <div>React &middot; Next.js &middot; TypeScript</div>
                <div className={styles.coverPrice}>N&#x00BA; 02</div>
                <div className={styles.coverFootR}>turn the page &rarr;</div>
              </footer>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 02 — CONTENTS ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(1)}>
            <div className={styles.ixPage}>
              <header className={styles.ixMast}>
                <span>Surya Shakti &middot; Portfolio N&#x00BA; 02</span>
                <span>pp. 02 &middot; Index</span>
              </header>

              <div className={styles.ixGridHead}>
                <span>No.</span>
                <span>Title</span>
                <span>Type</span>
                <span>Page</span>
              </div>

              {[
                { section: 'Front Matter', items: [
                  { n: '01', t: 'Cover', type: 'Intro', pp: 'pp. 01', idx: 0 },
                  { n: '02', t: 'Contents', type: 'Index', pp: 'pp. 02', idx: 1 },
                  { n: '03', t: 'About Me', type: 'Profile', pp: 'pp. 03', idx: 2 },
                ]},
                { section: 'Projects', items: [
                  { n: '04', t: 'Sports AI Highlights', type: 'Project', pp: 'pp. 04', idx: 3 },
                  { n: '05', t: 'AI Studio for Creators', type: 'Project', pp: 'pp. 05', idx: 4 },
                  { n: '06', t: 'Dynamic Sports Chatbot', type: 'Project', pp: 'pp. 06', idx: 5 },
                  { n: '07', t: 'Epharma Marketplace', type: 'Project', pp: 'pp. 07', idx: 6 },
                ]},
                { section: 'Features', items: [
                  { n: '08', t: 'Skills · Specimen Sheet', type: 'Specimen', pp: 'pp. 08', idx: 7 },
                ]},
                { section: 'Back Matter', items: [
                  { n: '09', t: 'Q&A + Contact', type: 'Close', pp: 'pp. 09', idx: 8 },
                ]},
              ].map((group) => (
                <div key={group.section}>
                  <div className={styles.ixGridSection}><span /><span>{group.section}</span><span /><span /></div>
                  {group.items.map((item) => (
                    <div
                      key={item.idx}
                      className={styles.ixGridRow}
                      role="button"
                      tabIndex={0}
                      onClick={() => animateTo(item.idx)}
                      onKeyDown={(e) => { if (e.key === 'Enter') animateTo(item.idx); }}
                    >
                      <span className={styles.ixN}>{item.n}</span>
                      <span className={styles.ixT}>{item.t}</span>
                      <span className={styles.ixType}>{item.type}</span>
                      <span className={styles.ixPp}>{item.pp}</span>
                    </div>
                  ))}
                </div>
              ))}

              <aside className={styles.ixSig}>
                <p><b>Masthead.</b>Written, designed &amp; coded — Surya Shakti</p>
                <p><b>Type.</b>Playfair &middot; Space Grotesk &middot; JetBrains Mono</p>
                <p><b>Set and printed</b>— in the browser.</p>
              </aside>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 03 — ABOUT ME (Option H: Broadsheet Inversion) ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(2)}>
            <div className={styles.aboutPage}>
              <header className={styles.aboutHead}>
                <span className={styles.kicker}>&sect; 01 &middot; About Me</span>
                <span className={styles.kicker}>2 minute read &middot; pp. 03</span>
              </header>

              <div className={styles.aboutMast}>
                <span className={styles.aboutMastGhost} aria-hidden="true">S</span>
                <h2 className={styles.aboutMastName}>Surya <em>Shakti</em></h2>
                <div className={styles.aboutMastRule} />
                <div className={styles.aboutMastSub}>Frontend Engineer &middot; Gurgaon, India &middot; Issue N&#x00BA; 02 &middot; April 2026</div>
              </div>

              <div className={styles.aboutBroadsheet}>
                {/* Left column: dark — stats + tools */}
                <div className={styles.aboutColDarkL}>
                  <div className={styles.aboutZoneLabel}>I — The Numbers</div>
                  {[
                    { n: '3+', l: 'Years' },
                    { n: '50k+', l: 'Users' },
                    { n: '60%', l: 'Runtime cut' },
                    { n: '20d', l: 'Ship time' },
                    { n: '5+', l: 'Teams' },
                  ].map((s) => (
                    <div key={s.l} className={styles.aboutDarkStat}>
                      <span className={styles.aboutDarkStatNum}>{s.n}</span>
                      <span className={styles.aboutDarkStatLabel}>{s.l}</span>
                    </div>
                  ))}
                  <div className={styles.aboutZoneLabel} style={{ marginTop: 24 }}>II — The Stack</div>
                  <div className={styles.aboutDarkTools}>
                    {['React', 'Next.js', 'TypeScript'].map((t) => (
                      <span key={t} className={styles.aboutToolPri}>{t}</span>
                    ))}
                    {['Redux', 'Jotai', 'Tailwind', 'CSS Modules', 'Module Fed', 'Webpack', 'Vercel', 'Git', 'Jest'].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                {/* Center column: paper — bio + photos + pull quote */}
                <div className={styles.aboutColCenter}>
                  <div className={styles.aboutZoneLabel}>III — The Story</div>
                  <div className={styles.aboutBioCols}>
                    <p><span className={styles.aboutDrop}>I</span>&rsquo;m a Frontend Engineer based in Gurgaon, India, with three-plus years of experience shipping production web apps. I work in React, Next.js and TypeScript, and I care about two things: speed and clarity — both in the UI and in the code underneath.</p>
                    <p>Right now I&rsquo;m at <em>SpectatrAI,</em> where I led a Micro Frontend migration across 5+ teams, cut runtime on a hot AI route by <em>60%,</em> and shipped a full AI video-analysis platform in <em>20 days</em> against a six-month brief.</p>
                    <p>Before that, I built user-facing features for a sports platform serving <em>50,000+ users,</em> an AI resume builder that reached <em>5,000+ users,</em> and a multi-vendor pharmacy marketplace with lab tests and doctor bookings.</p>
                  </div>

                  <div className={styles.aboutCenterPhotos}>
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80" alt="code on screen" />
                      <figcaption><b>Fig. 01</b> Clean code, clear intentions</figcaption>
                    </figure>
                    <figure>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80" alt="team at work" />
                      <figcaption><b>Fig. 02</b> The workbench</figcaption>
                    </figure>
                  </div>

                  <div className={styles.aboutCenterPull}>
                    <blockquote>&ldquo;I treat performance as a product decision, automated tests as a safety net worth writing, and small details as the things that make software feel good.&rdquo;</blockquote>
                    <cite>— Surya Shakti</cite>
                  </div>

                  <div className={styles.aboutBioCols}>
                    <p>I start every feature by understanding the user&rsquo;s job. Then I profile the critical path, pick the simplest architecture that works, and ship incrementally — small PRs, continuous feedback, no big-bang deploys.</p>
                    <p>I care about accessibility, performance budgets, and leaving the codebase better than I found it. I&rsquo;m not precious about my code — I&rsquo;m precious about the user&rsquo;s experience.</p>
                  </div>
                </div>

                {/* Right column: dark — facts + principles */}
                <div className={styles.aboutColDarkR}>
                  <div className={styles.aboutZoneLabel}>IV — At a Glance</div>
                  <dl>
                    <dt>Role</dt><dd>Frontend Engineer</dd>
                    <dt>Location</dt><dd>Gurgaon, India</dd>
                    <dt>Experience</dt><dd>3+ years, shipping</dd>
                    <dt>Stack</dt><dd>React &middot; Next.js &middot; TypeScript</dd>
                    <dt>Currently</dt><dd>SpectatrAI</dd>
                    <dt>Open to</dt><dd>Senior FE roles &middot; remote / hybrid</dd>
                  </dl>
                  {[
                    { n: '01', h: 'Performance is a product decision', p: 'Every 100ms matters. I profile, measure, and ship fast.' },
                    { n: '02', h: 'Tests are a safety net', p: 'Ship with confidence. Catch regressions early.' },
                    { n: '03', h: 'Small details matter', p: 'The craft is in what most people never notice.' },
                  ].map((pr) => (
                    <div key={pr.n} className={styles.aboutPrinciple}>
                      <div className={styles.aboutPrincipleNum}>{pr.n}</div>
                      <h4>{pr.h}</h4>
                      <p>{pr.p}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mosaic band */}
              <div className={styles.aboutMosaic}>
                <figure className={styles.aboutMosaicImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" alt="typing" />
                  <figcaption><b>Fig. 03</b> Deep focus</figcaption>
                </figure>
                <div className={styles.aboutMosaicCard}>
                  <span className={styles.aboutMosaicCardNum}>04</span>
                  <h3>Ship incrementally</h3>
                  <p>Small PRs, continuous feedback, no big-bang deploys. Leave the codebase better than you found it.</p>
                </div>
                <div className={styles.aboutMosaicCardDark}>
                  <span className={styles.aboutMosaicCardNum}>05</span>
                  <h3>Understand the user&rsquo;s job</h3>
                  <p>Every feature starts with knowing what problem you&rsquo;re actually solving.</p>
                </div>
                <figure className={styles.aboutMosaicImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80" alt="laptop close" />
                  <figcaption><b>Fig. 04</b> Late nights</figcaption>
                </figure>
                <div className={styles.aboutMosaicCardDark}>
                  <span className={styles.aboutMosaicCardNum}>06</span>
                  <h3>Simplest architecture first</h3>
                  <p>Don&rsquo;t over-engineer. The best code is the code you didn&rsquo;t write.</p>
                </div>
                <figure className={styles.aboutMosaicImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=600&q=80" alt="pair programming" />
                  <figcaption><b>Fig. 05</b> Building together</figcaption>
                </figure>
                <figure className={styles.aboutMosaicImg}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" alt="portrait" />
                  <figcaption><b>Fig. 06</b> The engineer</figcaption>
                </figure>
                <div className={styles.aboutMosaicCard}>
                  <span className={styles.aboutMosaicCardNum}>07</span>
                  <h3>Accessibility is not optional</h3>
                  <p>Screen readers, keyboard nav, focus management. Everyone gets the same experience.</p>
                </div>
              </div>

              {/* Photo row */}
              <div className={styles.aboutPhotoRow}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80" alt="monitor" />
                  <figcaption><b>Fig. 07</b> Debugging at midnight</figcaption>
                </figure>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80" alt="workspace" />
                  <figcaption><b>Fig. 08</b> The shipping floor</figcaption>
                </figure>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80" alt="terminal" />
                  <figcaption><b>Fig. 09</b> Terminal &amp; coffee</figcaption>
                </figure>
              </div>

              {/* Dark facts bar */}
              <dl className={styles.aboutFactsBar}>
                <div className={styles.aboutFactCell}><dt>Role</dt><dd>Frontend Engineer</dd></div>
                <div className={styles.aboutFactCell}><dt>Location</dt><dd>Gurgaon, India</dd></div>
                <div className={styles.aboutFactCell}><dt>Experience</dt><dd>3+ years</dd></div>
                <div className={styles.aboutFactCell}><dt>Stack</dt><dd>React &middot; Next.js</dd></div>
                <div className={styles.aboutFactCell}><dt>Currently</dt><dd>SpectatrAI</dd></div>
                <div className={styles.aboutFactCell}><dt>Open to</dt><dd>Senior FE &middot; remote</dd></div>
              </dl>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 04 — PROJECT 01 CUSTOM (Spectatr AI) ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(3)}>
            <div className={styles.p1Page}>
              <header className={styles.p1Head}>
                <span className={styles.kicker}>&sect; 02 &middot; Project 01 &middot; sports &middot; ai &middot; live streams</span>
                <span className={styles.kicker}>pp. 04</span>
              </header>

              <div className={styles.p1Hero}>
                <div className={styles.p1HeroText}>
                  <div>
                    <span className={styles.p1HeroGhost} aria-hidden="true">01</span>
                    <span className={styles.kicker}>At SpectatrAI &middot; Sports &middot; AI</span>
                  </div>
                  <div>
                    <h2 className={styles.p1Hed}>Live-stream<br /><em>highlights,</em><br />made by AI.</h2>
                    <p className={styles.p1Sell}>I built the frontend for a sports platform that generates AI-powered highlights from live streams, manages media, and analyses video &amp; image content — serving over 50,000 active users.</p>
                  </div>
                  <dl className={styles.p1Facts}>
                    <dt>My role</dt><dd>Frontend Engineer &middot; owned the match and highlights UI end-to-end.</dd>
                    <dt>Stack</dt><dd>React &middot; TypeScript &middot; Vite &middot; Module Federation &middot; Jotai</dd>
                    <dt>What I shipped</dt><dd>Real-time sports content modules, AI-highlights player, shared component library.</dd>
                    <dt>Impact</dt><dd><em>50,000+ active users &middot; sub-200ms interactions</em></dd>
                  </dl>
                </div>
                <div className={styles.p1HeroPhoto}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1400&q=80" alt="football close-up" />
                  <div className={styles.p1Inset}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80" alt="stadium view" />
                    <span><b>Fig. 03</b> — Highlight timeline UI.</span>
                  </div>
                  <span className={styles.p1HeroCap}><b>Fig. 02</b> The live match view &middot; auto-generated highlight reel.</span>
                </div>
              </div>

              <div className={styles.p1Stats}>
                <div className={styles.p1Stat}><span className={styles.p1StatNum}>50k+</span><span className={styles.p1StatLabel}>Users</span></div>
                <div className={styles.p1Stat}><span className={styles.p1StatNum}>sub-200ms</span><span className={styles.p1StatLabel}>Interactions</span></div>
                <div className={styles.p1Stat}><span className={styles.p1StatNum}>&minus;40%</span><span className={styles.p1StatLabel}>Manual effort</span></div>
              </div>

              <figure className={styles.p1Bleed}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2000&q=80" alt="football match wide" />
                <figcaption><b>Fig. 04</b> Live match — the AI watches every frame</figcaption>
              </figure>

              <section className={styles.p1Arch}>
                <div className={styles.p1ArchTitle}>
                  <h2>Three apps, <em>one seamless experience.</em></h2>
                </div>
                <div className={styles.p1ArchVisual}>
                  <div className={styles.p1AvHost}>
                    <div><div className={styles.p1AvTag}>Host &middot; Shell</div><div className={styles.p1AvName}>Dashboard Shell</div></div>
                    <div className={styles.p1AvPills}><span>Auth</span><span>Router</span><span>Jotai</span><span>Theme</span><span>Analytics</span></div>
                  </div>
                  <div className={styles.p1AvConns}>
                    <div className={styles.p1AvConn}><span className={styles.p1AvDot} /></div>
                    <div className={styles.p1AvConn}><span className={styles.p1AvDot} style={{ animationDelay: '0.5s' }} /></div>
                    <div className={styles.p1AvConn}><span className={styles.p1AvDot} style={{ animationDelay: '1s' }} /></div>
                  </div>
                  <div className={styles.p1AvRemotes}>
                    <div className={styles.p1AvRemote}><div className={styles.p1AvTag}>Remote 1</div><div className={styles.p1AvName}>Stream Dash</div><div className={styles.p1AvDesc}>Pulse, Axis, Jordy AI, Media, Distribution</div><div className={styles.p1AvStat}>1,193 files &middot; 62 modules</div></div>
                    <div className={styles.p1AvRemote}><div className={styles.p1AvTag}>Remote 2</div><div className={styles.p1AvName}>Component Forge</div><div className={styles.p1AvDesc}>Shared Button, Input, AsyncImage, hooks</div><div className={styles.p1AvStat}>207 files &middot; Storybook</div></div>
                    <div className={styles.p1AvRemote}><div className={styles.p1AvTag}>Shared Layer</div><div className={styles.p1AvName}>Singletons</div><div className={styles.p1AvDesc}>React, Jotai, MUI, Emotion — loaded once</div><div className={styles.p1AvStat}>0 duplication</div></div>
                  </div>
                  <div className={styles.p1AvShared}>
                    <span className={styles.p1AvSharedLabel}>Shared</span>
                    <span>React 18</span><span>Jotai</span><span>MUI v5</span><span>Emotion</span><span>Router v7</span><span>PostHog</span>
                  </div>
                </div>
              </section>

              <section className={styles.p1Showcase}>
                <div className={styles.p1ShowRow}>
                  <figure className={styles.p1ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=900&q=80" alt="video editing" />
                    <figcaption><b>Fig. 05 — Pulse</b><span>AI highlights player with timeline markers</span></figcaption>
                  </figure>
                  <div className={styles.p1ShowText}><span className={styles.p1ShowTag}>Pulse &middot; Video Creation</span><h3>AI Highlights<br /><em>Player.</em></h3><p>HLS video player with AI-generated highlight markers on the timeline. Quality switching, social share flows, and playlist compilation — all hitting sub-200ms interactions.</p></div>
                </div>
                <div className={`${styles.p1ShowRow} ${styles.p1ShowRowRev}`}>
                  <figure className={styles.p1ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=900&q=80" alt="media gallery" />
                    <figcaption><b>Fig. 06 — Axis</b><span>AI-labeled media gallery with auto-tagging</span></figcaption>
                  </figure>
                  <div className={styles.p1ShowText}><span className={styles.p1ShowTag}>Axis &middot; Asset Management</span><h3>AI-Labeled<br /><em>Gallery.</em></h3><p>10,000+ asset gallery with ML-powered auto-tagging, metadata management, and cloud integrations — Google Drive, Dropbox, Google Photos.</p></div>
                </div>
                <div className={styles.p1ShowRow}>
                  <figure className={styles.p1ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80" alt="code on screen" />
                    <figcaption><b>Fig. 07 — Forge</b><span>Shared component library with Storybook</span></figcaption>
                  </figure>
                  <div className={styles.p1ShowText}><span className={styles.p1ShowTag}>Component Forge &middot; Design System</span><h3>Built once,<br /><em>shared everywhere.</em></h3><p>Shared primitives (Button, InputField, AsyncImage) with lazy loading, retry logic, WebP/AVIF optimization. Storybook documented, Vitest tested.</p></div>
                </div>
              </section>

              <section className={styles.p1Flow}>
                <div className={styles.p1FlowTitle}><h2>From live stream<br /><em>to highlight reel.</em></h2></div>
                <div className={styles.p1FlowPipe}>
                  {[
                    { icon: '▶', name: 'Ingest', detail: 'HLS live feed' },
                    { icon: '⚙', name: 'Analyze', detail: 'ML key moments' },
                    { icon: '✳', name: 'Annotate', detail: 'Timeline markers' },
                    { icon: '✎', name: 'Compile', detail: 'User selects & builds' },
                    { icon: '➔', name: 'Distribute', detail: 'Publish to platforms' },
                  ].map((stage, si) => (
                    <span key={si} style={{ display: 'contents' }}>
                      {si > 0 && (
                        <div className={styles.p1FlowArrow}>
                          <div className={styles.p1FlowArrowLine}>
                            <span className={styles.p1TravelDot} style={{ animationDelay: `${si * 0.4}s` }} />
                          </div>
                        </div>
                      )}
                      <div className={styles.p1FlowStage}>
                        <div className={styles.p1FlowIcon}>{stage.icon}</div>
                        <div className={styles.p1FlowStageName}>{stage.name}</div>
                        <div className={styles.p1FlowStageDetail}>{stage.detail}</div>
                      </div>
                    </span>
                  ))}
                </div>
              </section>

              <div className={styles.p1Mosaic}>
                {[
                  { src: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80', alt: 'football', cap: 'Match moments', fig: '09' },
                  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80', alt: 'team', cap: 'The engineering team', fig: '10', span: true },
                  { src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80', alt: 'laptop', cap: 'Late-night deploy', fig: '11' },
                  { src: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=600&q=80', alt: 'sports tech', cap: 'Real-time scoring', fig: '12' },
                  { src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80', alt: 'coding', cap: 'Debugging at midnight', fig: '13' },
                  { src: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=600&q=80', alt: 'goal', cap: 'The moment AI captures', fig: '14' },
                  { src: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80', alt: 'terminal', cap: 'Module Federation config', fig: '15' },
                ].map((img) => (
                  <figure key={img.fig} className={img.span ? styles.p1MosaicSpan : undefined}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} />
                    <figcaption><b>Fig. {img.fig}</b> {img.cap}</figcaption>
                  </figure>
                ))}
              </div>

              <div className={styles.p1BA}>
                <div className={styles.p1Before}>
                  <div className={styles.kicker}>Before — Monolith</div>
                  <h3>The <em>old world.</em></h3>
                  {[['Build time','8+ min'],['Deploy coupling','All teams'],['Merge conflicts / week','15+'],['Shared components','0'],['Team autonomy','None']].map(([l,v]) => (
                    <div key={l} className={styles.p1BAMetric}><span className={styles.p1BALabel}>{l}</span><span className={`${styles.p1BAVal} ${styles.p1BAValBad}`}>{v}</span></div>
                  ))}
                </div>
                <div className={styles.p1After}>
                  <div className={styles.kicker}>After — Micro-Frontends</div>
                  <h3>The <em>new world.</em></h3>
                  {[['Build time','<5s'],['Deploy coupling','Independent'],['Merge conflicts / week','~0'],['Shared components','10 federated'],['Team autonomy','Full']].map(([l,v]) => (
                    <div key={l} className={styles.p1BAMetric}><span className={styles.p1BALabel}>{l}</span><span className={`${styles.p1BAVal} ${styles.p1BAValGood}`}>{v}</span></div>
                  ))}
                </div>
              </div>

              <figure className={styles.p1ClosingPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80" alt="workspace" />
                <figcaption><b>Fig. 16</b> Where the shipping happens</figcaption>
              </figure>

              <dl className={styles.p1FactsStrip}>
                <div className={styles.p1Fact}><dt>My Role</dt><dd>Frontend Engineer &middot; led the MF migration</dd></div>
                <div className={styles.p1Fact}><dt>Stack</dt><dd>React &middot; TypeScript &middot; Vite &middot; Module Federation &middot; Jotai</dd></div>
                <div className={styles.p1Fact}><dt>What I Shipped</dt><dd>AI highlights player, asset gallery, shared components, deploy pipeline</dd></div>
                <div className={styles.p1Fact}><dt>Impact</dt><dd>50,000+ users &middot; sub-200ms &middot; 5 autonomous teams</dd></div>
              </dl>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 05 — PROJECT 02 CUSTOM (Spectatr Studio) ====== */}
        <article className={`${styles.leaf} ${styles.pageInk}`}>
          <div className={styles.pageContent} ref={setContentRef(4)}>
            <div className={styles.p2Page}>
              <header className={styles.p2Head}>
                <span className={styles.kicker}>&sect; 03 &middot; Project 02 &middot; creator tools &middot; ai editor</span>
                <span className={styles.kicker}>pp. 05</span>
              </header>

              <div className={styles.p2Hero}>
                <div className={styles.p2HeroText}>
                  <div>
                    <span className={styles.p2HeroGhost} aria-hidden="true">02</span>
                    <span className={styles.kicker}>At SpectatrAI &middot; Creator Tools</span>
                  </div>
                  <div>
                    <h2 className={styles.p2Hed}>An AI studio<br /><em>for creators —</em><br />one click to publish.</h2>
                    <p className={styles.p2Sell}>A full AI editor where creators add thumbnails, captions, topic-aware images, and apply their brand kit — then publish to YouTube, Instagram and Twitter in a single click.</p>
                  </div>
                  <dl className={styles.p2Facts}>
                    <dt>My role</dt><dd>Frontend Engineer &middot; owned the editor UX and publishing pipeline UI.</dd>
                    <dt>Stack</dt><dd>Next.js 16 &middot; React 19 &middot; TypeScript &middot; Tailwind &middot; Remotion &middot; Jotai</dd>
                    <dt>What I shipped</dt><dd>Timeline editor, agentic thumbnail generator, one-click multi-platform publish, brand kit system.</dd>
                    <dt>Impact</dt><dd><em>Raw footage to published post in under 5 minutes — across 5 platforms at once.</em></dd>
                  </dl>
                </div>
                <div className={styles.p2HeroPhoto}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1400&q=80" alt="social media platforms" />
                  <div className={styles.p2Inset}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1522125670776-3c7abb882bc2?auto=format&fit=crop&w=800&q=80" alt="publishing interface" />
                    <span><b>Fig. 05</b> — One-click cross-platform publish.</span>
                  </div>
                  <span className={styles.p2HeroCap}><b>Fig. 04</b> The studio canvas &middot; topic-aware thumbnail generation.</span>
                </div>
              </div>

              <div className={styles.p2Stats}>
                <div className={styles.p2Stat}><span className={styles.p2StatNum}>5</span><span className={styles.p2StatLabel}>Platforms</span></div>
                <div className={styles.p2Stat}><span className={styles.p2StatNum}>&lt;5 min</span><span className={styles.p2StatLabel}>Footage to published</span></div>
                <div className={styles.p2Stat}><span className={styles.p2StatNum}>5</span><span className={styles.p2StatLabel}>AI Generators</span></div>
                <div className={styles.p2Stat}><span className={styles.p2StatNum}>1-click</span><span className={styles.p2StatLabel}>Publish</span></div>
              </div>

              <figure className={styles.p2Bleed}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=2000&q=80" alt="video production" />
                <figcaption><b>Fig. 06</b> From raw footage to polished post — powered by AI</figcaption>
              </figure>

              <section className={styles.p2Pipeline}>
                <div className={styles.kicker} style={{ justifyContent: 'center' }}>How It Works</div>
                <h2>Upload to publish<br /><em>in five steps.</em></h2>
                <div className={styles.p2PipeFlow}>
                  {[
                    { n: '01', icon: '⬆', name: 'Upload', desc: 'Drop a video. AI extracts metadata, storyboard, and first-frame thumbnail.' },
                    { n: '02', icon: '⚙', name: 'AI Process', desc: 'Transcription, topic segmentation, Hindi romanization, shot detection.' },
                    { n: '03', icon: '✎', name: 'Edit', desc: 'Timeline editor with trim, text, images, captions, brand overlays, filters.' },
                    { n: '04', icon: '🎨', name: 'Generate', desc: 'AI thumbnails, AI captions, AI posts, stock images — all from one click.' },
                    { n: '05', icon: '➡', name: 'Publish', desc: 'One click to YouTube, Instagram, X, LinkedIn, Facebook. GPU-rendered export.' },
                  ].map((step, si) => (
                    <div key={step.n} className={styles.p2PipeStep}>
                      <span className={styles.p2PipeStepNum}>{step.n}</span>
                      <div className={styles.p2PipeStepIcon}>{step.icon}</div>
                      <div className={styles.p2PipeStepName}>{step.name}</div>
                      <div className={styles.p2PipeStepDesc}>{step.desc}</div>
                      {si < 4 && <div className={styles.p2PipeStepArrow} />}
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.p2Showcase}>
                <div className={styles.p2ShowRow}>
                  <figure className={styles.p2ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80" alt="video editing" />
                    <figcaption><b>Fig. 07 — Editor</b><span>Multi-track timeline with Remotion live preview</span></figcaption>
                  </figure>
                  <div className={styles.p2ShowText}><span className={styles.p2ShowTag}>Quick-Create &middot; Timeline Editor</span><h3>Multi-track<br /><em>timeline.</em></h3><p>Trim, split, add text overlays, image overlays, captions, branding — all on a Remotion-powered timeline with live preview. Undo/redo via checkpoint system.</p></div>
                </div>
                <div className={`${styles.p2ShowRow} ${styles.p2ShowRowRev}`}>
                  <figure className={styles.p2ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1611532736597-de2d4265fba3?auto=format&fit=crop&w=900&q=80" alt="AI thumbnails" />
                    <figcaption><b>Fig. 08 — Thumbnails</b><span>Agentic AI thumbnail generator with chat refinement</span></figcaption>
                  </figure>
                  <div className={styles.p2ShowText}><span className={styles.p2ShowTag}>AI Agent &middot; Gemini 2.5 Flash</span><h3>Agentic<br /><em>thumbnails.</em></h3><p>5 visual axes &times; 5 psychological hooks. The AI plans composition, generates 4 variants, scores quality, and iterates via chat.</p></div>
                </div>
                <div className={styles.p2ShowRow}>
                  <figure className={styles.p2ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=900&q=80" alt="publishing" />
                    <figcaption><b>Fig. 09 — Publish</b><span>One-click to 5 platforms with AI-generated metadata</span></figcaption>
                  </figure>
                  <div className={styles.p2ShowText}><span className={styles.p2ShowTag}>Publish &middot; Multi-Platform</span><h3>One click,<br /><em>five platforms.</em></h3><p>Select platforms, pick a tone (punchy, professional, casual, SEO, storytelling). AI generates titles, descriptions, hashtags per platform.</p></div>
                </div>
              </section>

              <section className={styles.p2AI}>
                <div className={styles.kicker} style={{ justifyContent: 'center' }}>The Five AI Generators</div>
                <h2>Content creation,<br /><em>automated.</em></h2>
                <div className={styles.p2AIGrid}>
                  {[
                    { n: '01', engine: 'Gemini 2.5 Flash', title: 'AI Thumbnails', desc: 'Content-aware, style profiles, chat refinement. 4 variants per generation, quality scored.', formats: ['16:9 YouTube', '9:16 Shorts', '1:1 Instagram'] },
                    { n: '02', engine: 'AWS Transcribe + Gemini', title: 'Transcription', desc: 'Full transcript with timestamps, topic segmentation, Hindi romanization. SRT/VTT export.', formats: ['SRT', 'VTT', 'Hindi', 'Topics'] },
                    { n: '03', engine: 'Gemini 2.5 Flash', title: 'AI Posts', desc: 'Platform-specific titles, descriptions, hashtags. 5 tones: punchy, professional, casual, SEO, storytelling.', formats: ['YouTube', 'Instagram', 'X Thread'] },
                  ].map((ai) => (
                    <div key={ai.n} className={styles.p2AICard}>
                      <span className={styles.p2AICardNum}>{ai.n}</span>
                      <span className={styles.p2AIEngine}>{ai.engine}</span>
                      <h3>{ai.title}</h3>
                      <p>{ai.desc}</p>
                      <div className={styles.p2AIFormats}>{ai.formats.map((f) => <span key={f}>{f}</span>)}</div>
                    </div>
                  ))}
                </div>
                <div className={`${styles.p2AIGrid} ${styles.p2AIGrid2}`}>
                  {[
                    { n: '04', engine: 'Gemini 2.5 Flash', title: 'Stock Images', desc: 'Topic-aware from transcript segments. 4 variants per prompt. Used as overlays in the timeline.', formats: ['Topic-Aware', '4 Variants'] },
                    { n: '05', engine: 'Transcript + Alignment', title: 'AI Captions', desc: 'Auto-aligned to video. 4 styles: Default, Bold, Minimal, Karaoke (word-by-word highlight).', formats: ['Default', 'Bold', 'Minimal', 'Karaoke'] },
                  ].map((ai) => (
                    <div key={ai.n} className={styles.p2AICard}>
                      <span className={styles.p2AICardNum}>{ai.n}</span>
                      <span className={styles.p2AIEngine}>{ai.engine}</span>
                      <h3>{ai.title}</h3>
                      <p>{ai.desc}</p>
                      <div className={styles.p2AIFormats}>{ai.formats.map((f) => <span key={f}>{f}</span>)}</div>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.p2Publish}>
                <div className={styles.kicker}>One-Click Publish</div>
                <h2>Five platforms, <em>one button.</em></h2>
                <div className={styles.p2PubGrid}>
                  {[
                    { icon: '▶', name: 'YouTube', desc: 'Upload + thumbnail + first comment', cls: styles.p2PubIconYT },
                    { icon: '📷', name: 'Instagram', desc: 'Reels via Graph API + caption', cls: styles.p2PubIconIG },
                    { icon: '✉', name: 'X / Twitter', desc: 'Video upload + thread via API v2', cls: styles.p2PubIconTW },
                    { icon: 'in', name: 'LinkedIn', desc: 'Share video + description', cls: styles.p2PubIconLI },
                    { icon: 'f', name: 'Facebook', desc: 'Reels upload + metrics', cls: styles.p2PubIconFB },
                  ].map((p) => (
                    <div key={p.name} className={styles.p2PubCard}>
                      <div className={`${styles.p2PubIcon} ${p.cls}`}>{p.icon}</div>
                      <div className={styles.p2PubName}>{p.name}</div>
                      <div className={styles.p2PubDesc}>{p.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              <div className={styles.p2Mosaic}>
                {[
                  { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80', alt: 'laptop', cap: 'Editor flow', fig: '11' },
                  { src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80', alt: 'coding', cap: 'Building the publishing pipeline', fig: '12', span: true },
                  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80', alt: 'team', cap: 'Shipping features', fig: '13' },
                  { src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80', alt: 'analytics', cap: 'Publish metrics', fig: '14' },
                  { src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80', alt: 'code', cap: 'Remotion timeline code', fig: '15' },
                  { src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80', alt: 'screen', cap: 'GPU rendering', fig: '16' },
                  { src: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=600&q=80', alt: 'social', cap: 'Social platforms', fig: '17' },
                ].map((img) => (
                  <figure key={img.fig} className={img.span ? styles.p2MosaicSpan : undefined}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} />
                    <figcaption><b>Fig. {img.fig}</b> {img.cap}</figcaption>
                  </figure>
                ))}
              </div>

              <div className={styles.p2Stack}>
                <div className={styles.p2StackArch}>
                  <div className={styles.kicker}>Architecture</div>
                  {[
                    ['Frontend', 'Next.js 16 · React 19 · Tailwind 4'],
                    ['State', 'React Query + Jotai'],
                    ['Editor', 'Remotion 4 (timeline preview)'],
                    ['API', 'Express 5 · Mongoose 9 · Zod 4'],
                    ['AI', 'Gemini 2.5 Flash · AWS Transcribe'],
                    ['Render', 'Modal T4 GPU · H.264 NVENC'],
                    ['Infra', 'AWS Lambda · S3 · CloudFront · Redis'],
                    ['Publish', 'YouTube · IG · X · LinkedIn · FB APIs'],
                  ].map(([layer, tech]) => (
                    <div key={layer} className={styles.p2ArchRow}><span className={styles.p2ArchLayer}>{layer}</span><span className={styles.p2ArchTech}>{tech}</span></div>
                  ))}
                </div>
                <div className={styles.p2StackTools}>
                  <div className={styles.kicker} style={{ width: '100%' }}>The Stack</div>
                  {['Next.js 16', 'React 19', 'TypeScript', 'Tailwind 4'].map((t) => (
                    <span key={t} className={styles.p2ToolPri}>{t}</span>
                  ))}
                  {['Remotion', 'Jotai', 'React Query', 'Radix UI', 'TipTap', 'Express 5', 'Mongoose 9', 'Zod 4', 'Socket.io', 'Gemini AI', 'AWS Lambda', 'Modal GPU', 'S3', 'CloudFront', 'Redis', 'Stripe'].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <figure className={styles.p2ClosingPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=2000&q=80" alt="laptop" />
                <figcaption><b>Fig. 18</b> Where the shipping happens</figcaption>
              </figure>

              <dl className={styles.p2FactsStrip}>
                <div className={styles.p2Fact}><dt>My Role</dt><dd>Frontend Engineer &middot; owned editor UX + publish pipeline</dd></div>
                <div className={styles.p2Fact}><dt>Stack</dt><dd>Next.js 16 &middot; React 19 &middot; TypeScript &middot; Remotion &middot; Tailwind</dd></div>
                <div className={styles.p2Fact}><dt>What I Shipped</dt><dd>Timeline editor, AI thumbnails, multi-platform publish, brand kit</dd></div>
                <div className={styles.p2Fact}><dt>Impact</dt><dd>Raw footage to published post in &lt;5 min across 5 platforms</dd></div>
              </dl>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 06 — PROJECT 03 CUSTOM (Jordy — Generative UI Chatbot) ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(5)}>
            <div className={styles.p3Page}>
              <header className={styles.p3Head}>
                <span className={styles.kicker}>&sect; 04 &middot; Project 03 &middot; chatbot &middot; 50 live widgets</span>
                <span className={styles.kicker}>pp. 06</span>
              </header>

              <div className={styles.p3Hero}>
                <div className={styles.p3HeroText}>
                  <div>
                    <span className={styles.p3HeroGhost} aria-hidden="true">03</span>
                    <span className={styles.kicker}>At SpectatrAI &middot; Chatbot &middot; Generative UI</span>
                  </div>
                  <div>
                    <h2 className={styles.p3Hed}>A chatbot that<br /><em>builds its own UI.</em></h2>
                    <p className={styles.p3Sell}>A hyper-personalised sports fan-engagement chatbot that renders 50+ kinds of widgets on the fly — Team-A-vs-Team-B cards, scorecards, player stats, fixture lists — each one chosen by the LLM based on the user&rsquo;s question.</p>
                  </div>
                  <dl className={styles.p3Facts}>
                    <dt>My role</dt><dd>Frontend Engineer &middot; designed the generative-UI system and optimised runtime.</dd>
                    <dt>Stack</dt><dd>Next.js 15 &middot; React 19 &middot; TypeScript &middot; Lit.js &middot; Jotai &middot; SSE streaming</dd>
                    <dt>What I shipped</dt><dd>Widget registry of 50+ components the LLM composes on the fly; streaming hydration; lazy-loaded widget bundles.</dd>
                    <dt>Impact</dt><dd><em>60% runtime improvement on the hot chat route &middot; all Core Web Vitals green.</em></dd>
                  </dl>
                </div>
                <div className={styles.p3HeroPhoto}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1400&q=80" alt="sports stadium atmosphere" />
                  <div className={styles.p3Inset}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80" alt="stadium scoreboard" />
                    <span><b>Fig. 07</b> — Team-A-vs-Team-B widget.</span>
                  </div>
                  <span className={styles.p3HeroCap}><b>Fig. 06</b> Chat with a scorecard widget rendered live in-stream.</span>
                </div>
              </div>

              <div className={styles.p3Stats}>
                <div className={styles.p3Stat}><span className={styles.p3StatNum}>50+</span><span className={styles.p3StatLabel}>Widget types</span></div>
                <div className={styles.p3Stat}><span className={styles.p3StatNum}>4</span><span className={styles.p3StatLabel}>Sports covered</span></div>
                <div className={styles.p3Stat}><span className={styles.p3StatNum}>&minus;60%</span><span className={styles.p3StatLabel}>Runtime</span></div>
                <div className={styles.p3Stat}><span className={styles.p3StatNum}>CWV</span><span className={styles.p3StatLabel}>All green</span></div>
              </div>

              <figure className={styles.p3Bleed}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=2000&q=80" alt="football match wide" />
                <figcaption><b>Fig. 08</b> The match — every stat becomes a widget</figcaption>
              </figure>

              {/* Widget showcase — dark */}
              <section className={styles.p3Widgets}>
                <div className={styles.kicker} style={{ justifyContent: 'center', color: 'var(--m-red)' }}>The Widget Library</div>
                <h2>50+ components,<br /><em>composed by AI.</em></h2>
                <div className={styles.p3WidgetGrid}>
                  {[
                    { icon: '📊', name: 'Scorecards', desc: 'Live scores, quarter-by-quarter' },
                    { icon: '⚔', name: 'Team vs Team', desc: 'Head-to-head comparison' },
                    { icon: '👤', name: 'Player Stats', desc: 'Per-90 metrics, detailed profiles' },
                    { icon: '📋', name: 'Standings', desc: 'League tables with filters' },
                    { icon: '🏆', name: 'Top Scorers', desc: 'Goal/point leaderboards' },
                    { icon: '📈', name: 'Trend Analysis', desc: 'Form and performance trends' },
                    { icon: '🎯', name: 'Betting Odds', desc: 'Match result, over/under' },
                    { icon: '📅', name: 'Fixtures', desc: 'Upcoming match schedules' },
                    { icon: '🔄', name: 'Transfers', desc: 'Player and team transfers' },
                    { icon: '🏈', name: 'Fantasy Draft', desc: 'Draft standings and evaluation' },
                    { icon: '💰', name: 'Trade Analyzer', desc: 'Fantasy trade evaluation' },
                    { icon: '⭐', name: 'Free Agents', desc: 'Available fantasy pickups' },
                  ].map((w) => (
                    <div key={w.name} className={styles.p3WidgetCard}>
                      <div className={styles.p3WidgetIcon}>{w.icon}</div>
                      <div className={styles.p3WidgetName}>{w.name}</div>
                      <div className={styles.p3WidgetDesc}>{w.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Sports coverage */}
              <div className={styles.p3Sports}>
                {[
                  { icon: '⚽', name: 'Soccer', count: '16 widgets', list: 'Player stats, team info, transfers, betting, trend analysis, top scorers' },
                  { icon: '🏈', name: 'NFL', count: '7 widgets', list: 'Standings, live scores, team/player summaries, rosters, comparisons' },
                  { icon: '🏆', name: 'Fantasy NFL', count: '10 widgets', list: 'Draft standings, evaluation, my players, trade analyzer, free agents' },
                  { icon: '🏏', name: 'Cricket', count: '5 widgets', list: 'Leaderboard, player info, player vs player, player vs team' },
                ].map((s, si) => (
                  <div key={s.name} className={styles.p3Sport}>
                    <span className={styles.p3SportNum}>{String(si + 1).padStart(2, '0')}</span>
                    <div className={styles.p3SportIcon}>{s.icon}</div>
                    <div className={styles.p3SportName}>{s.name}</div>
                    <div className={styles.p3SportCount}>{s.count}</div>
                    <div className={styles.p3SportList}>{s.list}</div>
                  </div>
                ))}
              </div>

              {/* Feature showcase */}
              <section className={styles.p3Showcase}>
                <div className={styles.p3ShowRow}>
                  <figure className={styles.p3ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80" alt="AI interface" />
                    <figcaption><b>Fig. 09 — Streaming</b><span>LLM streaming with progressive widget hydration</span></figcaption>
                  </figure>
                  <div className={styles.p3ShowText}><span className={styles.p3ShowTag}>Streaming &middot; SSE</span><h3>Progressive<br /><em>hydration.</em></h3><p>Responses stream via Server-Sent Events. Widgets appear progressively as the LLM decides which ones to render. Skeleton loaders fill in during streaming, replaced with real data as it arrives.</p></div>
                </div>
                <div className={`${styles.p3ShowRow} ${styles.p3ShowRowRev}`}>
                  <figure className={styles.p3ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80" alt="code" />
                    <figcaption><b>Fig. 10 — Lit.js</b><span>Web Components with React wrappers</span></figcaption>
                  </figure>
                  <div className={styles.p3ShowText}><span className={styles.p3ShowTag}>Architecture &middot; Lit.js + React</span><h3>Web Components,<br /><em>React wrappers.</em></h3><p>43 Lit.js web components with encapsulated styling. React wrappers provide theme mapping and JSX integration. Each widget is independently importable with zero cross-dependency.</p></div>
                </div>
                <div className={styles.p3ShowRow}>
                  <figure className={styles.p3ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=80" alt="sports tech" />
                    <figcaption><b>Fig. 11 — Registry</b><span>Widget factory with game-specific transformers</span></figcaption>
                  </figure>
                  <div className={styles.p3ShowText}><span className={styles.p3ShowTag}>Widget Factory &middot; Registry Pattern</span><h3>LLM says what,<br /><em>factory renders how.</em></h3><p>The LLM returns a widget_type and data payload. The WidgetFactory maps type → component via the registry, transforms data through game-specific utilities (Cricket, NFL, Soccer), and renders with the correct theme.</p></div>
                </div>
              </section>

              {/* Streaming flow — dark animated */}
              <section className={styles.p3Flow}>
                <div className={styles.kicker} style={{ justifyContent: 'center', color: 'var(--m-red)' }}>How It Works</div>
                <h2>From question<br /><em>to live widget.</em></h2>
                <div className={styles.p3FlowPipe}>
                  {[
                    { icon: '💬', name: 'Question', detail: 'User asks about a match' },
                    { icon: '🧠', name: 'LLM Reasoning', detail: 'Tool-call selects widgets' },
                    { icon: '📡', name: 'SSE Stream', detail: 'Data chunks flow' },
                    { icon: '🏭', name: 'Widget Factory', detail: 'Registry maps type → component' },
                    { icon: '✨', name: 'Live Widget', detail: 'Rendered in the chat' },
                  ].map((stage, si) => (
                    <span key={si} style={{ display: 'contents' }}>
                      {si > 0 && (
                        <div className={styles.p3FlowArrow}>
                          <div className={styles.p3FlowArrowLine}>
                            <span className={styles.p3TravelDot} style={{ animationDelay: `${si * 0.4}s` }} />
                          </div>
                        </div>
                      )}
                      <div className={styles.p3FlowStage}>
                        <div className={styles.p3FlowIcon}>{stage.icon}</div>
                        <div className={styles.p3FlowName}>{stage.name}</div>
                        <div className={styles.p3FlowDetail}>{stage.detail}</div>
                      </div>
                    </span>
                  ))}
                </div>
              </section>

              {/* Mosaic */}
              <div className={styles.p3Mosaic}>
                {[
                  { src: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80', alt: 'football', cap: 'Match moments', fig: '12' },
                  { src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80', alt: 'team', cap: 'Engineering the widget system', fig: '13', span: true },
                  { src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80', alt: 'laptop', cap: 'Widget registry code', fig: '14' },
                  { src: 'https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=600&q=80', alt: 'goal', cap: 'Real-time stats', fig: '15' },
                  { src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80', alt: 'coding', cap: 'Lit.js components', fig: '16' },
                  { src: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=600&q=80', alt: 'sports', cap: 'Fantasy draft', fig: '17' },
                  { src: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=600&q=80', alt: 'terminal', cap: 'SSE streaming', fig: '18' },
                ].map((img) => (
                  <figure key={img.fig} className={img.span ? styles.p3MosaicSpan : undefined}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} />
                    <figcaption><b>Fig. {img.fig}</b> {img.cap}</figcaption>
                  </figure>
                ))}
              </div>

              <figure className={styles.p3ClosingPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80" alt="workspace" />
                <figcaption><b>Fig. 19</b> Where the shipping happens</figcaption>
              </figure>

              <dl className={styles.p3FactsStrip}>
                <div className={styles.p3Fact}><dt>My Role</dt><dd>Frontend Engineer &middot; generative-UI system + runtime optimization</dd></div>
                <div className={styles.p3Fact}><dt>Stack</dt><dd>Next.js 15 &middot; React 19 &middot; Lit.js &middot; TypeScript &middot; Jotai &middot; SSE</dd></div>
                <div className={styles.p3Fact}><dt>What I Shipped</dt><dd>50+ widget registry, streaming hydration, 43 Lit.js components</dd></div>
                <div className={styles.p3Fact}><dt>Impact</dt><dd>60% runtime improvement &middot; Core Web Vitals all green</dd></div>
              </dl>
            </div>
          </div>
        </article>

        {/* ====== SPREAD 07 — PROJECT 04 CUSTOM (VitMeds — Epharma Marketplace) ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(6)}>
            <div className={styles.p4Page}>
              <header className={styles.p4Head}>
                <span className={styles.kicker}>&sect; 05 &middot; Project 04 &middot; healthtech &middot; multi-vendor &middot; telehealth</span>
                <span className={styles.kicker}>pp. 07</span>
              </header>

              <div className={styles.p4Hero}>
                <div className={styles.p4HeroText}>
                  <div>
                    <span className={styles.p4HeroGhost} aria-hidden="true">04</span>
                    <span className={styles.kicker}>At Braynix AI &middot; HealthTech</span>
                  </div>
                  <div>
                    <h2 className={styles.p4Hed}>Medicine, lab tests, doctors —<br /><em>one app.</em></h2>
                    <p className={styles.p4Sell}>A multi-vendor e-pharmacy marketplace with lab-test booking and doctor tele-consultation flows — processing live payments and video consults from day one.</p>
                  </div>
                  <dl className={styles.p4Facts}>
                    <dt>My role</dt><dd>Full-stack engineer &middot; built both the storefront and the consult flow.</dd>
                    <dt>Stack</dt><dd>React &middot; Node.js &middot; MongoDB &middot; REST APIs &middot; Razorpay</dd>
                    <dt>What I shipped</dt><dd>End-to-end medicine purchase, lab-test booking with slot calendars, video-consult bookings with doctor profiles.</dd>
                    <dt>Impact</dt><dd><em>Live production platform handling real transactions and consult bookings.</em></dd>
                  </dl>
                </div>
                <div className={styles.p4HeroPhoto}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1400&q=80" alt="medicine and pharmacy" />
                  <div className={styles.p4Inset}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80" alt="doctor consultation" />
                    <span><b>Fig. 09</b> — Doctor tele-consultation flow.</span>
                  </div>
                  <span className={styles.p4HeroCap}><b>Fig. 08</b> The pharmacy marketplace &middot; multi-vendor listings.</span>
                </div>
              </div>

              <div className={styles.p4Stats}>
                <div className={styles.p4Stat}><span className={styles.p4StatNum}>6</span><span className={styles.p4StatLabel}>Panels built</span></div>
                <div className={styles.p4Stat}><span className={styles.p4StatNum}>100+</span><span className={styles.p4StatLabel}>Features</span></div>
                <div className={styles.p4Stat}><span className={styles.p4StatNum}>multi-vendor</span><span className={styles.p4StatLabel}>Architecture</span></div>
                <div className={styles.p4Stat}><span className={styles.p4StatNum}>live</span><span className={styles.p4StatLabel}>Payments</span></div>
              </div>

              <figure className={styles.p4Bleed}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=2000&q=80" alt="pharmacy shelves" />
                <figcaption><b>Fig. 10</b> Multi-vendor marketplace — medicines, labs, doctors in one platform</figcaption>
              </figure>

              {/* 6 Panels showcase — dark */}
              <section className={styles.p4Widgets}>
                <div className={styles.kicker} style={{ justifyContent: 'center', color: 'var(--m-red)' }}>The Platform</div>
                <h2>Six panels,<br /><em>one ecosystem.</em></h2>
                <div className={styles.p4WidgetGrid}>
                  {[
                    { icon: '👤', name: 'User Panel', desc: '17 features · search, order, subscribe, wallet' },
                    { icon: '💊', name: 'Pharmacy Vendor', desc: '17 features · inventory, orders, analytics' },
                    { icon: '🔬', name: 'Diagnostic Center', desc: '13 features · tests, reports, sample tracking' },
                    { icon: '⚕', name: 'Doctor Panel', desc: '18 features · consults, prescriptions, video calls' },
                    { icon: '🚚', name: 'Delivery Agent', desc: '9 features · GPS tracking, orders, support' },
                    { icon: '🛡', name: 'Admin Panel', desc: '27 features · vendors, products, analytics' },
                  ].map((w) => (
                    <div key={w.name} className={styles.p4WidgetCard}>
                      <div className={styles.p4WidgetIcon}>{w.icon}</div>
                      <div className={styles.p4WidgetName}>{w.name}</div>
                      <div className={styles.p4WidgetDesc}>{w.desc}</div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Key user journeys */}
              <div className={styles.p4Sports}>
                {[
                  { icon: '💊', name: 'Buy Medicine', count: 'User → Vendor → Delivery', list: 'Search with alternatives, prescription upload, subscription orders, live GPS tracking, Razorpay payments' },
                  { icon: '🔬', name: 'Book Lab Test', count: 'User → Diagnostic Center', list: 'Test packages, slot calendars, sample pickup, digital reports, offer bundles' },
                  { icon: '👨‍⚕️', name: 'Consult Doctor', count: 'User → Doctor', list: 'Video/audio calls, appointment scheduling, digital prescriptions, case history, home visits' },
                  { icon: '📊', name: 'Admin Manages All', count: 'Admin → All Stakeholders', list: 'Vendor verification (PAN/Aadhaar), product approval, refunds, analytics dashboards, coupon engine' },
                ].map((s, si) => (
                  <div key={s.name} className={styles.p4Sport}>
                    <span className={styles.p4SportNum}>{String(si + 1).padStart(2, '0')}</span>
                    <div className={styles.p4SportIcon}>{s.icon}</div>
                    <div className={styles.p4SportName}>{s.name}</div>
                    <div className={styles.p4SportCount}>{s.count}</div>
                    <div className={styles.p4SportList}>{s.list}</div>
                  </div>
                ))}
              </div>

              {/* Feature showcase */}
              <section className={styles.p4Showcase}>
                <div className={styles.p4ShowRow}>
                  <figure className={styles.p4ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80" alt="medicine bottles" />
                    <figcaption><b>Fig. 11 — Storefront</b><span>Multi-vendor medicine marketplace with smart search</span></figcaption>
                  </figure>
                  <div className={styles.p4ShowText}><span className={styles.p4ShowTag}>User Panel &middot; 17 Features</span><h3>Smart medicine<br /><em>search.</em></h3><p>Recommendation engine suggests alternatives with similar composition. Prescription upload for Rx medicines. Subscription-based automatic reordering. Multilingual content in all Indian languages.</p></div>
                </div>
                <div className={`${styles.p4ShowRow} ${styles.p4ShowRowRev}`}>
                  <figure className={styles.p4ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80" alt="doctor with stethoscope" />
                    <figcaption><b>Fig. 12 — Telehealth</b><span>Video/audio consultations with scheduling and prescriptions</span></figcaption>
                  </figure>
                  <div className={styles.p4ShowText}><span className={styles.p4ShowTag}>Doctor Panel &middot; 18 Features</span><h3>Tele-consultation<br /><em>end-to-end.</em></h3><p>Video and audio calling with defined consultation rates. Appointment scheduling, digital prescriptions, patient health records, case history, clinical analytics dashboard. Home visit requests.</p></div>
                </div>
                <div className={styles.p4ShowRow}>
                  <figure className={styles.p4ShowImg}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80" alt="lab test" />
                    <figcaption><b>Fig. 13 — Diagnostics</b><span>Lab test booking with sample pickup and digital reports</span></figcaption>
                  </figure>
                  <div className={styles.p4ShowText}><span className={styles.p4ShowTag}>Diagnostic Center &middot; 13 Features</span><h3>Lab tests,<br /><em>booked online.</em></h3><p>Test packages with offer bundles. Order management with live sample tracking. Customer chat for test queries. Digital reports and invoicing. Analytics dashboard for patient volume and revenue.</p></div>
                </div>
              </section>

              {/* Order flow — dark animated */}
              <section className={styles.p4Flow}>
                <div className={styles.kicker} style={{ justifyContent: 'center', color: 'var(--m-red)' }}>How It Works</div>
                <h2>From prescription<br /><em>to doorstep.</em></h2>
                <div className={styles.p4FlowPipe}>
                  {[
                    { icon: '📋', name: 'Upload Rx', detail: 'Prescription or text' },
                    { icon: '🔍', name: 'Smart Search', detail: 'Alternatives suggested' },
                    { icon: '🛒', name: 'Cart + Pay', detail: 'Razorpay checkout' },
                    { icon: '📦', name: 'Vendor Ships', detail: 'Accept & dispatch' },
                    { icon: '🚚', name: 'GPS Delivery', detail: 'Live tracking' },
                  ].map((stage, si) => (
                    <span key={si} style={{ display: 'contents' }}>
                      {si > 0 && (
                        <div className={styles.p4FlowArrow}>
                          <div className={styles.p4FlowArrowLine}>
                            <span className={styles.p4TravelDot} style={{ animationDelay: `${si * 0.4}s` }} />
                          </div>
                        </div>
                      )}
                      <div className={styles.p4FlowStage}>
                        <div className={styles.p4FlowIcon}>{stage.icon}</div>
                        <div className={styles.p4FlowName}>{stage.name}</div>
                        <div className={styles.p4FlowDetail}>{stage.detail}</div>
                      </div>
                    </span>
                  ))}
                </div>
              </section>

              {/* Mosaic */}
              <div className={styles.p4Mosaic}>
                {[
                  { src: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80', alt: 'pills', cap: 'Medicine catalog', fig: '14' },
                  { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80', alt: 'doctor', cap: 'Building the consultation flow', fig: '15', span: true },
                  { src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80', alt: 'lab', cap: 'Lab test integration', fig: '16' },
                  { src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=80', alt: 'payment', cap: 'Razorpay integration', fig: '17' },
                  { src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80', alt: 'coding', cap: 'Full-stack development', fig: '18' },
                  { src: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&w=600&q=80', alt: 'delivery', cap: 'GPS delivery tracking', fig: '19' },
                  { src: 'https://images.unsplash.com/photo-1576671081837-49000212a370?auto=format&fit=crop&w=600&q=80', alt: 'health', cap: 'Patient health records', fig: '20' },
                ].map((img) => (
                  <figure key={img.fig} className={img.span ? styles.p4MosaicSpan : undefined}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.src} alt={img.alt} />
                    <figcaption><b>Fig. {img.fig}</b> {img.cap}</figcaption>
                  </figure>
                ))}
              </div>

              <figure className={styles.p4ClosingPhoto}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80" alt="workspace" />
                <figcaption><b>Fig. 21</b> Where the shipping happens</figcaption>
              </figure>

              <dl className={styles.p4FactsStrip}>
                <div className={styles.p4Fact}><dt>My Role</dt><dd>Full-stack engineer &middot; storefront + consult flow</dd></div>
                <div className={styles.p4Fact}><dt>Stack</dt><dd>React &middot; Node.js &middot; MongoDB &middot; Razorpay &middot; REST APIs</dd></div>
                <div className={styles.p4Fact}><dt>What I Shipped</dt><dd>6 panels, 100+ features, live payments, video consults</dd></div>
                <div className={styles.p4Fact}><dt>Impact</dt><dd>Live production &middot; real transactions &middot; multi-vendor</dd></div>
              </dl>
            </div>
          </div>
        </article>

        {/* Project 5 hidden for now */}

        {/* ====== SPREAD 08 — SKILLS ====== */}
        <article className={`${styles.leaf} ${styles.pagePaper}`}>
          <div className={styles.pageContent} ref={setContentRef(7)}>
            <div className={styles.skillsPage}>
              <header className={styles.skillsMast}>
                <span>&sect; 07 &middot; Skills</span>
                <span>—</span>
                <span><b>Specimen Sheet N&#x00BA; 09</b></span>
                <span>pp. 09</span>
              </header>

              <div className={styles.skillsSubhead}>
                <h2 className={styles.skillsHed}>The <em>stack,</em><br />set in type.</h2>
                <p className={styles.skillsDek}>
                  A specimen sheet — each skill set in a weight, size, and treatment that reflects how I use it.
                </p>
              </div>

              <section className={styles.skillsSheet}>
                {SKILLS.map((cat) => (
                  <div key={cat.num} className={styles.spec}>
                    <div className={styles.specNum}>{cat.num}</div>
                    <div className={styles.specMeta}>
                      <b>{cat.title}</b>
                      <span>{cat.subtitle}</span>
                    </div>
                    <div className={styles.specLine}>
                      {cat.skills.map((sk) => (
                        <span key={sk.name} className={SKILL_STYLE_MAP[sk.style] ?? ''}>
                          {sk.name}
                          {sk.small && <small>{sk.small}</small>}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </section>

              <div className={styles.skillsMark} aria-hidden="true">
                S &middot; S
                <span>Specimen Sheet &middot; N&#x00BA; 09</span>
              </div>

              <footer className={styles.skillsFoot}>
                <span>set &middot; printed &middot; in the browser</span>
                <span className={styles.featBar} />
                <span>pp. 09 &middot; Skills</span>
              </footer>
            </div>
          </div>
        </article>

        {/* Articles 1 & 2 hidden for now */}

        {/* ====== SPREAD 09 — Q&A + CONTACT ====== */}
        <article className={`${styles.leaf} ${styles.pageSplit}`}>
          <div className={styles.pageContent} ref={setContentRef(8)}>
            <div className={styles.closePage}>
              {/* Dark left — Q&A */}
              <div className={styles.closeDark}>
                <header className={styles.closeMast}>
                  <span className={`${styles.kicker} ${styles.kickerLight}`}>&sect; 10 &middot; Q&amp;A</span>
                  <span className={`${styles.kicker} ${styles.kickerLight}`}>six questions &middot; no filler</span>
                </header>

                <h2 className={styles.closeHed}>A quick <em>Q&amp;A</em><br />with me.</h2>

                <dl className={styles.closeQa}>
                  <div>
                    <dt>What do you optimise for?</dt>
                    <dd>Time-to-ship that doesn&rsquo;t mortgage the future. If release two is slower than release one, release one was theatre.</dd>
                  </div>
                  <div>
                    <dt>Hardest part of the job?</dt>
                    <dd>Saying no to good ideas. Every feature is a good idea to the person who thought of it.</dd>
                  </div>
                  <div>
                    <dt>Favourite tool?</dt>
                    <dd>The Chrome performance panel. Closely followed by a blank calendar and three quiet hours.</dd>
                  </div>
                  <div>
                    <dt>A lesson earned the hard way?</dt>
                    <dd>Performance is a product decision — file it under positioning, not maintenance.</dd>
                  </div>
                  <div>
                    <dt>How do you work in a team?</dt>
                    <dd>Short PRs, written context, and testing the critical path before it&rsquo;s critical.</dd>
                  </div>
                  <div>
                    <dt>What&rsquo;s next?</dt>
                    <dd>A senior frontend role on a team that treats shipping as a craft.</dd>
                  </div>
                </dl>
              </div>

              {/* Light right — Contact */}
              <div className={styles.closeLight}>
                <header className={`${styles.closeMast} ${styles.closeMastInk}`}>
                  <span className={styles.kicker}>&sect; 11 &middot; Contact</span>
                  <span className={styles.kicker}>replies &lt; 24h</span>
                </header>

                <h3 className={styles.closeCloser}>
                  Let&rsquo;s build something <em>insanely fast.</em>
                </h3>
                <p className={styles.closeSub}>
                  Open to senior frontend roles &middot; remote or hybrid. If my work fits your team, I&rsquo;d love to hear from you.
                </p>

                <ul className={styles.closeLinks}>
                  <li>
                    <a href="mailto:suryashakti.dev@gmail.com">
                      <span>Email</span><b>suryashakti.dev@gmail.com</b>
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com/in/suryashakti" target="_blank" rel="noreferrer">
                      <span>LinkedIn</span><b>linkedin.com/in/suryashakti</b>
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/suryashakti" target="_blank" rel="noreferrer">
                      <span>GitHub</span><b>github.com/suryashakti</b>
                    </a>
                  </li>
                  <li>
                    <a href="/resume.pdf" download="Surya-Shakti-Resume.pdf">
                      <span>R&#x00E9;sum&#x00E9; &middot; PDF</span><b>&darr; Surya-Shakti-Resume.pdf</b>
                    </a>
                  </li>
                </ul>

                <div className={styles.closeEnd}>
                  <span>— end of issue —</span>
                  <Link href="/loader?to=terminal" className={styles.closeBack}>
                    return to terminal &#x21ba;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}

/* ---- article body renderer ---- */
function renderArticleBody(art: (typeof ARTICLES)[number]): string {
  // Build the body HTML with proper CSS module class names
  // The bodyHtml from data uses vanilla class names — we map them to module classes
  let html = '';

  // Drop cap paragraph
  html += `<p><span class="${styles.dropCap}">${art.dropLetter}</span>`;

  // Extract the first paragraph content after the drop cap span
  const bodyMatch = art.bodyHtml.match(/<p class="dropcap"><span class="drop">[A-Z]<\/span>([\s\S]*?)<\/p>/);
  if (bodyMatch) {
    html += `${bodyMatch[1]}</p>`;
  }

  // Pull quote
  html += `<p class="${styles.pullQuote}">${art.pullQuote}</p>`;

  // Remaining paragraphs (skip dropcap and pullquote)
  const remainingParagraphs = art.bodyHtml
    .replace(/<p class="dropcap">[\s\S]*?<\/p>/, '')
    .replace(/<p class="pullquote">[\s\S]*?<\/p>/, '');

  html += remainingParagraphs;

  // Signature
  html += `<p class="${styles.artSig}">${art.signature}</p>`;

  return html;
}
