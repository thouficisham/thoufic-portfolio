import { useCallback } from 'react';
import Reveal from './Reveal';

/**
 * Portfolio card with cursor-following radial spotlight using `--mx` / `--my`
 * and section tone color. Supports `overflowVisible` and `decorator` for timeline dot cards.
 */
export default function Card({
  children,
  decorator = null,
  className = '',
  overflowVisible = false,
}) {
  const handlePointerMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return (
    <Reveal
      onPointerMove={handlePointerMove}
      className={`card group relative ${overflowVisible ? 'overflow-visible' : 'overflow-hidden'} bg-card border border-line rounded-[20px] p-[30px] max-[700px]:p-[20px] transition-colors hover:border-[rgba(139,124,255,0.5)] ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--tone-rgb, var(--accent-rgb)), 0.2), transparent 70%)',
        }}
      />
      {decorator}
      <div className="relative z-[1]">{children}</div>
    </Reveal>
  );
}
