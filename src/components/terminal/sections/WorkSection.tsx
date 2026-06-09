import styles from './WorkSection.module.css';

export function WorkSection() {
  return (
    <section className={styles.section} id="work" data-crumb="work">
      {/* Header */}
      <div className={`${styles.head} reveal`}>
        <div className={styles.meta}>
          <span className={styles.metaLabel}>Section</span>
          <span className={styles.metaValue}>&sect; 02</span>
          <span className={styles.metaLabel}>File</span>
          <span className={styles.metaValue}>work.md</span>
          <span className={styles.metaLabel}>Entries</span>
          <span className={styles.metaValue}>04</span>
        </div>
        <div>
          <h2 className={styles.title}>
            <small className={styles.titlePrefix}>$ ls -lh work/</small>
            Four artefacts, measured{' '}
            <span className={styles.titleSerif}>in shipping</span>.
          </h2>
          <p className={styles.dek}>
            I pick problems where the path is unclear and the clock is loud.
            These are the ones where the numbers moved.
          </p>
        </div>
      </div>

      {/* Case 01 — AI video platform */}
      <article className={`${styles.caseCard} reveal`}>
        <div className={styles.caseNum}>
          CASE FILE
          <b className={styles.caseNumBig}>01</b>
        </div>
        <div className={styles.caseBody}>
          <h3 className={styles.caseTitle}>
            AI video &amp; image analysis platform, shipped in 20 days.
          </h3>
          <div className={styles.caseTags}>
            <span className={styles.caseTag}>Next.js</span>
            <span className={styles.caseTag}>TypeScript</span>
            <span className={styles.caseTag}>LLM</span>
            <span className={styles.caseTag}>AI-assisted dev</span>
            <span className={styles.caseTag}>SpectatrAI</span>
          </div>
          <div className={styles.caseGrid}>
            <div>
              <h5 className={styles.caseColH5}>Problem</h5>
              <p className={styles.caseColP}>
                Scoped at 6 months for a launch window that would close in one.
                Needed automated metadata extraction, full-text video search,
                and social-media insight analysis — from zero.
              </p>
            </div>
            <div>
              <h5 className={styles.caseColH5}>Approach</h5>
              <p className={styles.caseColP}>
                Treated the AI workflow as a design material. Streaming pipeline
                with lazy-hydrated transcripts. Generative UI that composes
                itself from tool outputs. Used the LLM as a pairing partner for
                scaffolding, tests, and refactors.
              </p>
            </div>
          </div>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                20<span className={styles.metricUnit}>days</span>
              </div>
              <div className={styles.metricLabel}>Time to production</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                9<span className={styles.metricUnit}>&times;</span>
              </div>
              <div className={styles.metricLabel}>Scope compression</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                0 &rarr; 100<span className={styles.metricUnit}>%</span>
              </div>
              <div className={styles.metricLabel}>Feature coverage</div>
            </div>
          </div>
          <div className={styles.caseVisual}>
            <svg viewBox="0 0 640 120" width="100%" height="120">
              <g fontFamily="var(--font-mono)" fontSize="10">
                <text x="0" y="14" fill="#8E9199">
                  ORIGINAL &middot; 180 days
                </text>
                <text x="0" y="86" fill="#9ECE6A">
                  SHIPPED &middot; 20 days
                </text>
              </g>
              <g>
                <rect
                  x="0"
                  y="22"
                  width="600"
                  height="10"
                  rx="2"
                  fill="rgba(255,158,100,0.18)"
                />
                <rect
                  x="0"
                  y="22"
                  width="600"
                  height="10"
                  rx="2"
                  fill="none"
                  stroke="rgba(255,158,100,0.4)"
                />
              </g>
              <g>
                <rect
                  x="0"
                  y="94"
                  width="600"
                  height="10"
                  rx="2"
                  fill="rgba(158,206,106,0.12)"
                />
                <rect
                  x="0"
                  y="94"
                  width="67"
                  height="10"
                  rx="2"
                  fill="#9ECE6A"
                />
              </g>
              <g fontFamily="var(--font-mono)" fontSize="10" fill="#5C5F66">
                <text x="605" y="32">
                  6 mo
                </text>
                <text x="75" y="104" fill="#9ECE6A">
                  20d
                </text>
              </g>
            </svg>
          </div>
        </div>
      </article>

      {/* Case 02 — 60% perf */}
      <article className={`${styles.caseCard} reveal`}>
        <div className={styles.caseNum}>
          CASE FILE
          <b className={styles.caseNumBig}>02</b>
        </div>
        <div className={styles.caseBody}>
          <h3 className={styles.caseTitle}>
            Performance rescue: 60% runtime improvement on a hot AI route.
          </h3>
          <div className={styles.caseTags}>
            <span className={styles.caseTag}>Core Web Vitals</span>
            <span className={styles.caseTag}>Profiling</span>
            <span className={styles.caseTag}>Code-splitting</span>
            <span className={styles.caseTag}>SLA</span>
          </div>
          <div className={styles.caseGrid}>
            <div>
              <h5 className={styles.caseColH5}>Problem</h5>
              <p className={styles.caseColP}>
                A hyper-personalised AI chatbot was blowing its SLA. Scripting
                time at <span className={styles.caseColInk}>340ms</span> per
                turn; LCP regressed past budget; every new message deepened the
                main-thread backlog.
              </p>
            </div>
            <div>
              <h5 className={styles.caseColH5}>Approach</h5>
              <p className={styles.caseColP}>
                Profiled the flamegraph end-to-end. Route-split the heavy
                conversation graph. Moved streaming parsers off-main-thread.
                Memoised the message tree with stable keys. Swapped Redux
                selectors for Jotai atoms where state locality existed.
              </p>
            </div>
          </div>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                60<span className={styles.metricUnit}>%</span>
              </div>
              <div className={styles.metricLabel}>Faster runtime</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                340&rarr;136<span className={styles.metricUnit}>ms</span>
              </div>
              <div className={styles.metricLabel}>Scripting time</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>All green</div>
              <div className={styles.metricLabel}>Core Web Vitals</div>
            </div>
          </div>
          <div className={styles.caseVisual}>
            <svg viewBox="0 0 640 120" width="100%" height="120">
              <g fontFamily="var(--font-mono)" fontSize="10">
                <text x="0" y="14" fill="#FF9E64">
                  BEFORE &middot; 340ms
                </text>
                <text x="0" y="86" fill="#9ECE6A">
                  AFTER &middot; 136ms
                </text>
              </g>
              <rect
                x="0"
                y="22"
                width="500"
                height="10"
                rx="2"
                fill="rgba(255,158,100,0.45)"
              />
              <rect
                x="0"
                y="94"
                width="200"
                height="10"
                rx="2"
                fill="#9ECE6A"
              />
              <text
                x="505"
                y="32"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#FF9E64"
              >
                340ms
              </text>
              <text
                x="205"
                y="104"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill="#9ECE6A"
              >
                136ms &middot; &minus;60%
              </text>
            </svg>
          </div>
        </div>
      </article>

      {/* Pull quote */}
      <blockquote className={`${styles.quote} reveal`}>
        <p className={styles.quoteText}>
          &ldquo;Performance is{' '}
          <em className={styles.quoteEm}>a product decision</em>, not a
          clean-up ticket. Budgets before features. Flamegraphs before
          assumptions.&rdquo;
        </p>
        <div className={styles.quoteCite}>— from the engineering notebook</div>
      </blockquote>

      {/* Case 03 — Module federation */}
      <article className={`${styles.caseCard} reveal`}>
        <div className={styles.caseNum}>
          CASE FILE
          <b className={styles.caseNumBig}>03</b>
        </div>
        <div className={styles.caseBody}>
          <h3 className={styles.caseTitle}>
            Module Federation at enterprise scale — five teams, one shell.
          </h3>
          <div className={styles.caseTags}>
            <span className={styles.caseTag}>Micro frontends</span>
            <span className={styles.caseTag}>Module Federation</span>
            <span className={styles.caseTag}>Architecture</span>
            <span className={styles.caseTag}>DX</span>
          </div>
          <div className={styles.caseGrid}>
            <div>
              <h5 className={styles.caseColH5}>Problem</h5>
              <p className={styles.caseColP}>
                A legacy monolith bottlenecked five product teams behind a
                single release train. Deploys were coupled, ownership was fuzzy,
                and the blast radius of any change spanned the whole codebase.
              </p>
            </div>
            <div>
              <h5 className={styles.caseColH5}>Approach</h5>
              <p className={styles.caseColP}>
                Decomposed into a host shell + four federated remotes, each
                owned end-to-end. Versioned shared-deps contract. Preview env
                per remote. Rollback story that doesn&apos;t require the shell
                to redeploy.
              </p>
            </div>
          </div>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                5<span className={styles.metricUnit}>teams</span>
              </div>
              <div className={styles.metricLabel}>Decoupled</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>&infin;</div>
              <div className={styles.metricLabel}>Indep. deploys</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>0</div>
              <div className={styles.metricLabel}>Shell redeploys</div>
            </div>
          </div>
          <div className={styles.caseVisual}>
            <svg viewBox="0 0 640 180" width="100%" height="180">
              <rect
                x="10"
                y="10"
                width="620"
                height="46"
                rx="6"
                fill="rgba(158,206,106,0.08)"
                stroke="rgba(158,206,106,0.4)"
                strokeDasharray="3 3"
              />
              <text
                x="24"
                y="32"
                fontFamily="var(--font-mono)"
                fontSize="11"
                fill="#9ECE6A"
              >
                host &middot; shell
              </text>
              <text
                x="24"
                y="46"
                fontFamily="var(--font-mono)"
                fontSize="9"
                fill="#5C5F66"
              >
                nav &middot; auth &middot; router
              </text>
              <g fontFamily="var(--font-mono)" fontSize="10">
                <g transform="translate(10,80)">
                  <rect
                    width="145"
                    height="90"
                    rx="6"
                    fill="rgba(255,255,255,0.03)"
                    stroke="#1e2025"
                  />
                  <circle cx="72" cy="22" r="4" fill="#9ECE6A" />
                  <text
                    x="72"
                    y="48"
                    textAnchor="middle"
                    fill="#E6E7E9"
                  >
                    analytics
                  </text>
                  <text
                    x="72"
                    y="62"
                    textAnchor="middle"
                    fill="#5C5F66"
                    fontSize="9"
                  >
                    team-a
                  </text>
                  <rect
                    x="22"
                    y="72"
                    width="100"
                    height="4"
                    rx="2"
                    fill="rgba(158,206,106,0.15)"
                  />
                  <rect
                    x="22"
                    y="72"
                    width="70"
                    height="4"
                    rx="2"
                    fill="#9ECE6A"
                  />
                </g>
                <g transform="translate(165,80)">
                  <rect
                    width="145"
                    height="90"
                    rx="6"
                    fill="rgba(255,255,255,0.03)"
                    stroke="#1e2025"
                  />
                  <circle cx="72" cy="22" r="4" fill="#9ECE6A" />
                  <text
                    x="72"
                    y="48"
                    textAnchor="middle"
                    fill="#E6E7E9"
                  >
                    chat
                  </text>
                  <text
                    x="72"
                    y="62"
                    textAnchor="middle"
                    fill="#5C5F66"
                    fontSize="9"
                  >
                    team-b
                  </text>
                  <rect
                    x="22"
                    y="72"
                    width="100"
                    height="4"
                    rx="2"
                    fill="rgba(158,206,106,0.15)"
                  />
                  <rect
                    x="22"
                    y="72"
                    width="85"
                    height="4"
                    rx="2"
                    fill="#9ECE6A"
                  />
                </g>
                <g transform="translate(320,80)">
                  <rect
                    width="145"
                    height="90"
                    rx="6"
                    fill="rgba(255,255,255,0.03)"
                    stroke="#1e2025"
                  />
                  <circle cx="72" cy="22" r="4" fill="#9ECE6A" />
                  <text
                    x="72"
                    y="48"
                    textAnchor="middle"
                    fill="#E6E7E9"
                  >
                    insights
                  </text>
                  <text
                    x="72"
                    y="62"
                    textAnchor="middle"
                    fill="#5C5F66"
                    fontSize="9"
                  >
                    team-c
                  </text>
                  <rect
                    x="22"
                    y="72"
                    width="100"
                    height="4"
                    rx="2"
                    fill="rgba(158,206,106,0.15)"
                  />
                  <rect
                    x="22"
                    y="72"
                    width="55"
                    height="4"
                    rx="2"
                    fill="#9ECE6A"
                  />
                </g>
                <g transform="translate(475,80)">
                  <rect
                    width="145"
                    height="90"
                    rx="6"
                    fill="rgba(255,255,255,0.03)"
                    stroke="#1e2025"
                  />
                  <circle cx="72" cy="22" r="4" fill="#9ECE6A" />
                  <text
                    x="72"
                    y="48"
                    textAnchor="middle"
                    fill="#E6E7E9"
                  >
                    admin
                  </text>
                  <text
                    x="72"
                    y="62"
                    textAnchor="middle"
                    fill="#5C5F66"
                    fontSize="9"
                  >
                    team-d
                  </text>
                  <rect
                    x="22"
                    y="72"
                    width="100"
                    height="4"
                    rx="2"
                    fill="rgba(158,206,106,0.15)"
                  />
                  <rect
                    x="22"
                    y="72"
                    width="92"
                    height="4"
                    rx="2"
                    fill="#9ECE6A"
                  />
                </g>
              </g>
              <g stroke="rgba(255,255,255,0.1)" strokeDasharray="2 3">
                <line x1="82" y1="56" x2="82" y2="80" />
                <line x1="237" y1="56" x2="237" y2="80" />
                <line x1="392" y1="56" x2="392" y2="80" />
                <line x1="547" y1="56" x2="547" y2="80" />
              </g>
            </svg>
          </div>
        </div>
      </article>

      {/* Case 04 — Playwright */}
      <article className={`${styles.caseCard} reveal`}>
        <div className={styles.caseNum}>
          CASE FILE
          <b className={styles.caseNumBig}>04</b>
        </div>
        <div className={styles.caseBody}>
          <h3 className={styles.caseTitle}>
            Zero-to-full Playwright coverage in one week.
          </h3>
          <div className={styles.caseTags}>
            <span className={styles.caseTag}>Playwright</span>
            <span className={styles.caseTag}>AI test-gen</span>
            <span className={styles.caseTag}>CI/CD</span>
          </div>
          <div className={styles.caseGrid}>
            <div>
              <h5 className={styles.caseColH5}>Problem</h5>
              <p className={styles.caseColP}>
                A platform approaching scale with zero end-to-end coverage.
                Every regression was a customer incident. Manual QA
                couldn&apos;t keep pace with the release cadence.
              </p>
            </div>
            <div>
              <h5 className={styles.caseColH5}>Approach</h5>
              <p className={styles.caseColP}>
                AI-assisted test generation to bootstrap a Playwright suite
                across every critical flow. CI with parallel sharding and
                trace-on-failure. Fixture library so the team could extend
                coverage without fighting harness code.
              </p>
            </div>
          </div>
          <div className={styles.metrics}>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                7<span className={styles.metricUnit}>days</span>
              </div>
              <div className={styles.metricLabel}>Zero to full</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                100<span className={styles.metricUnit}>%</span>
              </div>
              <div className={styles.metricLabel}>Critical-path cover</div>
            </div>
            <div className={styles.metric}>
              <div className={styles.metricValue}>
                &lt;3<span className={styles.metricUnit}>min</span>
              </div>
              <div className={styles.metricLabel}>CI feedback</div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
