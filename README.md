# SignalDesk

[![CI](https://github.com/oktayhaktan0/signaldesk-saas/actions/workflows/ci.yml/badge.svg)](https://github.com/oktayhaktan0/signaldesk-saas/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-176448.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6)](https://www.typescriptlang.org/)

**SignalDesk turns scattered customer feedback into a focused, evidence-based product roadmap.** It is a polished SaaS reference application built with Next.js, TypeScript, PostgreSQL and Prisma.

## Why SignalDesk?

Product teams often collect feedback in support tickets, calls and spreadsheets. SignalDesk provides one workspace to capture requests, measure demand and surface the work with the highest customer impact.

### Highlights

- Purpose-built product intelligence dashboard with responsive design
- Typed feedback API with Zod validation and actionable error responses
- PostgreSQL data model with indexed status and priority fields
- Impact scoring based on demand, urgency and delivery status
- Production-ready standalone Next.js Docker image
- Automated linting, tests, coverage and build verification

## Architecture

```text
Browser
   │
   ▼
Next.js App Router ──────► Server-rendered dashboard
   │
   ├── /api/feedback ───► Zod validation
   │                         │
   │                         ▼
   └─────────────────────► Prisma ORM ─────► PostgreSQL
```

The domain layer in `lib/feedback.ts` remains independent from the framework, which keeps business rules easy to test and reuse.

## Quick start

### Prerequisites

- Node.js 22+
- Docker and Docker Compose, or a local PostgreSQL 16+ instance

```bash
git clone https://github.com/oktayhaktan0/signaldesk-saas.git
cd signaldesk-saas
cp .env.example .env
npm install
docker compose up -d db
npx prisma migrate dev --name init
npm run db:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## API

Create a feedback item:

```bash
curl -X POST http://localhost:3000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Add a public changelog",
    "description": "Let customers subscribe to product updates.",
    "category": "FEATURE",
    "priority": "HIGH"
  }'
```

Successful responses use a stable envelope:

```json
{
  "data": {
    "id": "cm...",
    "title": "Add a public changelog",
    "status": "OPEN"
  }
}
```

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint with Next.js rules |
| `npm test` | Run unit tests with coverage |
| `npm run build` | Create the production build |
| `npm run db:migrate` | Create and apply a Prisma migration |
| `npm run db:seed` | Seed realistic feedback records |

## Production notes

- Store `DATABASE_URL` in a secret manager; never commit it.
- Run `prisma migrate deploy` during the release process.
- Place the application behind TLS and a trusted reverse proxy.
- Add authentication and workspace-level authorization before accepting public traffic.
- Connect observability to API latency, error rate and database saturation.

## Roadmap

- [ ] Workspace authentication and role-based access control
- [ ] Customer portal with voting
- [ ] Public roadmap and changelog
- [ ] Slack and Linear integrations
- [ ] AI-assisted feedback clustering

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue before proposing a large change.

## License

Released under the [MIT License](LICENSE).

---

Built and maintained by [Oktay Haktan](https://github.com/oktayhaktan0).
