import type { CompanyStats } from '../types/salary';
import { formatINR } from '../lib/api';
import { LevelBadge } from './LevelBadge';

interface CompanyStatsProps {
  stats: CompanyStats;
  company: string;
}

const LEVEL_ORDER = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'];

export function CompanyStatsPanel({ stats, company }: CompanyStatsProps) {
  const levelDist = stats.level_distribution;
  const maxCount = Math.max(...Object.values(levelDist).filter(Boolean), 1);

  const activeLevels = LEVEL_ORDER.filter((l) => (levelDist[l] ?? 0) > 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Median TC */}
      <div className="stat-card glow-hover lg:col-span-1">
        <p className="stat-label">Median Total Comp</p>
        <p className="stat-value">{formatINR(stats.median_tc)}</p>
        <div className="flex gap-4 mt-3 pt-3 border-t border-white/5">
          <div>
            <p className="text-[10px] text-[--text-muted] uppercase tracking-wider">P25</p>
            <p className="text-sm font-semibold text-[--text-secondary]">{formatINR(stats.p25_tc)}</p>
          </div>
          <div>
            <p className="text-[10px] text-[--text-muted] uppercase tracking-wider">P75</p>
            <p className="text-sm font-semibold text-[--text-secondary]">{formatINR(stats.p75_tc)}</p>
          </div>
          <div>
            <p className="text-[10px] text-[--text-muted] uppercase tracking-wider">Count</p>
            <p className="text-sm font-semibold text-[--text-secondary]">{stats.count}</p>
          </div>
        </div>
      </div>

      {/* Level Distribution */}
      <div className="glass-card p-5 lg:col-span-2">
        <p className="stat-label mb-4">Level Distribution</p>
        {activeLevels.length === 0 ? (
          <p className="text-[--text-muted] text-sm">No level data available</p>
        ) : (
          <div className="space-y-3">
            {activeLevels.map((level) => {
              const count = levelDist[level] ?? 0;
              const pct = Math.round((count / maxCount) * 100);
              return (
                <div key={level} className="flex items-center gap-3">
                  <LevelBadge level={level} size="sm" />
                  <div className="flex-1 h-5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-violet transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[--text-secondary] w-6 text-right tabular-nums">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
