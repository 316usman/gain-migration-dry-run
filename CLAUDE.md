# gain-migration-dry-run

This is a **dry-run Next.js app** used to validate the GAIN self-service migration guide end-to-end.
It has no real business logic — its job is to confirm that env vars, GitLab, and Vercel are all wired up correctly.

## Infrastructure (post-migration)

- **Code:** GAIN GitLab — `__GITLAB_URL__` (fill in after Phase 2)
- **Deployment:** Gain Labs Vercel team — push to `main` on GitLab auto-deploys. Do NOT deploy manually.
- **Database:** This dry-run app has no real database. `DATABASE_URL` is validated as present but not used.

## Environment variables

| Variable | Secret | Purpose |
|---|---|---|
| `APP_NAME` | No | App identifier |
| `APP_ENV` | No | Environment label (production / staging) |
| `NEXT_PUBLIC_APP_TITLE` | No | Header/tab title shown in browser |
| `DATABASE_URL` | **Yes** | DB connection string — from engineering (sales-brain) |
| `API_SECRET_KEY` | **Yes** | Internal API auth |
| `SALESFORCE_ORG_URL` | No | Salesforce org base URL |

- Local secrets live in `.env.local` (gitignored — never commit).
- Production secrets are set in Vercel → Gain Labs → Project → Settings → Environment Variables.

## Dev workflow

```bash
npm install
cp .env.local.example .env.local   # then fill in real values
npm run dev                         # http://localhost:3000
```

## Key URLs (fill in after deployment)

- Live app: `__VERCEL_URL__`
- GitLab repo: `__GITLAB_URL__`
- Health check: `__VERCEL_URL__/api/health`

## Who to ask

- **Apoorv** (Engineering Manager) — GitLab access, Vercel team access, database credentials.
  Email: `apoorv@gainservicing.com`
