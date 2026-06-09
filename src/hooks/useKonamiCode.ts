'use client';

import { useEffect, useRef, useCallback } from 'react';

export function useKonamiCode(
  sequence: string,
  onTrigger: () => void,
  onPartialMatch?: (buffer: string) => void,
) {
  const bufferRef = useRef('');

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key === 'Backspace' ? '\b' : '';
      if (k === '\b') {
        bufferRef.current = bufferRef.current.slice(0, -1);
        return;
      }
      if (!k) return;

      bufferRef.current = (bufferRef.current + k).slice(-sequence.length);

      if (bufferRef.current === sequence) {
        bufferRef.current = '';
        onTrigger();
      } else if (onPartialMatch && bufferRef.current.length > 0) {
        onPartialMatch(bufferRef.current);
      }
    },
    [sequence, onTrigger, onPartialMatch],
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
