import { useEffect, useRef } from 'react';

const GLOW_HALF_SIZE = 230;

/**
 * Fixed 460px ambient cursor glow following the pointer with eased lerp (0.12).
 * Automatically suppressed on touch devices (`hover: none`) and reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const noHover = window.matchMedia?.('(hover: none)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (noHover || reduced) return undefined;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let hasMoved = false;
    let frameId = 0;

    const tick = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - GLOW_HALF_SIZE}px, ${currentY - GLOW_HALF_SIZE}px, 0)`;
      }

      frameId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
        if (glowRef.current) {
          glowRef.current.style.opacity = '1';
        }
        frameId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow fixed top-0 left-0 w-[460px] h-[460px] rounded-full z-0 pointer-events-none opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(var(--accent-rgb), 0.22) 0%, transparent 65%)',
      }}
    />
  );
}
