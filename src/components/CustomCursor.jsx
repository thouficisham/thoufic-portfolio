import { useEffect, useRef, useState } from 'react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';
const INTERACTIVE_SELECTOR = 'a, button, .card, .chip, .btn';
const DOT_HALF_SIZE = 4;

/**
 * Renders a glowing 8px accent2 dot + eased 40px trailing accent ring on fine-pointer
 * desktop devices, reacting to interactive targets and pulsing on click.
 */
export default function CustomCursor() {
  const [active, setActive] = useState(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(FINE_POINTER_QUERY).matches;
  });

  const dotRef = useRef(null);
  const ringPosRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
    const handleChange = (event) => setActive(event.matches);

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  useEffect(() => {
    if (!active) return undefined;

    const root = document.documentElement;
    root.classList.add('custom-cursor');

    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let visible = false;
    let frameId = 0;

    const tick = () => {
      ringX += (targetX - ringX) * 0.2;
      ringY += (targetY - ringY) * 0.2;

      if (ringPosRef.current) {
        ringPosRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      frameId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX - DOT_HALF_SIZE}px, ${targetY - DOT_HALF_SIZE}px, 0)`;
        dotRef.current.style.opacity = '1';
      }

      if (!visible) {
        visible = true;
        ringX = targetX;
        ringY = targetY;
        if (ringPosRef.current) {
          ringPosRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
          ringPosRef.current.style.opacity = '1';
        }
        frameId = requestAnimationFrame(tick);
      } else if (ringPosRef.current) {
        ringPosRef.current.style.opacity = '1';
      }
    };

    const handlePointerOver = (event) => {
      const ring = ringRef.current;
      if (!ring) return;
      const isInteractive =
        event.target instanceof Element && Boolean(event.target.closest(INTERACTIVE_SELECTOR));
      ring.classList.toggle('is-hover', isInteractive);
    };

    const handlePointerDown = () => {
      const ring = ringRef.current;
      if (!ring) return;
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

      ring.classList.remove('is-pulse');
      void ring.offsetWidth;
      ring.classList.add('is-pulse');
    };

    const handleMouseLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringPosRef.current) ringPosRef.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      root.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [active]);

  if (!active) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[8px] h-[8px] rounded-full z-30 pointer-events-none opacity-0"
        style={{
          backgroundColor: 'var(--accent2)',
          boxShadow: '0 0 12px var(--accent2)',
        }}
      />
      <div
        ref={ringPosRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-30 pointer-events-none opacity-0"
      >
        <div ref={ringRef} className="custom-cursor-ring -translate-x-1/2 -translate-y-1/2" />
      </div>
    </>
  );
}
