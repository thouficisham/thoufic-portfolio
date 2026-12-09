import { useEffect, useRef, useState } from 'react';
import { HERO } from '../data/portfolio';
import Reveal from './Reveal';
import Section from './Section';

const COUNT_DURATION_MS = 1100;

function formatInitialStats(reduced) {
  return HERO.stats.map((stat) => (reduced ? stat.target : 0));
}

export default function Hero() {
  const statsRef = useRef(null);
  const animatedRef = useRef(false);
  const [counts, setCounts] = useState(() => {
    const reduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        typeof window.IntersectionObserver !== 'function');
    return formatInitialStats(reduced);
  });

  useEffect(() => {
    const el = statsRef.current;
    if (!el || animatedRef.current) return undefined;

    if (
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver !== 'function' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      animatedRef.current = true;
      return undefined;
    }

    let frameId = 0;

    const startAnimation = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / COUNT_DURATION_MS);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCounts(HERO.stats.map((stat) => Math.round(stat.target * eased)));

        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        }
      };

      frameId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            startAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <Section id="hero" className="pt-[140px] max-[700px]:min-h-[88vh] max-[700px]:pt-[124px]">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-4">
          {HERO.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h1 className="text-[clamp(34px,7vw,88px)] leading-[1.04] font-extrabold tracking-[-1px] mb-6 max-[700px]:mb-5">
          {HERO.headingFirst}
          <br />
          <span className="grad">{HERO.headingSecond}</span>
        </h1>
      </Reveal>

      <Reveal>
        <p className="text-[clamp(16px,1.6vw,20px)] text-muted max-w-[640px] mb-8 max-[700px]:mb-6">
          {HERO.lead}
        </p>
      </Reveal>

      <Reveal className="flex flex-wrap gap-3 sm:gap-4">
        <a
          href={HERO.primaryCta.href}
          className="btn inline-flex items-center justify-center rounded-full px-[24px] py-[13px] max-[700px]:px-[20px] max-[700px]:py-[11px] font-semibold text-[15px] max-[700px]:text-[14px] text-[#06060a] [background:linear-gradient(90deg,var(--accent),var(--accent2))] transition-all duration-200 hover:-translate-y-[2px] hover:[box-shadow:0_10px_28px_rgba(139,124,255,0.35),0_4px_16px_rgba(52,214,255,0.25)] no-underline"
        >
          {HERO.primaryCta.label}
        </a>
        <a
          href={HERO.secondaryCta.href}
          className="btn inline-flex items-center justify-center rounded-full px-[24px] py-[13px] max-[700px]:px-[20px] max-[700px]:py-[11px] font-semibold text-[15px] max-[700px]:text-[14px] text-fg border border-line bg-transparent transition-all duration-200 hover:border-[rgba(139,124,255,0.5)] hover:-translate-y-[2px] no-underline"
        >
          {HERO.secondaryCta.label}
        </a>
      </Reveal>

      <Reveal ref={statsRef} className="flex flex-wrap gap-x-12 gap-y-6 mt-14 max-[700px]:gap-x-8 max-[700px]:gap-y-5 max-[700px]:mt-10">
        {HERO.stats.map((stat, index) => (
          <div key={stat.label}>
            <div className="text-[34px] font-extrabold leading-tight">
              {counts[index]}
              {stat.suffix}
            </div>
            <div className="text-[14px] text-muted">{stat.label}</div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
