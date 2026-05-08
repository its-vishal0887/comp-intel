import { PrismaClient } from '@prisma/client';
import { normaliseCompany } from '../src/lib/normalise';

const prisma = new PrismaClient();

interface SeedEntry {
  company: string;
  role: string;
  level: string;
  location: string;
  experience_years: number;
  base_salary: number;
  bonus: number;
  stock: number;
  confidence_score: number;
}

const entries: SeedEntry[] = [
  // Google India
  { company: 'Google', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 1.5, base_salary: 2800000, bonus: 280000, stock: 1200000, confidence_score: 0.9 },
  { company: 'Google', role: 'Software Engineer', level: 'L4', location: 'Bangalore', experience_years: 4, base_salary: 4500000, bonus: 675000, stock: 3600000, confidence_score: 0.9 },
  { company: 'Google', role: 'Software Engineer', level: 'L5', location: 'Bangalore', experience_years: 7, base_salary: 6500000, bonus: 1170000, stock: 7200000, confidence_score: 0.95 },
  { company: 'Google', role: 'Software Engineer', level: 'L6', location: 'Bangalore', experience_years: 11, base_salary: 9000000, bonus: 1800000, stock: 14400000, confidence_score: 0.85 },
  { company: 'Google', role: 'Staff Software Engineer', level: 'L7', location: 'Bangalore', experience_years: 15, base_salary: 12000000, bonus: 2800000, stock: 24000000, confidence_score: 0.8 },
  { company: 'Google', role: 'Product Manager', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 5000000, bonus: 800000, stock: 4000000, confidence_score: 0.85 },
  { company: 'Google', role: 'Product Manager', level: 'L5', location: 'Bangalore', experience_years: 8, base_salary: 7500000, bonus: 1500000, stock: 8000000, confidence_score: 0.8 },
  { company: 'Google', role: 'Data Scientist', level: 'L4', location: 'Hyderabad', experience_years: 4, base_salary: 4200000, bonus: 630000, stock: 3200000, confidence_score: 0.85 },

  // Microsoft India
  { company: 'Microsoft', role: 'Software Engineer II', level: 'L4', location: 'Hyderabad', experience_years: 3.5, base_salary: 3500000, bonus: 525000, stock: 2500000, confidence_score: 0.9 },
  { company: 'Microsoft', role: 'Senior Software Engineer', level: 'L5', location: 'Hyderabad', experience_years: 7, base_salary: 5500000, bonus: 990000, stock: 5500000, confidence_score: 0.9 },
  { company: 'Microsoft', role: 'Principal Engineer', level: 'L6', location: 'Hyderabad', experience_years: 12, base_salary: 8000000, bonus: 1600000, stock: 12000000, confidence_score: 0.85 },
  { company: 'Microsoft', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 1, base_salary: 2500000, bonus: 250000, stock: 800000, confidence_score: 0.85 },
  { company: 'Microsoft', role: 'Program Manager', level: 'L4', location: 'Hyderabad', experience_years: 4, base_salary: 3800000, bonus: 570000, stock: 2800000, confidence_score: 0.8 },

  // Amazon India
  { company: 'Amazon', role: 'Software Development Engineer I', level: 'L4', location: 'Bangalore', experience_years: 2, base_salary: 3000000, bonus: 300000, stock: 1200000, confidence_score: 0.9 },
  { company: 'Amazon', role: 'Software Development Engineer II', level: 'L5', location: 'Bangalore', experience_years: 5, base_salary: 4800000, bonus: 480000, stock: 4000000, confidence_score: 0.9 },
  { company: 'Amazon', role: 'Senior SDE', level: 'L6', location: 'Bangalore', experience_years: 9, base_salary: 7500000, bonus: 750000, stock: 10000000, confidence_score: 0.85 },
  { company: 'Amazon', role: 'Principal SDE', level: 'L7', location: 'Hyderabad', experience_years: 14, base_salary: 11000000, bonus: 1650000, stock: 20000000, confidence_score: 0.8 },
  { company: 'Amazon', role: 'Data Engineer', level: 'L5', location: 'Bangalore', experience_years: 6, base_salary: 4500000, bonus: 450000, stock: 3500000, confidence_score: 0.8 },

  // Flipkart
  { company: 'Flipkart', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2200000, bonus: 330000, stock: 600000, confidence_score: 0.85 },
  { company: 'Flipkart', role: 'Software Engineer', level: 'L4', location: 'Bangalore', experience_years: 4.5, base_salary: 3500000, bonus: 525000, stock: 2000000, confidence_score: 0.85 },
  { company: 'Flipkart', role: 'Senior Engineer', level: 'L5', location: 'Bangalore', experience_years: 8, base_salary: 5000000, bonus: 800000, stock: 5000000, confidence_score: 0.8 },
  { company: 'Flipkart', role: 'Staff Engineer', level: 'L6', location: 'Bangalore', experience_years: 12, base_salary: 7000000, bonus: 1400000, stock: 10000000, confidence_score: 0.75 },
  { company: 'Flipkart', role: 'Product Manager', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 4000000, bonus: 800000, stock: 3000000, confidence_score: 0.8 },

  // Swiggy
  { company: 'Swiggy', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 1.5, base_salary: 1800000, bonus: 270000, stock: 400000, confidence_score: 0.8 },
  { company: 'Swiggy', role: 'Software Engineer', level: 'L4', location: 'Bangalore', experience_years: 4, base_salary: 3000000, bonus: 450000, stock: 1500000, confidence_score: 0.8 },
  { company: 'Swiggy', role: 'Senior Engineer', level: 'L5', location: 'Bangalore', experience_years: 7, base_salary: 4500000, bonus: 720000, stock: 4000000, confidence_score: 0.8 },
  { company: 'Swiggy', role: 'Data Scientist', level: 'L4', location: 'Bangalore', experience_years: 3.5, base_salary: 2800000, bonus: 420000, stock: 1200000, confidence_score: 0.75 },

  // CRED
  { company: 'CRED', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2500000, bonus: 375000, stock: 800000, confidence_score: 0.8 },
  { company: 'CRED', role: 'Senior Engineer', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 4000000, bonus: 600000, stock: 3000000, confidence_score: 0.8 },
  { company: 'CRED', role: 'Staff Engineer', level: 'L5', location: 'Bangalore', experience_years: 9, base_salary: 6000000, bonus: 1200000, stock: 7000000, confidence_score: 0.75 },

  // Meesho
  { company: 'Meesho', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2000000, bonus: 300000, stock: 600000, confidence_score: 0.75 },
  { company: 'Meesho', role: 'Senior Engineer', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 3500000, bonus: 525000, stock: 2500000, confidence_score: 0.75 },
  { company: 'Meesho', role: 'Product Manager', level: 'L4', location: 'Bangalore', experience_years: 4, base_salary: 3800000, bonus: 760000, stock: 2000000, confidence_score: 0.75 },

  // Zepto
  { company: 'Zepto', role: 'Software Engineer', level: 'L3', location: 'Mumbai', experience_years: 1.5, base_salary: 2200000, bonus: 330000, stock: 700000, confidence_score: 0.75 },
  { company: 'Zepto', role: 'Senior Engineer', level: 'L4', location: 'Mumbai', experience_years: 4.5, base_salary: 3800000, bonus: 570000, stock: 3000000, confidence_score: 0.75 },
  { company: 'Zepto', role: 'Staff Engineer', level: 'L5', location: 'Mumbai', experience_years: 8, base_salary: 5500000, bonus: 1100000, stock: 7000000, confidence_score: 0.7 },

  // Razorpay
  { company: 'Razorpay', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2400000, bonus: 360000, stock: 800000, confidence_score: 0.8 },
  { company: 'Razorpay', role: 'Senior Software Engineer', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 4000000, bonus: 600000, stock: 3500000, confidence_score: 0.8 },
  { company: 'Razorpay', role: 'Staff Engineer', level: 'L5', location: 'Bangalore', experience_years: 9, base_salary: 6500000, bonus: 1300000, stock: 8000000, confidence_score: 0.75 },

  // PhonePe
  { company: 'PhonePe', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2600000, bonus: 390000, stock: 900000, confidence_score: 0.8 },
  { company: 'PhonePe', role: 'Senior Engineer', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 4200000, bonus: 630000, stock: 4000000, confidence_score: 0.8 },
  { company: 'PhonePe', role: 'Principal Engineer', level: 'L5', location: 'Bangalore', experience_years: 9, base_salary: 6800000, bonus: 1360000, stock: 9000000, confidence_score: 0.75 },

  // Infosys (traditional IT)
  { company: 'Infosys', role: 'Systems Engineer', level: 'L2', location: 'Bangalore', experience_years: 1, base_salary: 650000, bonus: 65000, stock: 0, confidence_score: 0.9 },
  { company: 'Infosys', role: 'Senior Systems Engineer', level: 'L3', location: 'Pune', experience_years: 3, base_salary: 1000000, bonus: 100000, stock: 0, confidence_score: 0.9 },
  { company: 'Infosys', role: 'Technology Analyst', level: 'L4', location: 'Hyderabad', experience_years: 6, base_salary: 1600000, bonus: 160000, stock: 0, confidence_score: 0.85 },
  { company: 'Infosys', role: 'Technical Lead', level: 'L5', location: 'Chennai', experience_years: 9, base_salary: 2500000, bonus: 375000, stock: 0, confidence_score: 0.85 },

  // TCS
  { company: 'TCS', role: 'Software Engineer', level: 'L2', location: 'Pune', experience_years: 1, base_salary: 700000, bonus: 70000, stock: 0, confidence_score: 0.9 },
  { company: 'TCS', role: 'IT Analyst', level: 'L3', location: 'Chennai', experience_years: 4, base_salary: 1100000, bonus: 110000, stock: 0, confidence_score: 0.9 },
  { company: 'TCS', role: 'Assistant Consultant', level: 'L4', location: 'Bangalore', experience_years: 7, base_salary: 1800000, bonus: 270000, stock: 0, confidence_score: 0.85 },

  // Atlassian
  { company: 'Atlassian', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2800000, bonus: 280000, stock: 2000000, confidence_score: 0.85 },
  { company: 'Atlassian', role: 'Senior Software Engineer', level: 'L4', location: 'Bangalore', experience_years: 6, base_salary: 4500000, bonus: 675000, stock: 5000000, confidence_score: 0.85 },

  // Uber India
  { company: 'Uber', role: 'Software Engineer II', level: 'L4', location: 'Bangalore', experience_years: 3, base_salary: 3800000, bonus: 760000, stock: 3000000, confidence_score: 0.85 },
  { company: 'Uber', role: 'Senior Software Engineer', level: 'L5', location: 'Bangalore', experience_years: 7, base_salary: 6000000, bonus: 1200000, stock: 7500000, confidence_score: 0.8 },

  // Groww
  { company: 'Groww', role: 'Software Engineer', level: 'L3', location: 'Bangalore', experience_years: 2, base_salary: 2300000, bonus: 345000, stock: 700000, confidence_score: 0.75 },
  { company: 'Groww', role: 'Senior Engineer', level: 'L4', location: 'Bangalore', experience_years: 5, base_salary: 3800000, bonus: 570000, stock: 3000000, confidence_score: 0.75 },

  // BrowserStack
  { company: 'BrowserStack', role: 'Software Engineer', level: 'L3', location: 'Mumbai', experience_years: 2, base_salary: 2000000, bonus: 300000, stock: 500000, confidence_score: 0.75 },
  { company: 'BrowserStack', role: 'Senior Engineer', level: 'L4', location: 'Mumbai', experience_years: 5, base_salary: 3500000, bonus: 525000, stock: 2000000, confidence_score: 0.75 },
];

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.salary.deleteMany();

  let created = 0;
  for (const entry of entries) {
    const companyNorm = normaliseCompany(entry.company);
    const total_compensation = entry.base_salary + entry.bonus + entry.stock;

    await prisma.salary.create({
      data: {
        company: companyNorm,
        company_display: entry.company,
        role: entry.role,
        level: entry.level,
        location: entry.location,
        experience_years: entry.experience_years,
        base_salary: entry.base_salary,
        bonus: entry.bonus,
        stock: entry.stock,
        total_compensation,
        confidence_score: entry.confidence_score,
      },
    });
    created++;
  }

  console.log(`✅ Seeded ${created} salary records across ${new Set(entries.map(e => e.company)).size} companies`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
