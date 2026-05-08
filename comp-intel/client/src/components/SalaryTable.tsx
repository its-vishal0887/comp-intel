import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Salary, SortField, SortOrder } from '../types/salary';
import { LevelBadge } from './LevelBadge';
import { CompanyLogo } from './CompanyLogo';
import { formatINR, companyToSlug } from '../lib/api';

interface SalaryTableProps {
  salaries: Salary[];
  loading?: boolean;
  sort?: SortField;
  order?: SortOrder;
  onSort?: (field: SortField) => void;
  selectedIds?: number[];
  onSelectToggle?: (id: number) => void;
  emptyMessage?: string;
}

const SORT_FIELDS: { field: SortField; label: string }[] = [
  { field: 'total_compensation', label: 'Total Comp' },
  { field: 'base_salary', label: 'Base' },
  { field: 'experience_years', label: 'Experience' },
];

function SortIcon({ active, order }: { active: boolean; order: SortOrder }) {
  if (!active) {
    return (
      <svg className="w-3.5 h-3.5 text-[--text-muted] opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    );
  }
  return order === 'desc' ? (
    <svg className="w-3.5 h-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  ) : (
    <svg className="w-3.5 h-3.5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
    </svg>
  );
}

function SkeletonRow() {
  return (
    <tr className="border-b border-white/5">
      {[...Array(7)].map((_, i) => (
        <td key={i} className="py-3.5 px-4">
          <div className="h-4 bg-white/5 rounded animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  );
}

export function SalaryTable({
  salaries,
  loading = false,
  sort = 'total_compensation',
  order = 'desc',
  onSort,
  selectedIds = [],
  onSelectToggle,
  emptyMessage = 'No salary data found.',
}: SalaryTableProps) {
  const navigate = useNavigate();

  const handleSort = useCallback(
    (field: SortField) => {
      onSort?.(field);
    },
    [onSort]
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-white/5">
      <table className="data-table min-w-[720px]">
        <thead>
          <tr>
            {onSelectToggle && <th className="w-10 text-center">
              <span className="text-[10px] text-[--text-muted]">CMP</span>
            </th>}
            <th>Company</th>
            <th>Role</th>
            <th>Level</th>
            <th>Location</th>
            <th>
              <button
                className="flex items-center gap-1 group"
                onClick={() => handleSort('experience_years')}
              >
                Exp
                <SortIcon active={sort === 'experience_years'} order={order} />
              </button>
            </th>
            <th>
              <button
                className="flex items-center gap-1 group"
                onClick={() => handleSort('base_salary')}
              >
                Base
                <SortIcon active={sort === 'base_salary'} order={order} />
              </button>
            </th>
            <th>
              <button
                className="flex items-center gap-1 group"
                onClick={() => handleSort('total_compensation')}
              >
                Total Comp
                <SortIcon active={sort === 'total_compensation'} order={order} />
              </button>
            </th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            [...Array(8)].map((_, i) => <SkeletonRow key={i} />)
          ) : salaries.length === 0 ? (
            <tr>
              <td colSpan={onSelectToggle ? 8 : 7} className="py-16 text-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center">
                    <svg className="w-6 h-6 text-[--text-muted]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-[--text-muted] text-sm">{emptyMessage}</p>
                </div>
              </td>
            </tr>
          ) : (
            salaries.map((s) => {
              const isSelected = selectedIds.includes(s.id);
              return (
                <tr
                  key={s.id}
                  className={`${isSelected ? 'bg-accent/5' : ''}`}
                  onClick={() => navigate(`/company/${companyToSlug(s.company)}`)}
                >
                  {onSelectToggle && (
                    <td className="text-center" onClick={(e) => e.stopPropagation()}>
                      <button
                        title={isSelected ? 'Remove from comparison' : 'Add to comparison'}
                        onClick={() => onSelectToggle(s.id)}
                        className={`w-6 h-6 rounded border flex items-center justify-center mx-auto transition-all duration-150
                          ${isSelected
                            ? 'bg-accent border-accent text-white'
                            : 'border-white/15 text-[--text-muted] hover:border-accent/50'
                          }`}
                      >
                        {isSelected ? (
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </button>
                    </td>
                  )}
                  <td>
                    <div className="flex items-center gap-2.5">
                      <CompanyLogo company={s.company} displayName={s.company_display} size="sm" />
                      <span className="font-semibold text-white">{s.company_display}</span>
                    </div>
                  </td>
                  <td className="max-w-[180px] truncate">{s.role}</td>
                  <td><LevelBadge level={s.level} /></td>
                  <td>{s.location}</td>
                  <td className="tabular-nums">{s.experience_years}y</td>
                  <td className="tabular-nums text-[--text-secondary]">{formatINR(s.base_salary)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="tc-primary tabular-nums">{formatINR(s.total_compensation)}</span>
                      <div className="confidence-bar w-12 hidden sm:block">
                        <div
                          className="confidence-fill"
                          style={{ width: `${Math.round(s.confidence_score * 100)}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
