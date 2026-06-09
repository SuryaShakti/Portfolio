import styles from './ReadmePanel.module.css';

const DOWNLOAD_ICON = (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M8 1v9M4 7l4 4 4-4M2 14h12"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function ReadmePanel() {
  return (
    <>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <span className={styles.breadcrumb}>
          <span className={styles.folder}>surya/portfolio</span>
          <span className={styles.sep}>/</span>
          <span className={styles.file}>README.md</span>
        </span>
        <span className={styles.toolbarSpacer} />
        <span className={styles.chip}>markdown</span>
        <span className={`${styles.chip} ${styles.chipGreen}`}>● preview</span>
      </div>

      {/* Markdown body */}
      <article className={styles.md}>
        <header className={styles.hero}>
          {/* Badges */}
          <div className={styles.badges}>
            <span className={styles.badge}>
              <span className={styles.badgeK}>experience</span>
              <span className={`${styles.badgeV} ${styles.badgeVGreen}`}>3+ years</span>
            </span>
            <span className={styles.badge}>
              <span className={styles.badgeK}>stack</span>
              <span className={`${styles.badgeV} ${styles.badgeVCyan}`}>react · next · ts</span>
            </span>
            <span className={styles.badge}>
              <span className={styles.badgeK}>status</span>
              <span className={`${styles.badgeV} ${styles.badgeVGreen}`}>available</span>
            </span>
            <span className={styles.badge}>
              <span className={styles.badgeK}>scale</span>
              <span className={`${styles.badgeV} ${styles.badgeVOrange}`}>50k+ users</span>
            </span>
            <span className={styles.badge}>
              <span className={styles.badgeK}>perf</span>
              <span className={`${styles.badgeV} ${styles.badgeVPurple}`}>{'−60% runtime'}</span>
            </span>
          </div>

          {/* Title */}
          <h1 className={styles.h1}>
            # Surya Shakti <span className={styles.h1Sub}>— frontend engineer</span>
          </h1>

          {/* Lede */}
          <p className={styles.lede}>
            Frontend systems that ship <em className={styles.ledeEm}>fast</em>, scale{' '}
            <em className={styles.ledeEm}>quietly</em>, and feel{' '}
            <em className={styles.ledeEm}>inevitable</em>. AI-native React / Next.js,
            micro-frontend architecture, and an unreasonable habit of turning six-month
            roadmaps into three-week releases.
          </p>
        </header>

        {/* What's in this repo */}
        <h2 className={styles.h2}>## What&apos;s in this repo</h2>
        <p className={styles.p}>
          Two experiences stitched into one portfolio. A terminal you can actually type
          into — and an editorial magazine printed in the browser. Same content, two
          temperaments.
        </p>

        {/* File tree */}
        <div className={styles.tree}>
          <span className={styles.treeC}>portfolio/</span>
          {'\n'}├── <span className={styles.treeB}>index.html</span>
          {'        '}
          <span className={styles.treeM}># you are here · terminal landing</span>
          {'\n'}├── <span className={styles.treeB}>magazine.html</span>
          {'     '}
          <span className={styles.treeM}># the maker · issue n{'º'} 01</span>
          {'\n'}├── <span className={styles.treeB}>loader.html</span>
          {'       '}
          <span className={styles.treeM}># build-log transition</span>
          {'\n'}├── <span className={styles.treeB}>styles-a.css</span>
          {'      '}
          <span className={styles.treeM}># terminal theme · tokyonight</span>
          {'\n'}└── <span className={styles.treeB}>magazine.css</span>
          {'      '}
          <span className={styles.treeM}># editorial type system</span>
        </div>

        {/* Keybindings */}
        <h2 className={styles.h2}>## Keybindings</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Key</th>
              <th>Goes to</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code className={styles.tableCode}>W</code>
              </td>
              <td className={styles.tableLast}>work · four case files</td>
            </tr>
            <tr>
              <td>
                <code className={styles.tableCode}>E</code>
              </td>
              <td className={styles.tableLast}>experience · three roles</td>
            </tr>
            <tr>
              <td>
                <code className={styles.tableCode}>C</code>
              </td>
              <td className={styles.tableLast}>contact · reach out</td>
            </tr>
            <tr>
              <td>
                <code className={styles.tableCode}>A</code>
              </td>
              <td className={styles.tableLast}>about · the lede</td>
            </tr>
            <tr>
              <td>
                <code className={styles.tableCode}>M</code>
              </td>
              <td className={styles.tableLast}>the maker · magazine CTA</td>
            </tr>
            <tr>
              <td>
                <code className={styles.tableCode}>H</code>
              </td>
              <td className={styles.tableLast}>home · back to boot</td>
            </tr>
          </tbody>
        </table>

        {/* Easter egg callout */}
        <div className={styles.callout}>
          <div className={styles.calloutTag}>★ easter egg</div>
          <div className={styles.calloutBody}>
            Type <code className={styles.calloutCode}>npm run magic</code> anywhere on
            this page. An ink portal opens — and{' '}
            <em className={styles.calloutEm}>The Maker</em> begins.
          </div>
        </div>

        {/* Selected work */}
        <h2 className={styles.h2}>## Selected work</h2>
        <ol className={styles.ol}>
          <li className={styles.olLi}>
            <b>AI video &amp; image analysis platform</b> — scoped at six months,
            shipped in 20 days.{' '}
            <span className={styles.olDim}>@ SpectatrAI.</span>
          </li>
          <li className={styles.olLi}>
            <b>Performance rescue</b> — 60% runtime improvement on a hot AI route.{' '}
            <span className={styles.olDim}>340ms → 136ms scripting.</span>
          </li>
          <li className={styles.olLi}>
            <b>Module Federation at scale</b> — five teams, one shell, independent
            deploys. <span className={styles.olDim}>Zero shell redeploys.</span>
          </li>
          <li className={styles.olLi}>
            <b>Zero-to-100% QA coverage</b> — Playwright suite built in one week with
            AI-assisted test generation.
          </li>
        </ol>

        {/* Philosophy */}
        <h2 className={styles.h2}>## The philosophy</h2>
        <blockquote className={styles.quote}>
          Performance is <em className={styles.quoteEm}>a product decision</em>, not a
          clean-up ticket.
          <br />
          Budgets before features. Flamegraphs before assumptions.
        </blockquote>

        {/* Reach me */}
        <h2 className={styles.h2}>## Reach me</h2>
        <ul className={styles.ul}>
          <li className={styles.ulLi}>
            <span className={styles.ulK}>email</span> ·{' '}
            <a className={styles.ulLink} href="mailto:suryashakti.dev@gmail.com">
              suryashakti.dev@gmail.com
            </a>
          </li>
          <li className={styles.ulLi}>
            <span className={styles.ulK}>linkedin</span> ·{' '}
            <a
              className={styles.ulLink}
              href="https://linkedin.com/in/suryashakti"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/suryashakti
            </a>
          </li>
          <li className={styles.ulLi}>
            <span className={styles.ulK}>github</span> ·{' '}
            <a
              className={styles.ulLink}
              href="https://github.com/suryashakti"
              target="_blank"
              rel="noreferrer"
            >
              github.com/suryashakti
            </a>
          </li>
          <li className={styles.ulLi}>
            <span className={styles.ulK}>located</span> · Gurgaon, IN · GMT+5:30
          </li>
        </ul>

        {/* Resume download CTA */}
        <a
          className={styles.resumeCta}
          href="/resume.pdf"
          download="Surya-Shakti-Resume.pdf"
        >
          <span className={styles.resumeCtaIcon}>{DOWNLOAD_ICON}</span>
          <span className={styles.resumeCtaBody}>
            <b>Download r{'é'}sum{'é'}</b>
            <small>PDF · one page · ~140 KB</small>
          </span>
          <span className={styles.resumeCtaArrow}>→</span>
        </a>

        {/* Footer */}
        <footer className={styles.foot}>
          <span>—</span>
          <span>Printed in the terminal. ©&nbsp;2026 Surya Shakti.</span>
        </footer>
      </article>
    </>
  );
}
