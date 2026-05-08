import { Router, Request, Response } from 'express';
import { prisma } from '../lib/prisma';
import { slugToNormalised } from '../lib/normalise';
import { median, levelDistribution, percentile } from '../lib/stats';

const router = Router();

router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    const companyNorm = slugToNormalised(decodeURIComponent(slug));

    const salaries = await prisma.salary.findMany({
      where: { company: { contains: companyNorm } },
      orderBy: { total_compensation: 'desc' },
    });

    if (salaries.length === 0) {
      return res.status(404).json({
        error: 'not_found',
        message: `No salary data found for company: ${companyNorm}`,
      });
    }

    const totalComps = salaries.map((s) => s.total_compensation);
    const levels = salaries.map((s) => s.level);

    const stats = {
      median_tc: median(totalComps),
      p25_tc: percentile(totalComps, 25),
      p75_tc: percentile(totalComps, 75),
      level_distribution: levelDistribution(levels),
      count: salaries.length,
      company_display: salaries[0].company_display,
    };

    return res.json({
      company: companyNorm,
      stats,
      data: salaries,
    });
  } catch (err) {
    console.error('[company] Unexpected error:', err);
    return res.status(500).json({ error: 'internal_error', message: 'Something went wrong' });
  }
});

export default router;
