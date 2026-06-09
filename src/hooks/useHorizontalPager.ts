'use client';

import { useEffect, useRef, useState } from 'react';

interface PagerOptions {
  total: number;
  storageKey?: string;
  wheelFactor?: number;
  springRate?: number;
  snapDelay?: number;
  onEscape?: () => void;
}

export function useHorizontalPager(
  bookRef: React.RefObject<HTMLElement | null>,
  contentRefs: React.MutableRefObject<(HTMLDivElement | null)[]>,
  pageClassName: string,
  options: PagerOptions,
) {
  const {
    total,
    storageKey = 'mag.idx',
    wheelFactor = 4.5,
    springRate = 0.12,
    snapDelay = 120,
    onEscape,
  } = options;

  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const snapTimerRef = useRef(0);
  const currentPageRef = useRef(0);
  const [currentPage, setCurrentPage] = useState(0);

  const animateToRef = useRef<(n: number) => void>(() => {});

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      const saved = Number(localStorage.getItem(storageKey));
      if (Number.isFinite(saved) && saved >= 0 && saved < total) {
        progressRef.current = saved;
        targetRef.current = saved;
        currentPageRef.current = saved;
        setCurrentPage(saved);
      }
    } catch { /* */ }

    function render() {
      const book = bookRef.current;
      if (!book) return;
      const progress = progressRef.current;
      const vw = window.innerWidth;
      const pages = Array.from(book.querySelectorAll<HTMLElement>(`.${pageClassName}`));

      pages.forEach((page, i) => {
        const d = progress - i;
        if (d >= 1) {
          page.style.transform = `translate3d(${-vw}px, 0, 0)`;
          page.style.opacity = '0';
          page.style.zIndex = '0';
          page.style.pointerEvents = 'none';
          page.style.boxShadow = 'none';
        } else if (d > 0 && d < 1) {
          const tx = -d * vw;
          const scale = 1 - d * 0.04;
          const shadowBlur = d * 50;
          const shadowOpacity = d * 0.2;
          page.style.transform = `translate3d(${tx}px, 0, 0) scale(${scale})`;
          page.style.opacity = '1';
          page.style.zIndex = String(total + 5);
          page.style.pointerEvents = 'none';
          page.style.boxShadow = `0 0 ${shadowBlur}px rgba(0,0,0,${shadowOpacity})`;
        } else if (d <= 0 && d > -1) {
          const tx = -d * vw * 0.85;
          page.style.transform = `translate3d(${tx}px, 0, 0)`;
          page.style.opacity = '1';
          page.style.zIndex = d === 0 ? String(total) : String(total - 1);
          page.style.pointerEvents = d === 0 ? 'auto' : 'none';
          page.style.boxShadow = 'none';
        } else {
          page.style.transform = `translate3d(${vw}px, 0, 0)`;
          page.style.opacity = '0';
          page.style.zIndex = '0';
          page.style.pointerEvents = 'none';
          page.style.boxShadow = 'none';
        }
      });

      const nearest = Math.round(progress);
      if (nearest !== currentPageRef.current) {
        currentPageRef.current = nearest;
        setCurrentPage(nearest);
        try { localStorage.setItem(storageKey, String(nearest)); } catch { /* */ }
      }
    }

    function tick() {
      rafRef.current = null;
      const dist = targetRef.current - progressRef.current;
      if (Math.abs(dist) < 0.001) {
        progressRef.current = targetRef.current;
        render();
        return;
      }
      const rate = reducedMotion ? 1.0 : springRate;
      progressRef.current += dist * rate;
      render();
      rafRef.current = requestAnimationFrame(tick);
    }

    function animateTo(n: number) {
      targetRef.current = Math.max(0, Math.min(total - 1, n));
      if (rafRef.current == null) rafRef.current = requestAnimationFrame(tick);
    }

    animateToRef.current = animateTo;

    function canScrollContent(direction: 'down' | 'up'): boolean {
      const idx = Math.round(progressRef.current);
      const el = contentRefs.current[idx];
      if (!el) return false;
      if (direction === 'down') return el.scrollTop < el.scrollHeight - el.clientHeight - 2;
      return el.scrollTop > 2;
    }

    render();

    /* ---- Scroll-to-edge intent gate ----
       Prevents accidental page turns when vertical scroll reaches
       the top/bottom of a spread. Two-phase gate:
       1. COOLDOWN (250ms) — absorbs inertial scroll tail
       2. ACCUMULATE — requires ~80px of deliberate overscroll */
    const EDGE_COOLDOWN = 250;
    const OVERSCROLL_THRESHOLD = 80;
    const OVERSCROLL_TIMEOUT = 400;
    let edgeState: 'none' | 'cooldown' | 'accumulating' = 'none';
    let edgeCooldownTimer = 0;
    let overscrollAccum = 0;
    let overscrollDir: 'down' | 'up' = 'down';
    let overscrollIdleTimer = 0;

    function resetEdgeGate() {
      edgeState = 'none';
      overscrollAccum = 0;
      clearTimeout(edgeCooldownTimer);
      clearTimeout(overscrollIdleTimer);
    }

    const onWheel = (e: WheelEvent) => {
      const isVertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);

      if (isVertical) {
        const direction = e.deltaY > 0 ? 'down' : 'up';

        if (canScrollContent(direction)) {
          resetEdgeGate();
          return;
        }

        /* At a scroll boundary — route through the intent gate */
        if (edgeState === 'none') {
          edgeState = 'cooldown';
          overscrollDir = direction;
          overscrollAccum = 0;
          edgeCooldownTimer = window.setTimeout(() => {
            if (edgeState === 'cooldown') edgeState = 'accumulating';
          }, EDGE_COOLDOWN);
          e.preventDefault();
          return;
        }

        if (edgeState === 'cooldown') {
          if (direction !== overscrollDir) { resetEdgeGate(); return; }
          e.preventDefault();
          return;
        }

        if (edgeState === 'accumulating') {
          if (direction !== overscrollDir) { resetEdgeGate(); return; }
          overscrollAccum += Math.abs(e.deltaY);
          clearTimeout(overscrollIdleTimer);
          overscrollIdleTimer = window.setTimeout(resetEdgeGate, OVERSCROLL_TIMEOUT);

          if (overscrollAccum >= OVERSCROLL_THRESHOLD) {
            const rounded = Math.round(progressRef.current);
            animateTo(direction === 'down' ? rounded + 1 : rounded - 1);
            resetEdgeGate();
          }
          e.preventDefault();
          return;
        }
      }

      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const factor = e.deltaMode === 0 ? wheelFactor : 50;
      if (rafRef.current != null) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
      progressRef.current = Math.max(0, Math.min(total - 1,
        progressRef.current + (delta * factor) / window.innerWidth));
      render();
      clearTimeout(snapTimerRef.current);
      snapTimerRef.current = window.setTimeout(
        () => animateTo(Math.round(progressRef.current)), snapDelay
      );
    };

    /* ---- Touch handling ----
       Horizontal swipes turn pages directly.
       Vertical swipes at scroll boundaries use a two-tap gate:
       first swipe at edge = absorbed, second swipe = page turn. */
    let tStartX = 0, tStartY = 0, tActive = false, tDragging = false;
    let tVerticalAtEdge = false;
    let tEdgeDirection: 'down' | 'up' = 'down';
    let tEdgeTimestamp = 0;
    const T_EDGE_WINDOW = 1200;

    const onTouchStart = (e: TouchEvent) => {
      tStartX = e.touches[0].clientX;
      tStartY = e.touches[0].clientY;
      tActive = true; tDragging = false;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (!tActive) return;
      const dx = tStartX - e.touches[0].clientX;
      const dy = tStartY - e.touches[0].clientY;
      if (!tDragging) {
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 10) tDragging = true;
        else return;
      }
      e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!tActive) return;
      tActive = false;

      const endX = e.changedTouches[0]?.clientX ?? tStartX;
      const endY = e.changedTouches[0]?.clientY ?? tStartY;
      const dx = tStartX - endX;
      const dy = tStartY - endY;
      const rounded = Math.round(progressRef.current);

      if (tDragging) {
        if (dx > 50) animateTo(rounded + 1);
        else if (dx < -50) animateTo(rounded - 1);
        tVerticalAtEdge = false;
        return;
      }

      const isVertical = Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 30;
      if (!isVertical) return;

      const direction: 'down' | 'up' = dy > 0 ? 'down' : 'up';
      const atEdge = !canScrollContent(direction);
      if (!atEdge) { tVerticalAtEdge = false; return; }

      const now = Date.now();
      if (tVerticalAtEdge && tEdgeDirection === direction && (now - tEdgeTimestamp) < T_EDGE_WINDOW) {
        if (direction === 'down') animateTo(rounded + 1);
        else animateTo(rounded - 1);
        tVerticalAtEdge = false;
      } else {
        tVerticalAtEdge = true;
        tEdgeDirection = direction;
        tEdgeTimestamp = now;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const rounded = Math.round(progressRef.current);
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); animateTo(rounded + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); animateTo(rounded - 1); }
      else if (e.key === 'Home') { e.preventDefault(); animateTo(0); }
      else if (e.key === 'End') { e.preventDefault(); animateTo(total - 1); }
      else if (e.key === 'Escape' && onEscape) { onEscape(); }
    };

    const onResize = () => render();

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      clearTimeout(snapTimerRef.current);
      resetEdgeGate();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animateTo = (n: number) => animateToRef.current(n);

  return { currentPage, animateTo } as const;
}
