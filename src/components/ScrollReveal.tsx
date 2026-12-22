import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

type RevealState = 'visible' | 'below' | 'above';

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<RevealState>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setState('visible');
      return;
    }

    // Set initial position based on whether element starts above or below the viewport
    const initialRect = el.getBoundingClientRect();
    if (initialRect.top >= window.innerHeight * 0.96) {
      setState('below');
    } else if (initialRect.bottom <= 0) {
      setState('above');
    } else {
      setState('visible');
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState('visible');
          } else {
            const rect = entry.boundingClientRect;
            // Exit toward the edge it left so scrolling back brings it in from that direction
            if (rect.top > 0) {
              setState('below');
            } else {
              setState('above');
            }
          }
        });
      },
      {
        threshold: [0.06, 0.14],
        rootMargin: '-28px 0px -36px 0px',
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  const stateClass =
    state === 'visible'
      ? 'is-visible'
      : state === 'above'
        ? 'is-above'
        : 'is-below';

  return (
    <div
      ref={ref}
      className={`reveal-item ${stateClass} ${className}`}
      style={state === 'visible' && delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
