import { SKILLS } from '../data/portfolio';
import Card from './Card';
import Reveal from './Reveal';
import Section from './Section';

const CHIP_CLASS =
  'chip text-[13px] max-[700px]:text-[12px] px-[12px] py-[6px] max-[700px]:px-[10px] max-[700px]:py-[5px] rounded-full border border-line bg-card text-fg transition-all duration-200 hover:-translate-y-[2px] hover:border-accent2 hover:[box-shadow:0_0_16px_rgba(52,214,255,0.25)] whitespace-nowrap';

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

      <Reveal className="marquee-mask overflow-hidden relative mb-7 py-1">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1 || undefined}
              className="flex shrink-0 gap-3 pr-3"
            >
              {SKILLS.marquee.map((item) => (
                <span key={`${copyIndex}-${item}`} className={CHIP_CLASS}>
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[20px]">
        {SKILLS.groups.map((group) => (
          <Card key={group.title}>
            <h3 className="font-mono uppercase text-[13px] tracking-[1.5px] text-accent2 mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className={CHIP_CLASS}>
                  {item}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
