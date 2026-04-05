# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a high-performance landing page for F1 Soluções Financeiras, a fintech landing page for selling Consórcio de Imóveis Porto Seguro Bank.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion

## Artifacts

- **f1-financeira** (`/`) — Landing page for F1 Soluções Financeiras. Dark-mode premium fintech design. Sells Consórcio de Imóveis Porto Seguro Bank with Campanha Acelera (45% installment reduction). Includes lead capture form, installment calculator, FAQ, WhatsApp CTA.
- **api-server** (`/api`) — Express API server with /api/leads endpoint for lead capture

## Database Schema

- `leads` table — captures name, email, whatsapp, credit_value, source, created_at from landing page form submissions

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Compliance Notes

- Never promise "contemplação garantida" or "entrega imediata"
- Never use "investimento sem risco"
- Use: "Planejamento Patrimonial", "sujeito a sorteio e lance", "sujeito a análise de crédito"

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
