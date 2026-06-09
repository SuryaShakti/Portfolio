import styles from './StatusBar.module.css';

export function StatusBar() {
  return (
    <div className={styles.status}>
      <span className={styles.seg}>
        <span className={styles.dot} /> available · remote · apr 2026
      </span>
      <span className={styles.seg}>
        location · <span className={styles.val}>gurgaon, IN</span>
      </span>
      <span className={styles.seg}>
        timezone · <span className={styles.val}>GMT+5:30</span>
      </span>
      <span className={styles.seg}>
        latency to prod · <span className={styles.val}>&lt;24h</span>
      </span>
    </div>
  );
}
