# SoundProtocol

The artist-facing split-sheet, verification, and settlement layer of the SMPT ecosystem — where a track's split is created, signed by every contributor via Digital Handshake, cryptographically sealed (E-Seal), and settled, with a public `/verify/[hash]` link anyone can check.

This monorepo consolidates the five previous SoundProtocol codebases (see `docs/DECISIONS.md` for the full lineage and open decisions). Full build plan: the "SoundProtocol Rebuild Plan" document (PDF in project docs).

## Layout

```
apps/
  web/                 Main Next.js 14 app (seeded from smpt-web: role dashboards,
                       demo pages, pipeline monitor). Becomes the product UI.
  artist-handshake/    Digital Handshake artist flow (from digital-handshake repo):
                       session → join by code → splits → SHA-256 handshake → finalize.
                       Its API routes become SoundProtocol's split-sheet signing API.
packages/
  core-handshake/      SHA-256 hash engine + artist flow logic
  core-db/             Prisma schema + client (SQLite dev / Postgres deploy)
  core-pdf/            pdf-lib document renderers
  core-ui/             shared component stubs
contracts/             Canonical contract lineage (see contracts/README.md):
                       SplitManager.sol, TrapRoyaltiesESeal.sol, BeatTemplate.sol
docs/                  DECISIONS.md — open decisions + recommended defaults
```

## Quick start

```bash
npm install
npm run db:migrate          # Prisma → local SQLite dev.db
npm run dev:handshake       # signing flow on :3000
npm run dev:web             # main app on :3001 (set PORT)
```

## Deploy

Hostinger VPS + nginx + pm2, target `sp.usesmpt.com` (with `soundprotocol.online` pointed at the same box). Git-pull deploy per the standard loop; never a managed PaaS.

## Ecosystem

- **BlessTheBeat** (`btb.usesmpt.com`): releases auto-generate split sheets here (Phase 4).
- **TrapLawPro**: attorney escalation — LODs + SoundExchange bundles cite sealed sheets as evidence.
- **usesmpt.com**: this app is Layer 5 (SMPT verification) made real.
