// CWR v2.1 file builder — ported from Glenn's working generator at
// traproyaltiespro.com/cwr-generator (docs/cwr-generator-original.tsx),
// decoupled from React and wired to the SoundProtocol works registry.
//
// Produces a fixed-width Common Works Registration file (HDR → NWR/REV →
// ALT → SPU/SPT → SWR/SWT/PWR → trailers) for PRO/MLC submission.

export interface CwrWriter {
  name: string
  ipi: string
  role: string // CWR writer role: CA (composer/author), C, A, AR, …
  share: number // percentage 0–100
  pro: string // ASCAP | BMI | SESAC | STIM | …
  controlled: boolean
}

export interface CwrPublisher {
  name: string
  ipi: string
  share: number // percentage 0–100
  pro: string
}

export interface CwrWork {
  title: string
  altTitle?: string
  iswc?: string
  isrc?: string
  language: string // EN, SV, …
  category: string // POP, RAP, JAZ, …
  duration: string // HHMMSS, e.g. "000315"
  writers: CwrWriter[]
  publisher: CwrPublisher
  territories: string[] // TIS codes or 2-letter, e.g. ["US", "2136" (world)]
  status: "NWR" | "REV"
}

export interface CwrSubmitter {
  name: string
  ipi: string
}

function pad(s: string | number, len: number, char = " ", right = false): string {
  const str = String(s)
  if (str.length >= len) return str.slice(0, len)
  const padding = char.repeat(len - str.length)
  return right ? str + padding : padding + str
}

const lpad = (s: string | number, len: number, char = " ") => pad(s, len, char, false)
const rpad = (s: string | number, len: number) => pad(s, len, " ", true)

export function buildCWR(works: CwrWork[], submitter: CwrSubmitter): string {
  const today = new Date()
  const dateStr = today.toISOString().slice(0, 10).replace(/-/g, "")
  const timeStr = today.toTimeString().slice(0, 8).replace(/:/g, "")
  const lines: string[] = []

  // HDR
  lines.push(
    "HDR" +
      rpad("PB", 2) +
      rpad(submitter.ipi.slice(0, 9), 9) +
      rpad(submitter.name.toUpperCase().slice(0, 45), 45) +
      "01.10" +
      dateStr +
      timeStr +
      lpad("1", 8, "0") +
      rpad("CWR", 3)
  )

  let txSeq = 0
  let recSeq = 0

  works.forEach((work) => {
    txSeq++
    recSeq = 0

    // NWR / REV
    recSeq++
    const iswcOut = work.iswc ? work.iswc.replace(/[-.]/g, "").padEnd(11) : " ".repeat(11)
    lines.push(
      work.status +
        lpad(txSeq, 8, "0") +
        lpad(recSeq, 8, "0") +
        rpad(work.title.toUpperCase().slice(0, 60), 60) +
        iswcOut +
        dateStr +
        rpad("", 60) + // source
        lpad(work.duration || "000000", 6, "0") +
        rpad(work.category, 3) +
        "U" + // type of right
        rpad("ORI", 3) + // version type
        rpad("", 3) + // excerpt type
        rpad("", 3) + // music arrangement
        rpad("", 3) + // lyric adaptation
        rpad(work.language, 2)
    )

    // ALT
    if (work.altTitle) {
      recSeq++
      lines.push(
        "ALT" +
          lpad(txSeq, 8, "0") +
          lpad(recSeq, 8, "0") +
          rpad(work.altTitle.toUpperCase().slice(0, 60), 60) +
          "AT" +
          rpad(work.language, 2)
      )
    }

    // SPU (publisher)
    recSeq++
    lines.push(
      "SPU" +
        lpad(txSeq, 8, "0") +
        lpad(recSeq, 8, "0") +
        lpad("1", 4, "0") +
        rpad(work.publisher.name.slice(0, 45), 45) +
        "AQ" +
        rpad(work.publisher.ipi.slice(0, 11), 11) +
        rpad("", 14) +
        rpad(work.publisher.pro, 3) +
        rpad("", 3) +
        lpad(Math.round(work.publisher.share * 100), 5, "0") +
        lpad("0", 5, "0") +
        lpad("0", 5, "0")
    )

    // SPT (publisher territories)
    work.territories.forEach((terr) => {
      recSeq++
      lines.push(
        "SPT" +
          lpad(txSeq, 8, "0") +
          lpad(recSeq, 8, "0") +
          rpad(work.publisher.ipi.slice(0, 11), 11) +
          lpad(Math.round(work.publisher.share * 100), 5, "0") +
          lpad("0", 5, "0") +
          lpad("0", 5, "0") +
          rpad(terr, 4) +
          "I"
      )
    })

    // SWR / SWT / PWR per writer
    work.writers.forEach((writer) => {
      recSeq++
      const parts = writer.name.trim().split(/\s+/)
      const last = parts.slice(-1)[0] ?? ""
      const first = parts.slice(0, -1).join(" ")
      lines.push(
        "SWR" +
          lpad(txSeq, 8, "0") +
          lpad(recSeq, 8, "0") +
          rpad(writer.ipi.slice(0, 11), 11) +
          rpad(last.slice(0, 45), 45) +
          rpad(first.slice(0, 30), 30) +
          rpad(writer.role, 2) +
          lpad(Math.round(writer.share * 100), 5, "0") +
          lpad(Math.round(writer.share * 50), 5, "0") + // mechanical
          lpad("0", 5, "0") +
          rpad(writer.pro, 3) +
          (writer.controlled ? "Y" : "N")
      )

      work.territories.forEach((terr) => {
        recSeq++
        lines.push(
          "SWT" +
            lpad(txSeq, 8, "0") +
            lpad(recSeq, 8, "0") +
            rpad(writer.ipi.slice(0, 11), 11) +
            lpad(Math.round(writer.share * 100), 5, "0") +
            lpad(Math.round(writer.share * 50), 5, "0") +
            lpad("0", 5, "0") +
            rpad(terr, 4) +
            "I"
        )
      })

      recSeq++
      lines.push(
        "PWR" +
          lpad(txSeq, 8, "0") +
          lpad(recSeq, 8, "0") +
          rpad(work.publisher.ipi.slice(0, 11), 11) +
          rpad(work.publisher.name.slice(0, 45), 45) +
          rpad(writer.ipi.slice(0, 11), 11)
      )
    })

    // Transaction trailer
    recSeq++
    lines.push("TRL" + lpad(txSeq, 8, "0") + lpad(recSeq, 8, "0") + lpad(recSeq, 8, "0"))
  })

  // Group + file trailers
  lines.push("GRT" + lpad("1", 8, "0") + lpad(txSeq, 8, "0") + lpad(lines.length + 2, 8, "0"))
  lines.push("TRL" + lpad("1", 8, "0") + lpad(txSeq, 8, "0") + lpad(lines.length + 1, 8, "0"))

  return lines.join("\r\n")
}

// ---------------------------------------------------------------------------
// Registry mapping — DB Work rows → CwrWork
// ---------------------------------------------------------------------------

export interface RegistryWorkRow {
  title: string
  iswc?: string | null
  isrc?: string | null
  genres?: string | null // comma-separated
  territories?: string | null // comma-separated
  durationSec?: number | null
  contributors: Array<{
    name: string
    role: string // writer | composer | producer | performer | publisher
    share?: number | null
    ipiNumber?: string | null
    pro?: string | null
  }>
}

const CWR_ROLE: Record<string, string> = {
  writer: "A",
  composer: "C",
  producer: "CA",
  performer: "CA",
}

const hhmmss = (sec?: number | null) => {
  if (!sec || sec <= 0) return "000000"
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join("")
}

export function toCwrWork(
  row: RegistryWorkRow,
  publisher: CwrPublisher,
  status: "NWR" | "REV" = "NWR"
): CwrWork {
  const genres = (row.genres ?? "").toLowerCase()
  const category = /rap|trap|hip.?hop/.test(genres) ? "RAP" : "POP"
  const territories = (row.territories ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => (/^world(wide)?$/i.test(t) ? "2136" : t.toUpperCase())) // 2136 = TIS World

  // Everyone with a share is a writer in this catalog's world (producers write).
  const writers = row.contributors
    .filter((c) => (c.share ?? 0) > 0 && c.role !== "publisher")
    .map((c) => ({
      name: c.name,
      ipi: c.ipiNumber ?? "",
      role: CWR_ROLE[c.role] ?? "CA",
      share: c.share ?? 0,
      pro: c.pro ?? "",
      controlled: true,
    }))

  return {
    title: row.title,
    iswc: row.iswc ?? undefined,
    isrc: row.isrc ?? undefined,
    language: "EN",
    category,
    duration: hhmmss(row.durationSec),
    writers,
    publisher,
    territories: territories.length ? territories : ["2136"],
    status,
  }
}

/** Preflight problems that would make a registration bounce. */
export function validateForCwr(work: CwrWork): string[] {
  const problems: string[] = []
  if (!work.writers.length) problems.push(`"${work.title}": no writers with shares`)
  const total = work.writers.reduce((s, w) => s + w.share, 0)
  if (Math.abs(total - 100) > 0.1)
    problems.push(`"${work.title}": writer shares total ${total}% (must be 100%)`)
  for (const w of work.writers) {
    if (!w.ipi) problems.push(`"${work.title}": ${w.name} has no IPI number`)
    if (!w.pro) problems.push(`"${work.title}": ${w.name} has no PRO affiliation`)
  }
  return problems
}
