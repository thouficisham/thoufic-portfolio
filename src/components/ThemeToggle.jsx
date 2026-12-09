const MODE_LABELS = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

export default function ThemeToggle({ mode, onToggle }) {
  const label = `Theme: ${MODE_LABELS[mode] ?? 'System'}`;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      className="ml-[22px] max-[700px]:ml-[12px] rounded-full bg-card border border-line px-[14px] py-[6px] text-[13px] text-fg transition-colors hover:border-[rgba(139,124,255,0.5)] cursor-pointer whitespace-nowrap"
    >
      {label}
    </button>
  );
}
