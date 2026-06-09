'use client';

import { useRef } from 'react';
import { useBootSequence } from '@/hooks/useBootSequence';
import styles from './ZshPanel.module.css';

export function ZshPanel() {
  const streamRef = useRef<HTMLDivElement>(null);
  useBootSequence(streamRef);

  return <div ref={streamRef} className={styles.stream} />;
}
