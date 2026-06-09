'use client';

import { useEffect, useState } from 'react';
import styles from './OpeningMask.module.css';

interface OpeningMaskProps {
  onOpen: () => void;
}

export function OpeningMask({ onOpen }: OpeningMaskProps) {
  const [state, setState] = useState<'closed' | 'opening' | 'gone'>('closed');

  useEffect(() => {
    const t1 = setTimeout(() => setState('opening'), 400);
    const t2 = setTimeout(() => {
      setState('gone');
      onOpen();
    }, 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [onOpen]);

  if (state === 'gone') return null;

  return (
    <div className={`${styles.mask} ${state === 'opening' ? styles.opening : ''}`}>
      <div className={`${styles.leaf} ${styles.leafL}`} />
      <div className={`${styles.leaf} ${styles.leafR}`} />
      <div className={styles.title}>
        <span className={styles.kicker}>Portfolio · Issue Nº 02</span>
        <span className={styles.word}>Surya</span>
        <span className={`${styles.word} ${styles.wordIt}`}>Shakti</span>
        <span className={styles.meta}>Frontend Engineer · April 2026</span>
      </div>
    </div>
  );
}
