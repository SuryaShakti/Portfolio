import styles from './ContactSection.module.css';

const ArrowIcon = () => (
  <svg
    className={styles.linkArrow}
    width="18"
    height="18"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
  >
    <path
      d="M3 11L11 3M11 3H5M11 3V9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function ContactSection() {
  return (
    <section className={styles.section} id="contact" data-crumb="contact">
      <div className="reveal">
        <div className={styles.prompt}>
          <span className={styles.promptUser}>surya@portfolio</span>{' '}
          <span className={styles.promptPath}>~/contact</span>{' '}
          <span className={styles.promptSymbol}>%</span> echo{' '}
          <span className={styles.promptAccent}>
            &quot;let&apos;s build something insanely fast&quot;
          </span>
        </div>
        <h2 className={styles.closer}>
          Let&apos;s build something{' '}
          <span className={styles.closerSerif}>insanely</span> fast.
        </h2>
      </div>

      <div className={styles.grid}>
        <a
          className={styles.link}
          href="mailto:suryashakti.dev@gmail.com"
        >
          <div>
            <span className={styles.linkLabel}>
              email &middot; replies &lt; 24h
            </span>
            <span className={styles.linkValue}>
              suryashakti.dev@gmail.com
            </span>
          </div>
          <ArrowIcon />
        </a>
        <a
          className={styles.link}
          href="https://linkedin.com/in/suryashakti"
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <span className={styles.linkLabel}>linkedin</span>
            <span className={styles.linkValue}>
              linkedin.com/in/suryashakti
            </span>
          </div>
          <ArrowIcon />
        </a>
        <a
          className={styles.link}
          href="https://github.com/suryashakti"
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <span className={styles.linkLabel}>github</span>
            <span className={styles.linkValue}>
              github.com/suryashakti
            </span>
          </div>
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
