import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, formatINR, companyToSlug } from '../lib/api';
import type { Salary } from '../types/salary';
import { LevelBadge } from '../components/LevelBadge';
import { IngestModal } from '../components/IngestModal';
import { CompanyLogo } from '../components/CompanyLogo';

const COMPANIES = [
  { name: 'Google',    levels: 'L3–L7' },
  { name: 'Amazon',    levels: 'L4–L7' },
  { name: 'Microsoft', levels: 'L3–L6' },
  { name: 'Flipkart',  levels: 'L3–L6' },
  { name: 'Swiggy',    levels: 'L3–L5' },
  { name: 'Razorpay',  levels: 'L3–L5' },
];

function StatBadge({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <p className="text-2xl sm:text-3xl font-bold text-white tabular-nums">{value}</p>
      <p className="text-xs text-[--text-muted] mt-1">{label}</p>
    </div>
  );
}

export function HomePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [recentSalaries, setRecentSalaries] = useState<Salary[]>([]);
  const [stats, setStats] = useState({ total: 0, companies: 0, medianTC: 0 });

  useEffect(() => {
    api.salaries.list({ limit: 5, sort: 'created_at', order: 'desc' }).then((res) => {
      setRecentSalaries(res.data);
      setStats((s) => ({ ...s, total: res.meta.total }));
    }).catch(() => {});

    // Count companies via aggregate trick
    api.salaries.list({ limit: 100 }).then((res) => {
      const companies = new Set(res.data.map((s) => s.company)).size;
      const tcs = res.data.map((s) => s.total_compensation).sort((a, b) => a - b);
      const median = tcs.length ? tcs[Math.floor(tcs.length / 2)] : 0;
      setStats((s) => ({ ...s, companies, medianTC: median }));
    }).catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/salaries?company=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/salaries');
    }
  };

  return (
    <>
      {showModal && (
        <IngestModal onClose={() => setShowModal(false)} onSuccess={() => setShowModal(false)} />
      )}

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A0A0F 0%, #12121A 50%, #120A2A 100%)' }}>
          {/* Background glows */}
          <div className="hero-glow" style={{ top: '-200px', left: '50%', transform: 'translateX(-50%)' }} />
          <div className="hero-glow" style={{ bottom: '-100px', right: '-100px', width: '400px', height: '400px' }} />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-semibold mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-slow" />
              India's Level-First Compensation Intelligence
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-5">
              Know Your Worth{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-violet">
                By Level
              </span>
            </h1>

            <p className="text-[--text-secondary] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Level-standardised compensation data (L3–L7) across India's top tech companies.
              <strong className="text-white"> Not titles. Levels.</strong>
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="flex max-w-xl mx-auto gap-2 mb-6">
              <div className="relative flex-1">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[--text-muted]">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  id="hero-search"
                  className="input-base pl-10 py-3 text-base bg-[#1A1A26] border-white/10"
                  placeholder="Search company, role..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoComplete="off"
                />
              </div>
              <button type="submit" className="btn-primary px-6 py-3 text-base">
                Search
              </button>
            </form>

            {/* Quick level filter */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="text-xs text-[--text-muted]">Browse by level:</span>
              {(['L3', 'L4', 'L5', 'L6', 'L7'] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => navigate(`/salaries?level=${lvl}`)}
                  className="badge border border-white/10 text-[--text-secondary] hover:border-accent/40 hover:text-white transition-all duration-150 cursor-pointer px-3 py-1"
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ── Stats Banner ── */}
        <section className="border-y border-white/5 bg-surface">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-3 gap-6">
            <StatBadge value={stats.total.toString()} label="Salary data points" />
            <StatBadge value={stats.companies.toString()} label="Companies tracked" />
            <StatBadge value={stats.medianTC ? formatINR(stats.medianTC) : '—'} label="Median Total Comp" />
          </div>
        </section>

        {/* ── Why Levels Matter ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Why Levels Matter</h2>
            <p className="text-[--text-secondary] max-w-xl mx-auto">
              "Software Engineer" at Google can mean ₹35L or ₹1.5Cr. The difference? <strong className="text-white">The level.</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: '🎯',
                title: 'Levels over Titles',
                desc: 'L5 at Google ≈ Senior at Amazon ≈ Principal at Infosys. We standardise so you can compare.',
              },
              {
                icon: '💰',
                title: 'Total Compensation',
                desc: 'Base + Bonus + Stock/RSU. Not just base salary. Because equity changes everything.',
              },
              {
                icon: '🔍',
                title: 'Structured & Queryable',
                desc: 'Filter by level, company, role, and location. Sort by TC. Compare two offers side-by-side.',
              },
            ].map((card) => (
              <div key={card.title} className="glass-card glow-hover p-6">
                <div className="text-3xl mb-3">{card.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{card.title}</h3>
                <p className="text-sm text-[--text-secondary] leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Top Companies ── */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Top Companies</h2>
            <button
              onClick={() => navigate('/salaries')}
              className="text-sm text-accent hover:text-accent-light transition-colors"
            >
              View all →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {COMPANIES.map((c) => (
              <button
                key={c.name}
                onClick={() => navigate(`/company/${companyToSlug(c.name)}`)}
                className="glass-card glow-hover p-4 text-left group transition-all duration-200"
              >
                <div className="mb-3">
                  <CompanyLogo
                    company={c.name.toLowerCase()}
                    displayName={c.name}
                    size="md"
                  />
                </div>
                <p className="font-semibold text-white group-hover:text-accent transition-colors text-sm">{c.name}</p>
                <p className="text-xs text-[--text-muted] mt-0.5">{c.levels}</p>
              </button>
            ))}
          </div>
        </section>

        {/* ── Recent Submissions ── */}
        {recentSalaries.length > 0 && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Recent Submissions</h2>
              <button
                onClick={() => navigate('/salaries')}
                className="text-sm text-accent hover:text-accent-light transition-colors"
              >
                View all →
              </button>
            </div>
            <div className="space-y-2">
              {recentSalaries.map((s) => (
                <div
                  key={s.id}
                  className="glass-card glow-hover px-4 py-3 flex items-center justify-between cursor-pointer"
                  onClick={() => navigate(`/company/${companyToSlug(s.company)}`)}
                >
                  <div className="flex items-center gap-3">
                    <CompanyLogo company={s.company} displayName={s.company_display} size="sm" />
                    <LevelBadge level={s.level} />
                    <div>
                      <span className="font-semibold text-white text-sm">{s.company_display}</span>
                      <span className="text-[--text-muted] text-xs mx-2">·</span>
                      <span className="text-[--text-secondary] text-xs">{s.role}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="tc-primary text-sm tabular-nums">{formatINR(s.total_compensation)}</p>
                    <p className="text-[10px] text-[--text-muted]">{s.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Submit CTA ── */}
        <section className="border-t border-white/5 bg-surface">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Contribute Your Data</h2>
            <p className="text-[--text-secondary] mb-6">
              Help build India's most accurate level-based compensation database. Anonymous. Instant.
            </p>
            <button id="home-submit-cta" onClick={() => setShowModal(true)} className="btn-primary text-base px-8 py-3">
              Submit Your Salary
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
