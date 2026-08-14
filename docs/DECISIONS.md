# Decisions

Status of the five decisions from the Rebuild Plan (§6). "Default" = what this repo assumes until Glenn overrides.

| # | Decision | Default in this repo | Status |
|---|---|---|---|
| 1 | Primary domain | `sp.usesmpt.com`, `soundprotocol.online` redirects to it | ASSUMED — confirm |
| 2 | Default split template | Configurable `split_templates`; ship BOTH presets: `mixtape-demo` (producer 40 / verses share / label cut) and `release-workflow` (hook 30 / verses 45 / producer 20 / fans 5); release-workflow is the default preset | ASSUMED — confirm |
| 3 | Contract lineage | `SplitManager.sol` (simulator) + `TrapRoyaltiesESeal.sol` (BTB) are canonical, vendored in `contracts/`. `BeatTemplate.sol` kept for the BTB on-chain twin. All `BlessToken.sol` variants PARKED until token plans are real | ASSUMED — confirm |
| 4 | Database | Share BTB's Supabase project (`rnjqjuszxfrinhxjaogf`) in production; SQLite via Prisma for local dev (inherited from digital-handshake) | ASSUMED — confirm |
| 5 | Payments v1 | Ledger-only (credits/balances); Stripe or Swish decided later | ASSUMED — confirm |
| 6 | Publishing operating model | Source doc offers three: (A) direct publisher, (B) tech partner to existing publishers, (C) **hybrid — own US PRO collections + Songtrust partnership for global reach** (doc recommends C for MVP). Atlanta-first: ASCAP publisher ($50) + BMI (free) + CISAC IPI, US-only collection, 10 creators / 10 tracks pilot with BTB Alpha | OPEN — Glenn decides |

## Lineage (what was consolidated)

| Source | Taken |
|---|---|
| `smpt-web` | `apps/web` wholesale (Next 14, Radix, Tailwind, zustand, react-query) |
| `digital-handshake` | `packages/core-*`, `apps/artist-handshake`, tsconfig, seed script |
| `soundprotocol-simulator` (D:\trap\…) | `contracts/SplitManager.sol`, `contracts/BeatTemplate.sol`; its Postgres schema (songs/contributors/splits/royalty_events/payouts) is the reference for Phase 1 schema work |
| `BTB` | `contracts/TrapRoyaltiesESeal.sol` |
| `soundprotocol-live` | NOT yet ported — PRO scanner, Soundcharts, royalty finder come in Phase 2 |
| `Sound-Protocol-`, `smpt-demo`, netlify zips, `-web-backup` | Archive candidates — NOT consolidated; recommend archiving the GitHub repos (reversible) once Glenn confirms |

## Legal-export rule (from traplawpro)

TrapLawPro's bundle generator removed SMPT chain-of-custody / Monad anchors from attorney filings as "visual theater with no evidentiary value at SoundExchange." E-Seal hashes are product verification; blockchain language stays OUT of legal exports.

## Security debt (Phase 0, requires Glenn — cannot be done by an agent)

1. Rotate the Hostinger SSH password stored in plaintext in `C:\Users\carin\.claude\projects\c--Users-carin-OneDrive-Dokument-hunter\memory\reference_usesmpt_hostinger.md`, then scrub that file.
2. Revoke the GitHub PAT visible in `OneDrive\Bilder\Skärmbilder\Screenshot (3008).png` (expires Nov 2026 — revoke now anyway).
3. Rotate the Supabase secret key + DB password shared in chat on 2026-08-11.
