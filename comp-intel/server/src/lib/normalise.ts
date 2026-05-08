/**
 * Normalise company names for consistent storage and querying.
 * Rules:
 *  - Lowercase
 *  - Trim whitespace
 *  - Collapse internal multiple spaces to single space
 *  - Remove trailing/leading special chars
 *
 * Examples:
 *  " Google "  → "google"
 *  "GOOGLE"    → "google"
 *  "Meta Inc." → "meta inc"
 *  "  Flipkart  " → "flipkart"
 */
export function normaliseCompany(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')         // collapse multiple spaces
    .replace(/[^a-z0-9 ]/g, '')   // remove non-alphanumeric except spaces
    .trim();
}

/**
 * Produce a URL-safe slug from a normalised company name.
 * "google india" → "google-india"
 */
export function companySlug(normalised: string): string {
  return normalised.replace(/\s+/g, '-');
}

/**
 * Reverse a slug back to normalised form for DB queries.
 * "google-india" → "google india"
 */
export function slugToNormalised(slug: string): string {
  return slug.replace(/-/g, ' ');
}
