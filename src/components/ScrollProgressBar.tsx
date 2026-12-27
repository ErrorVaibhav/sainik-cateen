import { useEffect, useRef } from 'react';

/**
 * Fixed top scroll progress indicator styled with the logo's saffron → gold → forest green washes.
 * Updates via requestAnimationFrame and GPU transform (scaleX) for zero layout thrash.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const el = barRef.current;
      if (!el) return;

      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);

      el.style.transform = `scaleX(${progress})`;
    };

    const scheduleUpdate = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div
      className="fixed top-0 inset-x-0 h-[4px] z-50 pointer-events-none bg-[#141914]/8"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="scroll-progress-fill h-full w-full origin-left will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
