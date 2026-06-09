import styles from './FooterBar.module.css';

export function FooterBar() {
  return (
    <div className={styles.footer}>
      <span>&copy; 2026 &middot; Surya Shakti &middot; Gurgaon, IN</span>
      <span>Vol. 01 &middot; Issue 04 &middot; printed in the terminal</span>
    </div>
  );
}
