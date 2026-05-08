export interface Salary {
  id: number;
  company: string;
  company_display: string;
  role: string;
  level: string;
  location: string;
  experience_years: number;
  base_salary: number;
  bonus: number;
  stock: number;
  total_compensation: number;
  confidence_score: number;
  created_at: string;
}

export interface SalaryListResponse {
  data: Salary[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface CompanyStats {
  median_tc: number;
  p25_tc: number;
  p75_tc: number;
  level_distribution: Record<string, number>;
  count: number;
  company_display: string;
}

export interface CompanyResponse {
  company: string;
  stats: CompanyStats;
  data: Salary[];
}

export interface CompareFieldDiff {
  a: number;
  b: number;
  delta: number;
  delta_pct: number | null;
}

export interface CompareLevelDiff {
  a: string;
  b: string;
  delta: number;
}

export interface CompareResponse {
  salary_a: Salary;
  salary_b: Salary;
  diff: {
    base_salary: CompareFieldDiff;
    bonus: CompareFieldDiff;
    stock: CompareFieldDiff;
    total_compensation: CompareFieldDiff;
    level: CompareLevelDiff;
  };
}

export interface IngestSalaryPayload {
  company: string;
  role: string;
  level: string;
  location: string;
  experience_years: number;
  base_salary: number;
  bonus?: number;
  stock?: number;
  confidence_score?: number;
}

export type SortField = 'total_compensation' | 'base_salary' | 'experience_years' | 'created_at';
export type SortOrder = 'asc' | 'desc';

export type Level = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6' | 'L7' | 'L8';
export const ALL_LEVELS: Level[] = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'];
