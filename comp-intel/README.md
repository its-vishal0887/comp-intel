# CompIntel — Compensation Intelligence System

Level-first salary intelligence for India's tech industry. Inspired by Levels.fyi.

## Quick Start

```bash
# 1. Install all dependencies
cd comp-intel
npm run install:all

# 2. Set up the database (SQLite, zero-config)
npm run migrate

# 3. Seed with 55+ real salary records
npm run seed

# 4. Run dev servers (frontend + backend concurrently)
npm run dev
```

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Backend | Express.js + TypeScript |
| Database | SQLite (dev) → PostgreSQL (prod) |
| ORM | Prisma |
| Validation | Zod |

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/api/ingest-salary` | Submit a new salary record |
| `GET` | `/api/salaries` | List/filter salaries (paginated) |
| `GET` | `/api/company/:slug` | Company stats + salary list |
| `GET` | `/api/compare?id1=X&id2=Y` | Compare two salary records |

## Switch to PostgreSQL

In `server/.env`:
```
DATABASE_URL="postgresql://user:password@host:5432/compintel"
```

Then run:
```bash
npm run migrate --prefix server
```

## Architecture

```
comp-intel/
├── server/          # Express.js API + Prisma
│   ├── prisma/      # Schema + SQLite DB + seed
│   └── src/
│       ├── routes/  # 4 API routes
│       └── lib/     # normalise, validate, stats, prisma singleton
└── client/          # React + Vite frontend
    └── src/
        ├── pages/   # Home, SalaryTable, Company, Compare
        ├── components/
        └── lib/api.ts
```
