import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api, formatINR } from '../lib/api';
import type { Salary, CompareResponse } from '../types/salary';
import { ComparePanel } from '../components/ComparePanel';
import { LevelBadge } from '../components/LevelBadge';
import { CompanyLogo } from '../components/CompanyLogo';

function SalarySearchSelect({
  label,
  selected,
  onSelect,
  otherId,
}: {
  label: string;
  selected: Salary | null;
  onSelect: (s: Salary) => void;
  otherId?: number;
}) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Salary[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      api.salaries
        .list({ company: query, limit: 10 })
        .then((res) => setResults(res.data.filter((s) => s.id !== otherId)))
        .catch(() => {})
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [query, otherId]);

  if (selected) {
    return (
      <div className="glass-card p-4">
        <p className="text-xs text-[--text-muted] mb-3">{label}</p>
        <div className="flex items-start gap-3">
          <CompanyLogo company={selected.company} displayName={selected.company_display} size="md" />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-white">{selected.company_display}</p>
                <p className="text-sm text-[--text-secondary] mt-0.5">{selected.role}</p>
                <div className="flex items-center gap-2 mt-2">
                  <LevelBadge level={selected.level} size="sm" />
                  <span className="text-xs text-[--text-muted]">{selected.location}</span>
                </div>
                <p className="text-accent font-bold text-lg mt-2 tabular-nums">{formatINR(selected.total_compensation)}</p>
              </div>
              <button
                onClick={() => { onSelect(undefined as any); }}
                className="p-1 rounded text-[--text-muted] hover:text-white hover:bg-white/5 shrink-0"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-4">
      <p className="text-xs text-[--text-muted] mb-2">{label}</p>
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-muted]">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          className="input-base pl-9"
          placeholder="Search company name..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
        />
      </div>

      {open && (query.trim() || results.length > 0) && (
        <div className="mt-2 rounded-lg border border-white/10 bg-[#1A1A26] overflow-hidden">
          {loading ? (
            <div className="p-3 text-sm text-[--text-muted] text-center">Searching...</div>
          ) : results.length === 0 ? (
            <div className="p-3 text-sm text-[--text-muted] text-center">
              {query.trim() ? 'No results found' : 'Type to search'}
            </div>
          ) : (
            results.map((s) => (
              <button
                key={s.id}
                className="w-full text-left px-3 py-2.5 hover:bg-white/5 border-b border-white/5 last:border-0 transition-colors"
                onClick={() => { onSelect(s); setQuery(''); setOpen(false); }}
              >
                <div className="flex items-center gap-2.5">
                  <CompanyLogo company={s.company} displayName={s.company_display} size="xs" />
                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span className="font-semibold text-white text-sm">{s.company_display}</span>
                      <span className="text-[--text-muted] text-xs mx-1.5">·</span>
                      <span className="text-[--text-secondary] text-xs truncate">{s.role}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <LevelBadge level={s.level} />
                      <span className="text-xs font-semibold text-accent tabular-nums">{formatINR(s.total_compensation)}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export function ComparePage() {
  const [searchParams] = useSearchParams();
  const [salaryA, setSalaryA] = useState<Salary | null>(null);
  const [salaryB, setSalaryB] = useState<Salary | null>(null);
  const [result, setResult] = useState<CompareResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pre-populate from URL params
  useEffect(() => {
    const id1 = searchParams.get('id1');
    const id2 = searchParams.get('id2');
    if (id1 && id2) {
      Promise.all([
        api.salaries.list({ limit: 100 }),
      ]).then(([res]) => {
        const a = res.data.find((s) => s.id === parseInt(id1));
        const b = res.data.find((s) => s.id === parseInt(id2));
        if (a) setSalaryA(a);
        if (b) setSalaryB(b);
      }).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!salaryA || !salaryB) {
      setResult(null);
      return;
    }
    setLoading(true);
    setError(null);
    api.compare
      .get(salaryA.id, salaryB.id)
      .then(setResult)
      .catch((err) => setError(err.message || 'Comparison failed'))
      .finally(() => setLoading(false));
  }, [salaryA, salaryB]);

  return (
    <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 w-full">
      {/* Header */}
      <div className="mb-8">
        <nav className="flex items-center gap-2 text-sm text-[--text-muted] mb-4">
          <Link to="/salaries" className="hover:text-white transition-colors">Salaries</Link>
          <span>›</span>
          <span className="text-white">Compare</span>
        </nav>
        <h1 className="text-2xl font-bold text-white">Compare Salaries</h1>
        <p className="text-sm text-[--text-secondary] mt-1">
          Select two salary records to compare base, bonus, stock, and total compensation.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <SalarySearchSelect
          label="Salary A"
          selected={salaryA}
          onSelect={(s) => { setSalaryA(s); setResult(null); }}
          otherId={salaryB?.id}
        />
        <SalarySearchSelect
          label="Salary B"
          selected={salaryB}
          onSelect={(s) => { setSalaryB(s); setResult(null); }}
          otherId={salaryA?.id}
        />
      </div>

      {/* Result */}
      {loading && (
        <div className="glass-card p-12 text-center">
          <div className="flex flex-col items-center gap-3">
            <svg className="animate-spin w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <p className="text-[--text-secondary] text-sm">Comparing salaries...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger/20 text-danger text-sm">
          {error}
        </div>
      )}

      {result && !loading && <ComparePanel result={result} />}

      {!salaryA && !salaryB && !loading && (
        <div className="glass-card p-12 text-center">
          <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          </div>
          <h3 className="text-base font-bold text-white mb-2">Select Two Salaries to Compare</h3>
          <p className="text-sm text-[--text-secondary] mb-4">
            Search for salaries above, or go to the{' '}
            <Link to="/salaries" className="text-accent hover:underline">Salary Table</Link>{' '}
            and select two rows.
          </p>
        </div>
      )}
    </main>
  );
}
