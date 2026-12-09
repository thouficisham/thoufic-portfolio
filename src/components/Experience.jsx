import { EXPERIENCE } from '../data/portfolio';
import Card from './Card';
import Reveal from './Reveal';
import Section from './Section';

const TIMELINE_DOT = (
  <span
    aria-hidden="true"
    className="absolute left-[-30px] top-[34px] w-[12px] h-[12px] max-[700px]:left-[-24px] max-[700px]:top-[24px] max-[700px]:w-[10px] max-[700px]:h-[10px] rounded-full bg-accent2"
    style={{
      boxShadow: '0 0 0 4px var(--bg), 0 0 18px var(--accent2)',
    }}
  />
);

export default function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-3">
          {EXPERIENCE.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold tracking-[-0.5px] leading-[1.15] mb-[28px]">
          {EXPERIENCE.headingPrefix}
          <span className="grad">{EXPERIENCE.headingHighlight}</span>
        </h2>
      </Reveal>

      <div className="relative pl-[34px] max-[700px]:pl-[24px] flex flex-col gap-5">
        <div
          aria-hidden="true"
          className="absolute left-[8px] max-[700px]:left-[5px] top-0 bottom-0 w-[2px]"
          style={{
            background: 'linear-gradient(180deg, var(--accent), var(--accent2), transparent)',
          }}
        />

        {EXPERIENCE.entries.map((entry) => (
          <Card key={`${entry.title}-${entry.meta}`} overflowVisible decorator={TIMELINE_DOT}>
            <h3 className="text-[20px] max-[700px]:text-[18px] font-bold leading-snug mb-1">
              {entry.title}
            </h3>
            <p className="text-[14px] max-[700px]:text-[13px] text-accent2 font-mono mb-4">
              {entry.meta}
            </p>
            <ul className="list-none m-0 p-0 space-y-2.5">
              {entry.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="relative pl-5 text-[15px] max-[700px]:text-[14px] text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-[0.75em] w-[8px] h-[2px] bg-accent"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
