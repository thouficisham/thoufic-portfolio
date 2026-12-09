import { useEffect, useState } from 'react';
import { NAV_LINKS, NAV_LOGO } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

const SECTION_IDS = ['hero', 'about', 'experience', 'skills', 'education', 'contact'];

export default function Nav({ mode, onToggleTheme, soundEnabled, onToggleSound }) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.IntersectionObserver !== 'function') {
      return undefined;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === 'hero' ? '' : entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-10 bg-nav border-b border-line [padding:calc(16px+env(safe-area-inset-top,0px))_8vw_16px] max-[700px]:[padding:calc(12px+env(safe-area-inset-top,0px))_6vw_10px]">
      <nav
        aria-label="Primary navigation"
        className="flex items-center justify-between flex-wrap gap-y-2"
      >
        <a
          href="#hero"
          className="grad font-extrabold text-[18px] tracking-[-0.5px] no-underline min-[701px]:mr-auto"
        >
          {NAV_LOGO}
        </a>

        <div className="flex items-center min-[701px]:order-2 max-[700px]:order-3 max-[700px]:w-full max-[700px]:justify-between max-[700px]:pt-1 max-[700px]:pb-1.5 max-[700px]:overflow-x-auto">
          {NAV_LINKS.map((link) => {
            const targetId = link.href.slice(1);
            const isActive = activeId === targetId;

            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative ml-[22px] max-[700px]:ml-[12px] max-[700px]:first:ml-0 text-[14px] max-[700px]:text-[13px] whitespace-nowrap ${
                  isActive ? 'text-fg' : 'text-muted hover:text-fg'
                } transition-colors no-underline`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-[-6px] max-[700px]:bottom-[-4px] h-[2px] [background:linear-gradient(90deg,var(--accent),var(--accent2))]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center min-[701px]:order-3 max-[700px]:order-2">
          <ThemeToggle mode={mode} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={onToggleSound}
            aria-label="Toggle sound effects"
            className="ml-[22px] max-[700px]:ml-[12px] rounded-full bg-card border border-line px-[14px] py-[6px] max-[700px]:px-[10px] max-[700px]:py-[5px] text-[13px] max-[700px]:text-[12px] text-fg transition-colors hover:border-[rgba(139,124,255,0.5)] cursor-pointer whitespace-nowrap"
          >
            {soundEnabled ? 'Sound: On' : 'Sound: Off'}
          </button>
        </div>
      </nav>
    </header>
  );
}
