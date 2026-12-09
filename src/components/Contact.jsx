import { CONTACT } from '../data/portfolio';
import Reveal from './Reveal';
import Section from './Section';

export default function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <p className="font-mono text-accent2 text-[13px] tracking-[2px] uppercase mb-3">
          {CONTACT.eyebrow}
        </p>
      </Reveal>

      <Reveal>
        <h2 className="text-[clamp(30px,4.5vw,52px)] font-bold tracking-[-0.5px] leading-[1.15] mb-[28px]">
          {CONTACT.headingPrefix}
          <span className="grad">{CONTACT.headingHighlight}</span>
        </h2>
      </Reveal>

      <div className="flex flex-col items-start gap-4">
        {CONTACT.links.map((link) => (
          <Reveal key={link.href}>
            <a
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener' } : {})}
              className="inline-block text-[clamp(15px,2.5vw,28px)] font-semibold text-fg hover:text-accent2 transition-colors no-underline [overflow-wrap:anywhere]"
            >
              {link.label}
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
