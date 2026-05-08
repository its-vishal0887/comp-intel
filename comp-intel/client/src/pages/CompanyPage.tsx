import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api, companyToSlug } from '../lib/api';
import type { CompanyResponse } from '../types/salary';
import { CompanyStatsPanel } from '../components/CompanyStats';
import { SalaryTable } from '../components/SalaryTable';
import { CompanyLogo } from '../components/CompanyLogo';

export function CompanyPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [data, setData] = useState<CompanyResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError(null);

    api.company
      .get(slug)
      .then(setData)
      .catch((err) => {
        setError(err.message || 'Company not found');
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleSelectToggle = (id: number) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  };

  const handleCompare = () => {
    if (selectedIds.length === 2) {
      navigate(`/compare?id1=${selectedIds[0]}&id2=${selectedIds[1]}`);
    }
  };

  // ── Loading ──
  if (loading) {
    return (
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full">
        <div className="space-y-4">
          <div className="h-10 w-48 bg-white/5 rounded-xl animate-pulse" />
          <div className="grid grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-32 bg-white/5 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-64 bg-white/5 rounded-xl animate-pulse" />
        </div>
      </main>
    );
  }

  // ── Error ──
  if (error) {
    return (
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-danger/10 border border-danger/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Company Not Found</h2>
          <p className="text-[--text-secondary] mb-6 text-sm">{error}</p>
          <Link to="/salaries" className="btn-primary">
            ← Back to Salaries
          </Link>
        </div>
      </main>
    );
  }

  if (!data) return null;

  const { stats, data: salaries } = data;

  return (
    <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 py-8 w-full animate-slide-up">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[--text-muted] mb-6">
        <Link to="/salaries" className="hover:text-white transition-colors">Salaries</Link>
        <span>›</span>
        <span className="text-white">{stats.company_display}</span>
      </nav>

      {/* Company header */}
      <div className="flex items-center gap-4 mb-8">
        <CompanyLogo company={data.company} displayName={stats.company_display} size="lg" />
        <div>
          <h1 className="text-3xl font-extrabold text-white">{stats.company_display}</h1>
          <p className="text-sm text-[--text-muted] mt-0.5">
            {stats.count} salary {stats.count === 1 ? 'entry' : 'entries'} across levels L1–L8
          </p>
        </div>
        <div className="ml-auto">
          <Link
            to={`/compare?company=${encodeURIComponent(stats.company_display)}`}
            className="btn-ghost text-sm"
          >
            Compare →
          </Link>
        </div>
      </div>

      {/* Stats panel */}
      <div className="mb-8">
        <CompanyStatsPanel stats={stats} company={data.company} />
      </div>

      {/* Salary list */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-white">All Salaries</h2>
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[--text-secondary]">{selectedIds.length}/2 selected</span>
              <button
                onClick={handleCompare}
                disabled={selectedIds.length < 2}
                className="btn-primary text-xs py-1.5 px-3 disabled:opacity-50"
              >
                Compare
              </button>
            </div>
          )}
        </div>

        <SalaryTable
          salaries={salaries}
          loading={false}
          selectedIds={selectedIds}
          onSelectToggle={handleSelectToggle}
          emptyMessage="No salary data for this company yet."
        />
      </div>
    </main>
  );
}
