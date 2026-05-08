import type { CompareResponse } from '../types/salary';
import { formatINR, formatDelta } from '../lib/api';
import { LevelBadge } from './LevelBadge';
import { CompanyLogo } from './CompanyLogo';

interface ComparePanelProps {
  result: CompareResponse;
}

function DeltaChip({ delta }: { delta: number }) {
  if (delta === 0) return <span className="delta-neutral text-xs font-semibold">—</span>;
  const cls = delta > 0 ? 'delta-positive' : 'delta-negative';
  const icon = delta > 0 ? '↑' : '↓';
  return (
    <span className={`${cls} text-xs font-semibold`}>
      {icon} {formatINR(Math.abs(delta))}
    </span>
  );
}

function PctChip({ pct }: { pct: number | null }) {
  if (pct === null) return null;
  const cls = pct > 0 ? 'text-success' : pct < 0 ? 'text-danger' : 'text-[--text-muted]';
  const sign = pct > 0 ? '+' : '';
  return (
    <span className={`${cls} text-[11px] font-medium`}>
      {sign}{pct}%
    </span>
  );
}

interface CompareRowProps {
  label: string;
  a: number;
  b: number;
  delta: number;
  delta_pct?: number | null;
  highlight?: boolean;
}

function CompareRow({ label, a, b, delta, delta_pct, highlight }: CompareRowProps) {
  return (
    <div className={`grid grid-cols-[1fr_1fr_1fr] gap-4 py-4 px-5 border-b border-white/5 
      ${highlight ? 'bg-accent/5 rounded-lg border-accent/10' : ''}`}>
      <div className="text-center">
        <p className={`tabular-nums font-semibold ${highlight ? 'text-lg text-white' : 'text-[--text-secondary]'}`}>
          {formatINR(a)}
        </p>
      </div>
      <div className="text-center flex flex-col items-center gap-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-[--text-muted]">{label}</p>
        <DeltaChip delta={delta} />
        {delta_pct !== undefined && <PctChip pct={delta_pct} />}
      </div>
      <div className="text-center">
        <p className={`tabular-nums font-semibold ${highlight ? 'text-lg text-white' : 'text-[--text-secondary]'}`}>
          {formatINR(b)}
        </p>
      </div>
    </div>
  );
}

export function ComparePanel({ result }: ComparePanelProps) {
  const { salary_a, salary_b, diff } = result;

  return (
    <div className="glass-card overflow-hidden animate-slide-up">
      {/* Header row */}
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 px-5 py-5 bg-white/[0.02] border-b border-white/5">
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <CompanyLogo company={salary_a.company} displayName={salary_a.company_display} size="md" />
          </div>
          <p className="text-base font-bold text-white">{salary_a.company_display}</p>
          <p className="text-xs text-[--text-secondary] mt-0.5 truncate">{salary_a.role}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <LevelBadge level={salary_a.level} size="md" />
            <span className="text-xs text-[--text-muted]">{salary_a.location}</span>
          </div>
        </div>
        <div className="text-center flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
        </div>
        <div className="text-center">
          <div className="flex justify-center mb-2">
            <CompanyLogo company={salary_b.company} displayName={salary_b.company_display} size="md" />
          </div>
          <p className="text-base font-bold text-white">{salary_b.company_display}</p>
          <p className="text-xs text-[--text-secondary] mt-0.5 truncate">{salary_b.role}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <LevelBadge level={salary_b.level} size="md" />
            <span className="text-xs text-[--text-muted]">{salary_b.location}</span>
          </div>
        </div>
      </div>

      {/* Comparison rows */}
      <div className="divide-y divide-white/5">
        <CompareRow
          label="Base Salary"
          a={diff.base_salary.a}
          b={diff.base_salary.b}
          delta={diff.base_salary.delta}
          delta_pct={diff.base_salary.delta_pct}
        />
        <CompareRow
          label="Bonus"
          a={diff.bonus.a}
          b={diff.bonus.b}
          delta={diff.bonus.delta}
          delta_pct={diff.bonus.delta_pct}
        />
        <CompareRow
          label="Stock / RSU"
          a={diff.stock.a}
          b={diff.stock.b}
          delta={diff.stock.delta}
          delta_pct={diff.stock.delta_pct}
        />
        <CompareRow
          label="Total Comp"
          a={diff.total_compensation.a}
          b={diff.total_compensation.b}
          delta={diff.total_compensation.delta}
          delta_pct={diff.total_compensation.delta_pct}
          highlight
        />
      </div>

      {/* Level delta */}
      <div className="px-5 py-4 bg-white/[0.02] flex items-center justify-center gap-3">
        <LevelBadge level={diff.level.a} size="md" />
        <div className="flex flex-col items-center">
          {diff.level.delta !== 0 ? (
            <>
              <span className="text-[11px] text-[--text-muted] uppercase tracking-wider">Level difference</span>
              <span className={`text-sm font-bold ${diff.level.delta > 0 ? 'text-success' : 'text-danger'}`}>
                {diff.level.delta > 0 ? `+${diff.level.delta}` : diff.level.delta} level{Math.abs(diff.level.delta) > 1 ? 's' : ''}
              </span>
            </>
          ) : (
            <span className="text-sm text-[--text-muted]">Same level</span>
          )}
        </div>
        <LevelBadge level={diff.level.b} size="md" />
      </div>
    </div>
  );
}
