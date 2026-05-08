import { VALID_LEVELS } from './validate';

/**
 * Calculate the median of an array of numbers.
 * Returns 0 for empty arrays.
 */
export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
    : sorted[mid];
}

/**
 * Calculate the Nth percentile of a sorted array.
 */
export function percentile(values: number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.ceil((p / 100) * sorted.length) - 1;
  return sorted[Math.max(0, index)];
}

/**
 * Compute level distribution: count of salaries per level.
 * Returns an object like { L3: 12, L4: 8, L5: 3 }
 */
export function levelDistribution(
  levels: string[]
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const lvl of VALID_LEVELS) {
    counts[lvl] = 0;
  }
  for (const level of levels) {
    if (level in counts) {
      counts[level]++;
    }
  }
  return counts;
}

/**
 * Calculate the level difference between two standardised levels.
 * Returns positive if b > a, negative if a > b, 0 if same.
 * e.g. levelDelta("L3", "L5") = +2
 */
export function levelDelta(levelA: string, levelB: string): number {
  const indexA = VALID_LEVELS.indexOf(levelA as any);
  const indexB = VALID_LEVELS.indexOf(levelB as any);
  if (indexA === -1 || indexB === -1) return 0;
  return indexB - indexA;
}
