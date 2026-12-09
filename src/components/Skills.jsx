import { SKILLS } from '../data/portfolio';
import Reveal from './Reveal';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-3">
          {SKILLS.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold tracking-[-0.5px] leading-[1.15] mb-[28px]">
          {SKILLS.headingPrefix}
          <span className="grad">{SKILLS.headingHighlight}</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[20px]">
        {SKILLS.groups.map((group) => (
          <Reveal
            key={group.title}
            className="bg-card border border-line rounded-[20px] p-[30px] transition-colors hover:border-[rgba(139,124,255,0.5)]"
          >
            <h3 className="font-mono uppercase text-[13px] tracking-[1.5px] text-accent2 mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-[13px] px-[12px] py-[6px] rounded-full border border-line bg-card text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
