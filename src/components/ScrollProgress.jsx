import { useEffect, useRef } from 'react';

/**
 * Fixed top scroll progress indicator spanning 0% to 100% of scrollable page height.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const updateProgress = () => {
      const el = barRef.current;
      if (!el) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      el.style.width = `${pct}%`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="fixed top-0 left-0 h-[2px] w-0 z-20 pointer-events-none [background:linear-gradient(90deg,var(--accent),var(--accent2))]"
      style={{
        boxShadow: '0 0 12px var(--accent2)',
      }}
    />
  );
}
