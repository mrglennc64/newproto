// SoundBridge — the SoundProtocol statement processor.
//
// Messy distributor statements in, gaps found, clean rows out.
// v0 handles CSV exports in DistroKid/TuneCore-like shapes via tolerant
// header mapping; PRO statement formats (CISAC) come later.

export interface StatementRow {
  trackTitle: string
  artist?: string
  isrc?: string
  store?: string
  territory?: string
  quantity?: number
  amount: number
  currency: string
}

export interface RegistryWork {
  id: string
  title: string
  isrc?: string | null
  hasSealedSplit: boolean
  shareTotal: number // sum of contributor shares (0 when none set)
  roles: string[] // distinct contributor roles
}

export interface Gap {
  workId?: string
  type:
    | "unregistered_work"
    | "no_sealed_split"
    | "shares_incomplete"
    | "missing_role"
  severity: "info" | "warning" | "critical"
  detail: string
  amountAtRisk: number
}

export interface ProcessedRow extends StatementRow {
  workId?: string
  matchType: "isrc" | "title_artist" | "unmatched"
}

export interface SoundBridgeReport {
  rows: ProcessedRow[]
  gaps: Gap[]
  totals: { rowCount: number; totalAmount: number; matched: number; unmatched: number }
}

// ---------------------------------------------------------------------------
// Header mapping — distributors name the same columns differently.
// ---------------------------------------------------------------------------

const HEADER_ALIASES: Record<keyof Omit<StatementRow, "currency">, string[]> = {
  trackTitle: ["title", "track title", "song title", "track", "song", "release title"],
  artist: ["artist", "artist name", "primary artist", "band"],
  isrc: ["isrc", "isrc code"],
  store: ["store", "platform", "service", "dsp", "retailer", "store name"],
  territory: ["country", "territory", "country of sale", "region", "country code"],
  quantity: ["quantity", "streams", "units", "plays", "qty", "# of streams", "number of streams"],
  amount: [
    "earnings (usd)", "earnings", "royalty", "royalties", "amount", "net revenue",
    "revenue", "total earned", "payout", "amount due", "earnings usd",
  ],
}

const norm = (s: string) => s.toLowerCase().replace(/["']/g, "").trim()

/** Map raw CSV headers to StatementRow fields. Returns null if essentials are missing. */
export function mapHeaders(headers: string[]): Record<string, number> | null {
  const map: Record<string, number> = {}
  headers.forEach((h, i) => {
    const n = norm(h)
    for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
      if (map[field] === undefined && aliases.includes(n)) map[field] = i
    }
  })
  if (map.trackTitle === undefined || map.amount === undefined) return null
  return map
}

const parseAmount = (raw: string): number => {
  const n = parseFloat(String(raw).replace(/[$€£,\s]/g, "").replace(/^\((.*)\)$/, "-$1"))
  return Number.isFinite(n) ? n : 0
}

/** Convert parsed CSV records (array-of-arrays incl. header row) into rows. */
export function extractRows(records: string[][], currency = "USD"): StatementRow[] | null {
  if (records.length < 2) return []
  const map = mapHeaders(records[0])
  if (!map) return null
  const rows: StatementRow[] = []
  for (const rec of records.slice(1)) {
    if (!rec || rec.every((c) => !String(c ?? "").trim())) continue
    const title = String(rec[map.trackTitle] ?? "").trim()
    if (!title) continue
    rows.push({
      trackTitle: title,
      artist: map.artist !== undefined ? String(rec[map.artist] ?? "").trim() || undefined : undefined,
      isrc: map.isrc !== undefined ? String(rec[map.isrc] ?? "").trim().toUpperCase() || undefined : undefined,
      store: map.store !== undefined ? String(rec[map.store] ?? "").trim() || undefined : undefined,
      territory: map.territory !== undefined ? String(rec[map.territory] ?? "").trim() || undefined : undefined,
      quantity: map.quantity !== undefined ? parseInt(String(rec[map.quantity] ?? "").replace(/[,\s]/g, "")) || undefined : undefined,
      amount: parseAmount(String(rec[map.amount] ?? "0")),
      currency,
    })
  }
  return rows
}

// ---------------------------------------------------------------------------
// Reconciliation — match rows to the registry, find the gaps.
// ---------------------------------------------------------------------------

const normIsrc = (s: string) => s.replace(/[^A-Z0-9]/gi, "").toUpperCase()
const normTitle = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "")

export function reconcile(rows: StatementRow[], registry: RegistryWork[]): SoundBridgeReport {
  const byIsrc = new Map<string, RegistryWork>()
  const byTitle = new Map<string, RegistryWork>()
  for (const w of registry) {
    if (w.isrc) byIsrc.set(normIsrc(w.isrc), w)
    byTitle.set(normTitle(w.title), w)
  }

  const processed: ProcessedRow[] = rows.map((r) => {
    const byCode = r.isrc ? byIsrc.get(normIsrc(r.isrc)) : undefined
    if (byCode) return { ...r, workId: byCode.id, matchType: "isrc" }
    const byName = byTitle.get(normTitle(r.trackTitle))
    if (byName) return { ...r, workId: byName.id, matchType: "title_artist" }
    return { ...r, matchType: "unmatched" }
  })

  // Aggregate per work / per unmatched title so gaps aren't duplicated per row.
  const gaps: Gap[] = []
  const unmatchedByTitle = new Map<string, number>()
  const amountByWork = new Map<string, number>()
  for (const row of processed) {
    if (!row.workId) {
      unmatchedByTitle.set(row.trackTitle, (unmatchedByTitle.get(row.trackTitle) ?? 0) + row.amount)
    } else {
      amountByWork.set(row.workId, (amountByWork.get(row.workId) ?? 0) + row.amount)
    }
  }

  for (const [title, amount] of unmatchedByTitle) {
    gaps.push({
      type: "unregistered_work",
      severity: "critical",
      detail: `"${title}" earns on this statement but is not in the works registry — nobody's split governs this money.`,
      amountAtRisk: amount,
    })
  }

  for (const [workId, amount] of amountByWork) {
    const w = registry.find((x) => x.id === workId)!
    if (!w.hasSealedSplit) {
      gaps.push({
        workId,
        type: "no_sealed_split",
        severity: "warning",
        detail: `"${w.title}" has revenue but no sealed split agreement — payouts can't settle until contributors sign.`,
        amountAtRisk: amount,
      })
    }
    if (w.shareTotal > 0 && Math.abs(w.shareTotal - 100) > 0.001) {
      gaps.push({
        workId,
        type: "shares_incomplete",
        severity: "critical",
        detail: `"${w.title}" contributor shares total ${w.shareTotal}% (must be 100%).`,
        amountAtRisk: amount,
      })
    }
    if (w.roles.length > 0 && !w.roles.includes("producer")) {
      gaps.push({
        workId,
        type: "missing_role",
        severity: "warning",
        detail: `"${w.title}" has no producer among its contributors — the classic missing-producer gap.`,
        amountAtRisk: amount,
      })
    }
  }

  const matched = processed.filter((r) => r.workId).length
  return {
    rows: processed,
    gaps,
    totals: {
      rowCount: processed.length,
      totalAmount: processed.reduce((s, r) => s + r.amount, 0),
      matched,
      unmatched: processed.length - matched,
    },
  }
}
