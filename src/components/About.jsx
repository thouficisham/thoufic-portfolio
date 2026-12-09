import { ABOUT } from '../data/portfolio';
import Card from './Card';
import Reveal from './Reveal';
import Section from './Section';

export default function About() {
  return (
    <Section id="about">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-3">
          {ABOUT.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold tracking-[-0.5px] leading-[1.15] mb-[28px]">
          {ABOUT.headingPrefix}
          <span className="grad">{ABOUT.headingHighlight}</span>
        </h2>
      </Reveal>

      <Card>
        <p className="text-[clamp(16px,1.4vw,18px)] text-muted leading-[1.75]">
          {ABOUT.paragraph}
        </p>
      </Card>
    </Section>
  );
}
