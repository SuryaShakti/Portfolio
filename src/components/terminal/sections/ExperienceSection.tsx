import styles from './ExperienceSection.module.css';

export function ExperienceSection() {
  return (
    <section className={styles.section} id="experience" data-crumb="experience">
      <div className={`${styles.head} reveal`}>
        <div className={styles.meta}>
          <span className={styles.metaLabel}>Section</span>
          <span className={styles.metaValue}>&sect; 03</span>
          <span className={styles.metaLabel}>File</span>
          <span className={styles.metaValue}>experience.log</span>
        </div>
        <div>
          <h2 className={styles.title}>
            <small className={styles.titlePrefix}>$ git log --impact</small>
            Three rooms,{' '}
            <span className={styles.titleSerif}>one throughline</span>.
          </h2>
          <p className={styles.dek}>
            Numbers instead of responsibilities. What moved, who it moved for,
            and how fast.
          </p>
        </div>
      </div>

      <ul className={`${styles.timeline} reveal`}>
        {/* SpectatrAI */}
        <li className={styles.timelineRow}>
          <div className={styles.when}>
            OCT 2025 — PRESENT
            <b className={styles.whenCompany}>SpectatrAI</b>
          </div>
          <div>
            <h4 className={styles.roleTitle}>Software Development Engineer</h4>
            <div className={styles.roleLocation}>Gurugram &middot; full-time</div>
            <ul className={styles.impact}>
              <li className={styles.impactItem}>
                Architected <b>Micro Frontend Module Federation</b> across a
                legacy monolith; decoupled <b>5+</b> team codebases.
              </li>
              <li className={styles.impactItem}>
                Drove a <b>60%</b> runtime improvement on an AI chatbot through
                profiling, code-splitting, and render optimisation.
              </li>
              <li className={styles.impactItem}>
                Shipped an AI video &amp; image analysis platform in{' '}
                <b>20 days</b> (scoped at 6 months).
              </li>
              <li className={styles.impactItem}>
                Stood up a <b>zero-to-production</b> Playwright suite
                platform-wide in one week.
              </li>
            </ul>
          </div>
        </li>

        {/* Alpha BI */}
        <li className={styles.timelineRow}>
          <div className={styles.when}>
            SEPT 2024 — SEPT 2025
            <b className={styles.whenCompany}>Alpha BI &middot; SpectatrAI</b>
          </div>
          <div>
            <h4 className={styles.roleTitle}>Software Development Engineer</h4>
            <div className={styles.roleLocation}>
              Gurugram &middot; contract
            </div>
            <ul className={styles.impact}>
              <li className={styles.impactItem}>
                Built features for a sports highlights &amp; fantasy gaming
                platform serving <b>50k+</b> active users.
              </li>
              <li className={styles.impactItem}>
                Delivered an AI Agents workflow UI that cut manual curation
                effort by <b>~40%</b>.
              </li>
              <li className={styles.impactItem}>
                Architected complex state (Redux + Jotai) with{' '}
                <b>sub-200ms</b> interaction response times.
              </li>
            </ul>
          </div>
        </li>

        {/* Braynix AI */}
        <li className={styles.timelineRow}>
          <div className={styles.when}>
            MAY 2023 — JUNE 2024
            <b className={styles.whenCompany}>Braynix AI</b>
          </div>
          <div>
            <h4 className={styles.roleTitle}>Software Developer</h4>
            <div className={styles.roleLocation}>Remote</div>
            <ul className={styles.impact}>
              <li className={styles.impactItem}>
                AI-powered resume builder — scaled to <b>5,000+ users</b>;
                time-to-resume dropped from hours to <b>&lt;5 min</b>.
              </li>
              <li className={styles.impactItem}>
                Shipped an e-commerce + teleconsultation platform end-to-end
                including live payments.
              </li>
              <li className={styles.impactItem}>
                Delivered a full event management app solo within a{' '}
                <b>3-month</b> timeline.
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </section>
  );
}
