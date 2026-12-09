import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Wraps content with scroll-triggered fade/slide reveal behavior using
 * IntersectionObserver (12% visibility threshold, unobserves after reveal).
 */
export default function Reveal({
  children,
  className = '',
  as: Component = 'div',
  ref: forwardedRef,
  ...props
}) {
  const internalRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (typeof window.IntersectionObserver !== 'function') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  const setRefs = useCallback(
    (node) => {
      internalRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef && typeof forwardedRef === 'object') {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  useEffect(() => {
    if (visible) return undefined;
    const el = internalRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio >= 0.12) {
            setVisible(true);
            observer.unobserve(el);
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Component
      ref={setRefs}
      className={`reveal ${visible ? 'show' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
