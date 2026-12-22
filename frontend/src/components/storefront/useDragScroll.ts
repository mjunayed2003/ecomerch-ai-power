'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * Swiper-like smooth horizontal mouse-drag (with window-level tracking &
 * 60fps momentum glide) + native touch swipe.
 */
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const state = useRef({
    isDown: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    scrollLeft: 0,
    velocity: 0,
    moved: false,
    rafId: 0,
  });

  const stopMomentum = useCallback(() => {
    if (state.current.rafId) {
      cancelAnimationFrame(state.current.rafId);
      state.current.rafId = 0;
    }
  }, []);

  const startMomentum = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const step = () => {
      const s = state.current;
      if (Math.abs(s.velocity) < 0.3) {
        s.velocity = 0;
        s.rafId = 0;
        return;
      }
      el.scrollLeft -= s.velocity;
      s.velocity *= 0.93;
      s.rafId = requestAnimationFrame(step);
    };

    state.current.rafId = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    function handleWindowMouseMove(e: MouseEvent) {
      const el = ref.current;
      const s = state.current;
      if (!el || !s.isDown) return;

      const walk = e.clientX - s.startX;
      if (Math.abs(walk) > 4) {
        s.moved = true;
        e.preventDefault();

        const now = performance.now();
        const dt = Math.max(1, now - s.lastTime);
        const dx = e.clientX - s.lastX;
        s.velocity = s.velocity * 0.35 + (dx / dt) * 16 * 0.65;
        s.lastX = e.clientX;
        s.lastTime = now;

        el.scrollLeft = s.scrollLeft - walk;
      }
    }

    function handleWindowMouseUp() {
      const s = state.current;
      if (!s.isDown) return;
      s.isDown = false;
      if (s.moved && Math.abs(s.velocity) > 0.6) {
        startMomentum();
      }
    }

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
      stopMomentum();
    };
  }, [startMomentum, stopMomentum]);

  const onMouseDown = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el || e.button !== 0) return;
      stopMomentum();
      state.current = {
        isDown: true,
        startX: e.clientX,
        lastX: e.clientX,
        lastTime: performance.now(),
        scrollLeft: el.scrollLeft,
        velocity: 0,
        moved: false,
        rafId: 0,
      };
    },
    [stopMomentum],
  );

  const onDragStart = useCallback((e: React.DragEvent<T>) => {
    e.preventDefault();
  }, []);

  const onClickCapture = useCallback((e: React.MouseEvent<T>) => {
    if (state.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      state.current.moved = false;
    }
  }, []);

  return {
    ref,
    dragHandlers: {
      onMouseDown,
      onDragStart,
      onClickCapture,
    },
  };
}
