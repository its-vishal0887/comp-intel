import { useState, useEffect, useCallback, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import type { Salary, SortField, SortOrder, Level } from '../types/salary';
import { FilterBar } from '../components/FilterBar';
import { SalaryTable } from '../components/SalaryTable';
import { IngestModal } from '../components/IngestModal';

const PAGE_SIZE = 25;

export function SalaryTablePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Filters from URL
  const [company, setCompany] = useState(searchParams.get('company') || '');
  const [role, setRole] = useState(searchParams.get('role') || '');
  const [level, setLevel] = useState<Level | undefined>((searchParams.get('level') as Level) || undefined);
  const [location, setLocation] = useState(searchParams.get('location') || '');

  const [sort, setSort] = useState<SortField>('total_compensation');
  const [order, setOrder] = useState<SortOrder>('desc');
  const [page, setPage] = useState(1);

  const [salaries, setSalaries] = useState<Salary[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [showModal, setShowModal] = useState(false);

  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  const fetchSalaries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.salaries.list({
        company: company || undefined,
        role: role || undefined,
        level,
        location: location || undefined,
        sort,
        order,
        page,
        limit: PAGE_SIZE,
      });
      setSalaries(res.data);
      setTotal(res.meta.total);
      setPages(res.meta.pages);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [company, role, level, location, sort, order, page]);

  // Single unified fetch — debounced for text filter changes
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchSalaries();
    }, 300);
    return () => clearTimeout(debounceRef.current);
  }, [company, role, level, location, sort, order, page]);

  const handleSort = (field: SortField) => {
    if (field === sort) {
      setOrder((o) => (o === 'desc' ? 'asc' : 'desc'));
    } else {
      setSort(field);
      setOrder('desc');
    }
    setPage(1);
  };

  const handleSelectToggle = (id: number) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id]; // keep last 2
      return [...prev, id];
    });
  };

  const handleCompare = () => {
    if (selectedIds.length === 2) {
      navigate(`/compare?id1=${selectedIds[0]}&id2=${selectedIds[1]}`);
    }
  };

  return (
    <>
      {showModal && (
        <IngestModal
          onClose={() => setShowModal(false)}
          onSuccess={() => { setShowModal(false); fetchSalaries(); }}
        />
      )}

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-8 w-full">
        {/* Page header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Salary Intelligence</h1>
            <p className="text-sm text-[--text-secondary] mt-1">Level-standardised compensation data, India tech</p>
          </div>
          <button id="salary-table-submit-btn" onClick={() => setShowModal(true)} className="btn-primary shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Submit Salary
          </button>
        </div>

        {/* Filters */}
        <div className="glass-card p-4 mb-4">
          <FilterBar
            company={company}
            role={role}
            level={level}
            location={location}
            onCompanyChange={setCompany}
            onRoleChange={setRole}
            onLevelChange={setLevel}
            onLocationChange={setLocation}
            totalCount={total}
          />
        </div>

        {/* Compare action bar */}
        {selectedIds.length > 0 && (
          <div className="flex items-center justify-between gap-3 p-3 mb-4 rounded-lg bg-accent/10 border border-accent/20 animate-fade-in">
            <p className="text-sm text-[--text-secondary]">
              <span className="text-white font-semibold">{selectedIds.length}</span> of 2 salaries selected for comparison
            </p>
            <div className="flex gap-2">
              <button onClick={() => setSelectedIds([])} className="btn-ghost text-xs py-1.5 px-3">
                Clear
              </button>
              <button
                id="compare-btn"
                onClick={handleCompare}
                disabled={selectedIds.length < 2}
                className="btn-primary text-xs py-1.5 px-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Compare →
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <SalaryTable
          salaries={salaries}
          loading={loading}
          sort={sort}
          order={order}
          onSort={handleSort}
          selectedIds={selectedIds}
          onSelectToggle={handleSelectToggle}
          emptyMessage="No salaries match your filters. Try adjusting them."
        />

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="btn-ghost px-3 py-1.5 text-sm disabled:opacity-30"
            >
              ← Prev
            </button>
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(pages, 7) }, (_, i) => {
                const p = i + 1;
                return (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-sm font-medium transition-all duration-150
                      ${p === page
                        ? 'bg-accent text-white'
                        : 'text-[--text-muted] hover:text-white hover:bg-white/5'
                      }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page === pages}
              className="btn-ghost px-3 py-1.5 text-sm disabled:opacity-30"
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </>
  );
}
