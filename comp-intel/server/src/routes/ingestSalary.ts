import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { normaliseCompany } from '../lib/normalise';
import { IngestSalarySchema } from '../lib/validate';
import { ZodError } from 'zod';

const router = Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    // 1. Validate incoming payload
    const parsed = IngestSalarySchema.parse(req.body);

    const {
      company,
      role,
      level,
      location,
      experience_years,
      base_salary,
      bonus,
      stock,
      confidence_score,
    } = parsed;

    // 2. Normalise company
    const companyNorm = normaliseCompany(company);

    if (!companyNorm || companyNorm.length < 1) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Company name is invalid after normalisation',
      });
    }

    // 3. Recompute total — never trust client-provided total
    const total_compensation = base_salary + bonus + stock;

    // 4. Duplicate detection: same company+role+level+location submitted in last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const duplicate = await prisma.salary.findFirst({
      where: {
        company: companyNorm,
        role: role.toLowerCase().trim(),
        level,
        location: location.toLowerCase().trim(),
        created_at: { gte: sevenDaysAgo },
      },
    });

    if (duplicate) {
      return res.status(409).json({
        error: 'duplicate_entry',
        message: 'A very similar entry was submitted recently. Please wait before resubmitting.',
        existing_id: duplicate.id,
      });
    }

    // 5. Store
    const salary = await prisma.salary.create({
      data: {
        company: companyNorm,
        company_display: company.trim(),
        role: role.trim(),
        level,
        location: location.trim(),
        experience_years,
        base_salary,
        bonus,
        stock,
        total_compensation,
        confidence_score,
      },
    });

    return res.status(201).json({
      message: 'Salary submitted successfully',
      data: salary,
    });
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Invalid input data',
        details: err.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      });
    }

    console.error('[ingest-salary] Unexpected error:', err);
    return res.status(500).json({ error: 'internal_error', message: 'Something went wrong' });
  }
});

export default router;
