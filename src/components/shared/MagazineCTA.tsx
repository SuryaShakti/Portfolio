import Link from 'next/link';
import styles from './MagazineCTA.module.css';

export function MagazineCTA() {
  return (
    <section className={styles.section} id="magazine-cta">
      <div className={styles.inner}>
        <div>
          <span className={styles.kicker}>
            &#9673; bonus feature &middot; issue n&ordm; 01
          </span>
          <h2 className={styles.title}>
            There&apos;s a{' '}
            <span className={styles.titleSerif}>magazine</span> hidden inside
            this portfolio.
          </h2>
          <p className={styles.dekText}>
            Nine horizontal spreads. Real page-flips. A different aesthetic
            entirely — cream paper, ink serifs, one hot vermillion accent. Enter
            a hand-set editorial view of the same body of work.
          </p>
          <div className={styles.row}>
            <Link className={styles.btn} href="/loader?to=magazine">
              <span>Open the Magazine</span>
              <svg
                width="16"
                height="16"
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
            </Link>
            <code className={styles.cmd}>$ npm run magic</code>
          </div>
        </div>
        <div className={styles.right} aria-hidden="true">
          <div className={styles.cover}>
            <div className={styles.coverMast}>THE MAKER &middot; N&ordm; 01</div>
            <div className={styles.coverType}>
              <span>The</span>
              <span className={styles.coverItalic}>Quiet</span>
              <span>Velocity</span>
            </div>
            <div className={styles.coverFoot}>
              surya shakti &middot; apr 2026 &middot; 09 spreads
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
