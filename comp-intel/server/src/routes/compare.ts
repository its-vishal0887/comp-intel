import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { CompareQuerySchema } from '../lib/validate';
import { levelDelta } from '../lib/stats';
import { ZodError } from 'zod';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { id1, id2 } = CompareQuerySchema.parse(req.query);

    if (id1 === id2) {
      return res.status(400).json({
        error: 'invalid_comparison',
        message: 'Cannot compare a salary entry with itself',
      });
    }

    const [salaryA, salaryB] = await Promise.all([
      prisma.salary.findUnique({ where: { id: id1 } }),
      prisma.salary.findUnique({ where: { id: id2 } }),
    ]);

    if (!salaryA) {
      return res.status(404).json({ error: 'not_found', message: `Salary with id ${id1} not found` });
    }
    if (!salaryB) {
      return res.status(404).json({ error: 'not_found', message: `Salary with id ${id2} not found` });
    }

    const diff = {
      base_salary: {
        a: salaryA.base_salary,
        b: salaryB.base_salary,
        delta: salaryB.base_salary - salaryA.base_salary,
        delta_pct: Math.round(((salaryB.base_salary - salaryA.base_salary) / salaryA.base_salary) * 100),
      },
      bonus: {
        a: salaryA.bonus,
        b: salaryB.bonus,
        delta: salaryB.bonus - salaryA.bonus,
        delta_pct: salaryA.bonus > 0
          ? Math.round(((salaryB.bonus - salaryA.bonus) / salaryA.bonus) * 100)
          : null,
      },
      stock: {
        a: salaryA.stock,
        b: salaryB.stock,
        delta: salaryB.stock - salaryA.stock,
        delta_pct: salaryA.stock > 0
          ? Math.round(((salaryB.stock - salaryA.stock) / salaryA.stock) * 100)
          : null,
      },
      total_compensation: {
        a: salaryA.total_compensation,
        b: salaryB.total_compensation,
        delta: salaryB.total_compensation - salaryA.total_compensation,
        delta_pct: Math.round(
          ((salaryB.total_compensation - salaryA.total_compensation) / salaryA.total_compensation) * 100
        ),
      },
      level: {
        a: salaryA.level,
        b: salaryB.level,
        delta: levelDelta(salaryA.level, salaryB.level),
      },
    };

    return res.json({
      salary_a: salaryA,
      salary_b: salaryB,
      diff,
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

    console.error('[compare] Unexpected error:', err);
    return res.status(500).json({ error: 'internal_error', message: 'Something went wrong' });
  }
});

export default router;
