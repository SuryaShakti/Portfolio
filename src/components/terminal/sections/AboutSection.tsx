import styles from './AboutSection.module.css';

export function AboutSection() {
  return (
    <section className={styles.section} id="about" data-crumb="about">
      <div className={`${styles.head} reveal`}>
        <div className={styles.meta}>
          <span className={styles.metaLabel}>Vol. 01</span>
          <span className={styles.metaValue}>Issue 04 &middot; 2026</span>
          <span className={styles.metaLabel}>Filed from</span>
          <span className={styles.metaValue}>Gurgaon, IN</span>
          <span className={styles.metaLabel}>Runtime</span>
          <span className={styles.metaValue}>3+ years</span>
          <span className={styles.metaLabel}>Stack</span>
          <span className={styles.metaValue}>React &middot; Next &middot; TS</span>
        </div>
        <div>
          <h1 className={styles.title}>
            <small className={styles.titlePrefix}>$ cat about.md</small>
            I build frontend systems that ship{' '}
            <span className={styles.titleSerif}>fast</span>, scale{' '}
            <span className={styles.titleSerif}>quietly</span>, and feel
            inevitable.
          </h1>
          <p className={styles.dek}>
            Surya Shakti — senior frontend engineer for AI-native React /
            Next.js products. Micro-frontend architecture, runtime performance,
            and the unreasonable habit of compressing six-month roadmaps into
            three-week releases.
          </p>
        </div>
      </div>

      {/* Ticker */}
      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          <span>
            <b>60%</b> runtime gain on a hot AI route
          </span>
          <span>
            <b>20 days</b> to ship an AI video platform scoped at 6 months
          </span>
          <span>
            <b>50k+</b> active users served
          </span>
          <span>
            <b>5</b> teams decoupled through Module Federation
          </span>
          <span>
            <b>0 &rarr; 100%</b> Playwright coverage in a week
          </span>
          <span>
            <b>&lt;200ms</b> interaction response budget, always met
          </span>
          {/* duplicate for seamless loop */}
          <span>
            <b>60%</b> runtime gain on a hot AI route
          </span>
          <span>
            <b>20 days</b> to ship an AI video platform scoped at 6 months
          </span>
          <span>
            <b>50k+</b> active users served
          </span>
          <span>
            <b>5</b> teams decoupled through Module Federation
          </span>
          <span>
            <b>0 &rarr; 100%</b> Playwright coverage in a week
          </span>
          <span>
            <b>&lt;200ms</b> interaction response budget, always met
          </span>
        </div>
      </div>
    </section>
  );
}
