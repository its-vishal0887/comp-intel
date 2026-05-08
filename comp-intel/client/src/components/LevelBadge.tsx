import type { Level } from '../types/salary';

const LEVEL_STYLES: Record<string, { bg: string; text: string; border: string }> = {
  L1: { bg: 'bg-slate-800',   text: 'text-slate-300',  border: 'border-slate-600' },
  L2: { bg: 'bg-sky-950',     text: 'text-sky-300',    border: 'border-sky-700' },
  L3: { bg: 'bg-blue-950',    text: 'text-blue-300',   border: 'border-blue-700' },
  L4: { bg: 'bg-indigo-950',  text: 'text-indigo-300', border: 'border-indigo-700' },
  L5: { bg: 'bg-violet-950',  text: 'text-violet-300', border: 'border-violet-700' },
  L6: { bg: 'bg-purple-950',  text: 'text-purple-300', border: 'border-purple-700' },
  L7: { bg: 'bg-fuchsia-950', text: 'text-fuchsia-300',border: 'border-fuchsia-700' },
  L8: { bg: 'bg-pink-950',    text: 'text-pink-300',   border: 'border-pink-700' },
};

interface LevelBadgeProps {
  level: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LevelBadge({ level, size = 'sm' }: LevelBadgeProps) {
  const style = LEVEL_STYLES[level] || LEVEL_STYLES['L3'];

  const sizeClass =
    size === 'lg'
      ? 'px-3 py-1 text-sm font-bold'
      : size === 'md'
      ? 'px-2.5 py-0.5 text-xs font-semibold'
      : 'px-2 py-0.5 text-[11px] font-semibold';

  return (
    <span
      className={`inline-flex items-center rounded-full border ${style.bg} ${style.text} ${style.border} ${sizeClass} tracking-wide`}
    >
      {level}
    </span>
  );
}

/** A row of clickable level chip filters */
interface LevelFilterChipsProps {
  selected: Level | undefined;
  onChange: (level: Level | undefined) => void;
}

export function LevelFilterChips({ selected, onChange }: LevelFilterChipsProps) {
  const levels: Level[] = ['L3', 'L4', 'L5', 'L6', 'L7'];

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange(undefined)}
        className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150
          ${!selected
            ? 'bg-accent text-white border-accent'
            : 'bg-transparent text-[--text-muted] border-white/10 hover:border-accent/40 hover:text-white'
          }`}
      >
        All
      </button>
      {levels.map((lvl) => {
        const style = LEVEL_STYLES[lvl];
        const isActive = selected === lvl;
        return (
          <button
            key={lvl}
            onClick={() => onChange(isActive ? undefined : lvl)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150
              ${isActive
                ? `${style.bg} ${style.text} ${style.border}`
                : 'bg-transparent text-[--text-muted] border-white/10 hover:border-accent/40 hover:text-white'
              }`}
          >
            {lvl}
          </button>
        );
      })}
    </div>
  );
}
