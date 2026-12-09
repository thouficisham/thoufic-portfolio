import { HERO } from '../data/portfolio';
import Reveal from './Reveal';
import Section from './Section';

export default function Hero() {
  return (
    <Section id="hero" className="pt-[140px] max-[700px]:pt-[120px]">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-4">
          {HERO.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h1 className="text-[clamp(40px,7vw,88px)] leading-[1.02] font-extrabold tracking-[-1px] mb-6">
          {HERO.headingFirst}
          <br />
          <span className="grad">{HERO.headingSecond}</span>
        </h1>
      </Reveal>

      <Reveal>
        <p className="text-[clamp(16px,1.6vw,20px)] text-muted max-w-[640px] mb-8">
          {HERO.lead}
        </p>
      </Reveal>

      <Reveal className="flex flex-wrap gap-4">
        <a
          href={HERO.primaryCta.href}
          className="inline-flex items-center justify-center rounded-full px-[24px] py-[13px] font-semibold text-[15px] text-[#06060a] [background:linear-gradient(90deg,var(--accent),var(--accent2))] transition-transform duration-200 hover:-translate-y-[2px] no-underline"
        >
          {HERO.primaryCta.label}
        </a>
        <a
          href={HERO.secondaryCta.href}
          className="inline-flex items-center justify-center rounded-full px-[24px] py-[13px] font-semibold text-[15px] text-fg border border-line bg-transparent transition-all duration-200 hover:border-[rgba(139,124,255,0.5)] hover:-translate-y-[2px] no-underline"
        >
          {HERO.secondaryCta.label}
        </a>
      </Reveal>

      <Reveal className="flex flex-wrap gap-x-12 gap-y-6 mt-14">
        {HERO.stats.map((stat) => (
          <div key={stat.label}>
            <div className="text-[34px] font-extrabold leading-tight">{stat.value}</div>
            <div className="text-[14px] text-muted">{stat.label}</div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
