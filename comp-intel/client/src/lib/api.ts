import type {
  SalaryListResponse,
  CompanyResponse,
  CompareResponse,
  IngestSalaryPayload,
  SortField,
  SortOrder,
  Level,
} from '../types/salary';

const BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    throw Object.assign(new Error(data.message || 'API Error'), {
      status: res.status,
      code: data.error,
      details: data.details,
    });
  }

  return data as T;
}

export interface SalaryFilters {
  company?: string;
  role?: string;
  level?: Level;
  location?: string;
  sort?: SortField;
  order?: SortOrder;
  page?: number;
  limit?: number;
}

export const api = {
  salaries: {
    list(filters: SalaryFilters = {}): Promise<SalaryListResponse> {
      const params = new URLSearchParams();
      if (filters.company)  params.set('company',  filters.company);
      if (filters.role)     params.set('role',     filters.role);
      if (filters.level)    params.set('level',    filters.level);
      if (filters.location) params.set('location', filters.location);
      if (filters.sort)     params.set('sort',     filters.sort);
      if (filters.order)    params.set('order',    filters.order);
      if (filters.page)     params.set('page',     String(filters.page));
      if (filters.limit)    params.set('limit',    String(filters.limit));
      return request<SalaryListResponse>(`${BASE}/salaries?${params}`);
    },

    ingest(payload: IngestSalaryPayload) {
      return request(`${BASE}/ingest-salary`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
  },

  company: {
    get(slug: string): Promise<CompanyResponse> {
      return request<CompanyResponse>(`${BASE}/company/${encodeURIComponent(slug)}`);
    },
  },

  compare: {
    get(id1: number, id2: number): Promise<CompareResponse> {
      return request<CompareResponse>(`${BASE}/compare?id1=${id1}&id2=${id2}`);
    },
  },
};

/** Format an INR number as ₹X.X L or ₹X Cr */
export function formatINR(amount: number): string {
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(1)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(1)} L`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

/** Format a delta with +/- prefix */
export function formatDelta(delta: number): string {
  const formatted = formatINR(Math.abs(delta));
  if (delta > 0) return `+${formatted}`;
  if (delta < 0) return `-${formatted}`;
  return '—';
}

/** Produce a URL slug from company name */
export function companyToSlug(company: string): string {
  return company.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}
