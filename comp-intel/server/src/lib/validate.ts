import { z } from 'zod';

export const VALID_LEVELS = ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'] as const;
export type Level = typeof VALID_LEVELS[number];

export const IngestSalarySchema = z.object({
  company: z
    .string()
    .min(1, 'Company is required')
    .max(100, 'Company name too long')
    .trim(),

  role: z
    .string()
    .min(1, 'Role is required')
    .max(150, 'Role name too long')
    .trim(),

  level: z.enum(VALID_LEVELS, {
    errorMap: () => ({ message: `Level must be one of: ${VALID_LEVELS.join(', ')}` }),
  }),

  location: z
    .string()
    .min(1, 'Location is required')
    .max(100, 'Location too long')
    .trim(),

  experience_years: z
    .number({ invalid_type_error: 'Experience years must be a number' })
    .min(0, 'Experience cannot be negative')
    .max(50, 'Experience years seems unrealistically high')
    .multipleOf(0.5, 'Experience must be in 0.5-year increments'),

  base_salary: z
    .number({ invalid_type_error: 'Base salary must be a number' })
    .int('Base salary must be a whole number')
    .positive('Base salary must be greater than zero')
    .max(100_000_000, 'Base salary seems unrealistically high'),

  bonus: z
    .number({ invalid_type_error: 'Bonus must be a number' })
    .int('Bonus must be a whole number')
    .min(0, 'Bonus cannot be negative')
    .max(100_000_000, 'Bonus seems unrealistically high')
    .optional()
    .default(0),

  stock: z
    .number({ invalid_type_error: 'Stock must be a number' })
    .int('Stock must be a whole number')
    .min(0, 'Stock cannot be negative')
    .max(500_000_000, 'Stock seems unrealistically high')
    .optional()
    .default(0),

  confidence_score: z
    .number()
    .min(0, 'Confidence must be between 0 and 1')
    .max(1, 'Confidence must be between 0 and 1')
    .optional()
    .default(0.5),
});

export type IngestSalaryInput = z.infer<typeof IngestSalarySchema>;

export const SalaryQuerySchema = z.object({
  company: z.string().optional(),
  role: z.string().optional(),
  level: z.enum(VALID_LEVELS).optional(),
  location: z.string().optional(),
  sort: z.enum(['total_compensation', 'base_salary', 'experience_years', 'created_at']).optional().default('total_compensation'),
  order: z.enum(['asc', 'desc']).optional().default('desc'),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(25),
});

export type SalaryQuery = z.infer<typeof SalaryQuerySchema>;

export const CompareQuerySchema = z.object({
  id1: z.coerce.number().int().positive('id1 must be a positive integer'),
  id2: z.coerce.number().int().positive('id2 must be a positive integer'),
});
