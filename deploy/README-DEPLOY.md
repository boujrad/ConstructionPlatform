# Deployment Guide - Construction Project Manager

## 1. Requirements

Install the following tools on the deployment machine:

- Node.js 20 LTS or newer
- pnpm 9 or newer
- Docker and Docker Compose
- PostgreSQL 16 if not using Docker
- Git

## 2. Environment variables

Create a `.env` file at the project root:

```bash
cp .env.example .env
```

Update values for production:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/cpm?schema=public"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=3001
FRONTEND_URL="https://your-frontend-domain.com"
NEXT_PUBLIC_API_URL="https://your-api-domain.com"
```

## 3. Local deployment

```bash
pnpm install
pnpm docker:up
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Open:

- Frontend: http://localhost:3000
- Backend health: http://localhost:3001/api/health

## 4. Production build

```bash
pnpm install --frozen-lockfile
pnpm db:generate
pnpm db:deploy
pnpm build
```

Start backend:

```bash
pnpm --filter @cpm/backend start:prod
```

Start frontend:

```bash
pnpm --filter @cpm/frontend start
```

## 5. Database migration strategy

Development:

```bash
pnpm db:migrate
```

Production:

```bash
pnpm db:deploy
```

Never run destructive migrations directly in production without a backup.

## 6. Recommended production architecture

- Reverse proxy: Nginx or Traefik
- TLS: Let's Encrypt
- Database: managed PostgreSQL or dedicated VM
- Process manager: PM2, Docker, Kubernetes, or systemd
- Backups: daily PostgreSQL dump and object storage backup
- Monitoring: uptime checks, API logs, database metrics

## 7. Security checklist

- Replace `JWT_SECRET`
- Use HTTPS only
- Restrict database network access
- Enable database backups
- Store secrets outside Git
- Add authentication and RBAC before production use
- Configure CORS with the final frontend domain

## 8. First demo account

The seed creates:

- Tenant: `isterlab`
- User: `admin@isterlab.local`
- Password: `Admin123!`

This is for local/demo usage only. Change or remove it before production.
