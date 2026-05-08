import { useState } from 'react';
import { api } from '../lib/api';
import { ALL_LEVELS } from '../types/salary';

interface IngestModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormState {
  company: string;
  role: string;
  level: string;
  location: string;
  experience_years: string;
  base_salary: string;
  bonus: string;
  stock: string;
  confidence_score: string;
}

const INITIAL: FormState = {
  company: '',
  role: '',
  level: 'L4',
  location: '',
  experience_years: '',
  base_salary: '',
  bonus: '',
  stock: '',
  confidence_score: '0.7',
};

export function IngestModal({ onClose, onSuccess }: IngestModalProps) {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setFieldErrors((fe) => { const copy = { ...fe }; delete copy[field]; return copy; });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});

    try {
      await api.salaries.ingest({
        company: form.company,
        role: form.role,
        level: form.level,
        location: form.location,
        experience_years: parseFloat(form.experience_years),
        base_salary: parseInt(form.base_salary, 10),
        bonus: form.bonus ? parseInt(form.bonus, 10) : 0,
        stock: form.stock ? parseInt(form.stock, 10) : 0,
        confidence_score: parseFloat(form.confidence_score),
      });

      setSuccess(true);
      setTimeout(() => {
        onSuccess?.();
        onClose();
      }, 1500);
    } catch (err: any) {
      if (err.details) {
        const fieldErr: Record<string, string> = {};
        err.details.forEach((d: { field: string; message: string }) => {
          fieldErr[d.field] = d.message;
        });
        setFieldErrors(fieldErr);
      } else {
        setError(err.message || 'Submission failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="glass-card p-8 max-w-md w-full text-center animate-slide-up" onClick={(e) => e.stopPropagation()}>
          <div className="w-16 h-16 rounded-full bg-success/10 border border-success/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Salary Submitted!</h3>
          <p className="text-[--text-secondary] text-sm">Thank you for contributing to compensation transparency.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <div>
            <h2 className="text-lg font-bold text-white">Submit Your Salary</h2>
            <p className="text-xs text-[--text-secondary] mt-0.5">All amounts in INR (₹)</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[--text-muted] hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Error */}
          {error && (
            <div className="p-3 rounded-lg bg-danger/10 border border-danger/20 text-danger text-sm">
              {error}
            </div>
          )}

          {/* Company + Role */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Company *</label>
              <input
                id="ingest-company"
                className={`input-base ${fieldErrors.company ? 'border-danger/50' : ''}`}
                placeholder="e.g. Google"
                value={form.company}
                onChange={update('company')}
                required
              />
              {fieldErrors.company && <p className="text-danger text-[11px] mt-1">{fieldErrors.company}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Role *</label>
              <input
                id="ingest-role"
                className={`input-base ${fieldErrors.role ? 'border-danger/50' : ''}`}
                placeholder="e.g. Software Engineer"
                value={form.role}
                onChange={update('role')}
                required
              />
              {fieldErrors.role && <p className="text-danger text-[11px] mt-1">{fieldErrors.role}</p>}
            </div>
          </div>

          {/* Level + Location */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Level *</label>
              <select
                id="ingest-level"
                className="input-base"
                value={form.level}
                onChange={update('level')}
                required
              >
                {ALL_LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Location *</label>
              <input
                id="ingest-location"
                className={`input-base ${fieldErrors.location ? 'border-danger/50' : ''}`}
                placeholder="e.g. Bangalore"
                value={form.location}
                onChange={update('location')}
                required
              />
            </div>
          </div>

          {/* Experience */}
          <div>
            <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Years of Experience *</label>
            <input
              id="ingest-experience"
              type="number"
              min={0}
              max={50}
              step={0.5}
              className={`input-base ${fieldErrors.experience_years ? 'border-danger/50' : ''}`}
              placeholder="e.g. 5"
              value={form.experience_years}
              onChange={update('experience_years')}
              required
            />
            {fieldErrors.experience_years && <p className="text-danger text-[11px] mt-1">{fieldErrors.experience_years}</p>}
          </div>

          {/* Salary fields */}
          <div className="rounded-lg border border-white/5 bg-white/[0.02] p-4 space-y-3">
            <p className="text-xs font-semibold text-[--text-muted] uppercase tracking-wider">Compensation (Annual, INR ₹)</p>
            <div>
              <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Base Salary *</label>
              <input
                id="ingest-base"
                type="number"
                min={1}
                className={`input-base ${fieldErrors.base_salary ? 'border-danger/50' : ''}`}
                placeholder="e.g. 3500000"
                value={form.base_salary}
                onChange={update('base_salary')}
                required
              />
              {fieldErrors.base_salary && <p className="text-danger text-[11px] mt-1">{fieldErrors.base_salary}</p>}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Bonus <span className="text-[--text-muted]">(optional)</span></label>
                <input
                  id="ingest-bonus"
                  type="number"
                  min={0}
                  className="input-base"
                  placeholder="0"
                  value={form.bonus}
                  onChange={update('bonus')}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[--text-secondary] mb-1.5">Stock/RSU annual <span className="text-[--text-muted]">(optional)</span></label>
                <input
                  id="ingest-stock"
                  type="number"
                  min={0}
                  className="input-base"
                  placeholder="0"
                  value={form.stock}
                  onChange={update('stock')}
                />
              </div>
            </div>
            <div className="pt-2 border-t border-white/5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[--text-muted]">Total Compensation</span>
                <span className="font-bold text-white">
                  {(() => {
                    const tc = (parseInt(form.base_salary || '0') || 0) +
                               (parseInt(form.bonus || '0') || 0) +
                               (parseInt(form.stock || '0') || 0);
                    if (tc === 0) return '—';
                    if (tc >= 10_000_000) return `₹${(tc / 10_000_000).toFixed(2)} Cr`;
                    if (tc >= 100_000) return `₹${(tc / 100_000).toFixed(1)} L`;
                    return `₹${tc.toLocaleString('en-IN')}`;
                  })()}
                </span>
              </div>
            </div>
          </div>

          {/* Confidence */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-medium text-[--text-secondary]">Data Confidence</label>
              <span className="text-xs font-semibold text-accent">{Math.round(parseFloat(form.confidence_score) * 100)}%</span>
            </div>
            <input
              id="ingest-confidence"
              type="range"
              min={0}
              max={1}
              step={0.1}
              className="w-full accent-indigo-500"
              value={form.confidence_score}
              onChange={update('confidence_score')}
            />
            <div className="flex justify-between text-[10px] text-[--text-muted] mt-1">
              <span>Estimated</span>
              <span>Exact (offer letter)</span>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 justify-center">
              Cancel
            </button>
            <button
              id="ingest-submit-btn"
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                'Submit Salary'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
