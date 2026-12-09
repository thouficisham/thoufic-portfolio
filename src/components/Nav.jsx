import { NAV_LINKS, NAV_LOGO } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

export default function Nav({ mode, onToggleTheme }) {
  return (
    <header className="fixed top-0 left-0 w-full z-10 bg-nav border-b border-line [padding:calc(16px+env(safe-area-inset-top,0px))_8vw_16px]">
      <nav aria-label="Primary navigation" className="flex items-center justify-between flex-wrap gap-y-2">
        <a href="#hero" className="grad font-extrabold text-[18px] tracking-[-0.5px] no-underline">
          {NAV_LOGO}
        </a>

        <div className="flex items-center flex-wrap gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="ml-[22px] max-[700px]:ml-[12px] text-[14px] max-[700px]:text-[13px] text-muted hover:text-fg transition-colors no-underline"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle mode={mode} onToggle={onToggleTheme} />
        </div>
      </nav>
    </header>
  );
}
