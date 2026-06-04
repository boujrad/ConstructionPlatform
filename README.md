# Construction Project Manager Morocco

SaaS platform for construction project management, designed for Moroccan construction workflows.

## Stack

- Backend: NestJS
- Frontend: Next.js App Router
- Database: PostgreSQL + Prisma
- Monorepo: pnpm + Turbo
- Deployment: Docker Compose

## Quick start

```bash
pnpm install
copy .env.example .env
pnpm docker:up
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Frontend: http://localhost:3000  
Backend API: http://localhost:3001/api/health

## Project structure

```text
apps/backend     NestJS REST API
apps/frontend    Next.js dashboard
packages/db      Prisma schema and seed
packages/shared  Shared types and constants
deploy           Deployment documentation
```
