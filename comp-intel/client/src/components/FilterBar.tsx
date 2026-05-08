import { useState, useEffect } from 'react';
import type { Level } from '../types/salary';
import { LevelFilterChips } from './LevelBadge';

interface FilterBarProps {
  company: string;
  role: string;
  level: Level | undefined;
  location: string;
  onCompanyChange: (v: string) => void;
  onRoleChange: (v: string) => void;
  onLevelChange: (v: Level | undefined) => void;
  onLocationChange: (v: string) => void;
  totalCount?: number;
}

export function FilterBar({
  company,
  role,
  level,
  location,
  onCompanyChange,
  onRoleChange,
  onLevelChange,
  onLocationChange,
  totalCount,
}: FilterBarProps) {
  const hasFilters = !!(company || role || level || location);

  const clearAll = () => {
    onCompanyChange('');
    onRoleChange('');
    onLevelChange(undefined);
    onLocationChange('');
  };

  return (
    <div className="space-y-4">
      {/* Text filters row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-muted]">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            id="filter-company"
            className="input-base pl-9"
            placeholder="Search company..."
            value={company}
            onChange={(e) => onCompanyChange(e.target.value)}
          />
        </div>

        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-muted]">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <input
            id="filter-role"
            className="input-base pl-9"
            placeholder="Search role..."
            value={role}
            onChange={(e) => onRoleChange(e.target.value)}
          />
        </div>

        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-muted]">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <input
            id="filter-location"
            className="input-base pl-9"
            placeholder="Search location..."
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
          />
        </div>
      </div>

      {/* Level chips + meta row */}
      <div className="flex flex-wrap items-center gap-4 justify-between">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-[--text-muted] uppercase tracking-wider">Level</span>
          <LevelFilterChips selected={level} onChange={onLevelChange} />
        </div>

        <div className="flex items-center gap-3">
          {totalCount !== undefined && (
            <span className="text-xs text-[--text-muted]">
              <span className="text-white font-semibold">{totalCount.toLocaleString()}</span> results
            </span>
          )}
          {hasFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-[--text-muted] hover:text-danger transition-colors duration-150 flex items-center gap-1"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
