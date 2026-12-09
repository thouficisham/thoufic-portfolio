import { EDUCATION } from '../data/portfolio';
import Reveal from './Reveal';
import Section from './Section';

export default function Education() {
  return (
    <Section id="education">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-3">
          {EDUCATION.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold tracking-[-0.5px] leading-[1.15] mb-[28px]">
          {EDUCATION.headingPrefix}
          <span className="grad">{EDUCATION.headingHighlight}</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[20px]">
        {EDUCATION.cards.map((card) => (
          <Reveal
            key={card.title}
            className="bg-card border border-line rounded-[20px] p-[30px] transition-colors hover:border-[rgba(139,124,255,0.5)]"
          >
            <h3 className="text-[20px] font-bold leading-snug mb-3">{card.title}</h3>
            {card.subtitle ? (
              <p className="text-[15px] text-muted">{card.subtitle}</p>
            ) : (
              <ul className="list-none m-0 p-0 space-y-2">
                {card.items.map((item) => (
                  <li key={item} className="relative pl-5 text-[15px] text-muted">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.75em] w-[8px] h-[2px] bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
