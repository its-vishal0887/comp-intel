import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { SalaryQuerySchema } from '../lib/validate';
import { normaliseCompany } from '../lib/normalise';
import { ZodError } from 'zod';
import { Prisma } from '@prisma/client';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const query = SalaryQuerySchema.parse(req.query);
    const { company, role, level, location, sort, order, page, limit } = query;

    // Build where clause with server-side filtering
    const where: Prisma.SalaryWhereInput = {};

    if (company) {
      where.company = { contains: normaliseCompany(company) };
    }

    if (role) {
      where.role = { contains: role.trim() };
    }

    if (level) {
      where.level = level;
    }

    if (location) {
      where.location = { contains: location.trim() };
    }

    const skip = (page - 1) * limit;

    const [salaries, total] = await Promise.all([
      prisma.salary.findMany({
        where,
        orderBy: { [sort]: order },
        skip,
        take: limit,
      }),
      prisma.salary.count({ where }),
    ]);

    return res.json({
      data: salaries,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        error: 'validation_error',
        message: 'Invalid query parameters',
        details: err.errors.map((e) => ({
          field: e.path.join('.'),
          message: e.message,
        })),
      });
    }

    console.error('[salaries] Unexpected error:', err);
    return res.status(500).json({ error: 'internal_error', message: 'Something went wrong' });
  }
});

export default router;
