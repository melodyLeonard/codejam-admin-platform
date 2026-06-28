# CodeJam Admin Platform

Superadmin console for platform finance, ledger reconciliation, and operational overview. Runs standalone on port 5003 and can be federated into the learner shell as a module remote.

## What's inside

| App | Port | Role |
|-----|------|------|
| **Admin** (`@codejam/admin`) | 5003 | Superadmin finance, ledger journal, Paystack reconciliation, and platform KPIs |

Shared packages (`@codejam/ui`, `@codejam/icons`, `@codejam/tokens`, `@codejam/graphql`, `@codejam/i18n`, `@codejam/observability`, `@codejam/fp`) keep the admin UI consistent with the learner platform.

## Quick start

**Prerequisites:** Node.js 20+, npm 10+

```bash
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:5003](http://localhost:5003) for the admin console.

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Admin app on :5003 |
| `npm run dev:federated` | Admin MFE with federation remote entry |
| `npm run build` | Production build |
| `npm run typecheck` | Strict TypeScript across workspaces |
| `npm run lint` | ESLint across the monorepo |
| `npm run test` | Unit tests (Vitest) |
| `npm run codegen` | GraphQL type generation |

## Backend

Point `VITE_GRAPHQL_URI` at the CodeJam API gateway (`codejam-api-platform`). Superadmin routes require a user with the `superadmin` role.