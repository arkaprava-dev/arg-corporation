import React, { useEffect, useRef, useState } from 'react';

/**
 * Restrained pointer-tracking atmospheric light aura for desktop devices.
 * Disabled automatically on touch devices or when prefers-reduced-motion is enabled.
 */
export const CursorHalo: React.FC = () => {
  const haloRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    let raf = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${curX - 180}px, ${curY - 180}px, 0)`;
      }
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    raf = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={haloRef}
      aria-hidden="true"
      className="fixed top-0 left-0 w-[360px] h-[360px] rounded-full pointer-events-none z-30 opacity-50"
      style={{
        background:
          'radial-gradient(circle, color-mix(in srgb, var(--arg-accent) 14%, transparent) 0%, transparent 70%)'
      }}
    />
  );
};
