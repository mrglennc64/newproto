// Royalty finder — registry scanner.
//
// Looks a recording up across public registries and reports what exists,
// so an artist can see where their work is (or isn't) registered.
// v0: MusicBrainz is the live source (open API). ASCAP and BMI block
// direct API access (403 / JS challenge), so their adapters report
// "unavailable" honestly instead of pretending — browser-automation
// adapters are a later Phase 3 item.

const MB_BASE = "https://musicbrainz.org/ws/2"
const USER_AGENT = "SoundProtocol/0.1 (https://sp.usesmpt.com; info@usesmpt.com)"
const MB_DELAY_MS = 1100 // MusicBrainz asks for max 1 request/second

export interface ScanQuery {
  artist: string
  title: string
  isrc?: string
}

export interface FoundRecording {
  mbid: string
  title: string
  artist: string
  lengthMs?: number
  firstReleaseDate?: string
  releaseCount?: number
  isrcs: string[]
  score: number
}

export interface SourceStatus {
  source: "musicbrainz" | "ascap" | "bmi"
  status: "ok" | "unavailable" | "error"
  note?: string
}

export interface ScanResult {
  query: ScanQuery
  recordings: FoundRecording[]
  sources: SourceStatus[]
  status: "complete" | "partial" | "failed"
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

async function mbFetch(path: string): Promise<any> {
  const res = await fetch(`${MB_BASE}${path}`, {
    headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
  })
  if (!res.ok) throw new Error(`MusicBrainz ${res.status} for ${path}`)
  return res.json()
}

const esc = (s: string) => s.replace(/(["\\])/g, "\\$1")

async function searchByIsrc(isrc: string): Promise<FoundRecording[]> {
  const data = await mbFetch(`/isrc/${encodeURIComponent(isrc)}?inc=artist-credits+releases&fmt=json`)
  return (data.recordings ?? []).map((r: any) => ({
    mbid: r.id,
    title: r.title,
    artist: (r["artist-credit"] ?? []).map((a: any) => a.name).join(", "),
    lengthMs: r.length ?? undefined,
    firstReleaseDate: r["first-release-date"] || undefined,
    releaseCount: (r.releases ?? []).length || undefined,
    isrcs: [isrc.toUpperCase()],
    score: 100,
  }))
}

async function searchByArtistTitle(artist: string, title: string): Promise<FoundRecording[]> {
  const q = encodeURIComponent(`artist:"${esc(artist)}" AND recording:"${esc(title)}"`)
  const data = await mbFetch(`/recording/?query=${q}&fmt=json&limit=5`)
  const hits = (data.recordings ?? []).filter((r: any) => r.score >= 70).slice(0, 3)

  const out: FoundRecording[] = []
  for (const r of hits) {
    // Second lookup per recording to pull ISRCs (search results don't include them).
    await sleep(MB_DELAY_MS)
    let isrcs: string[] = []
    let releaseCount: number | undefined
    try {
      const detail = await mbFetch(`/recording/${r.id}?inc=isrcs+releases&fmt=json`)
      isrcs = detail.isrcs ?? []
      releaseCount = (detail.releases ?? []).length || undefined
    } catch {
      // keep the search hit even if the detail lookup fails
    }
    out.push({
      mbid: r.id,
      title: r.title,
      artist: (r["artist-credit"] ?? []).map((a: any) => a.name).join(", "),
      lengthMs: r.length ?? undefined,
      firstReleaseDate: r["first-release-date"] || undefined,
      releaseCount,
      isrcs,
      score: r.score,
    })
  }
  return out
}

export async function runScan(query: ScanQuery): Promise<ScanResult> {
  const sources: SourceStatus[] = [
    { source: "ascap", status: "unavailable", note: "ASCAP repertory blocks direct API access (403); browser-automation adapter planned." },
    { source: "bmi", status: "unavailable", note: "BMI repertoire search sits behind a JS challenge; browser-automation adapter planned." },
  ]

  try {
    const recordings = query.isrc
      ? await searchByIsrc(query.isrc)
      : await searchByArtistTitle(query.artist, query.title)
    sources.unshift({ source: "musicbrainz", status: "ok" })
    return { query, recordings, sources, status: "partial" } // partial until ASCAP/BMI are live
  } catch (err) {
    sources.unshift({
      source: "musicbrainz",
      status: "error",
      note: err instanceof Error ? err.message : "lookup failed",
    })
    return { query, recordings: [], sources, status: "failed" }
  }
}
