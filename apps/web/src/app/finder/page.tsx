"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Loader2, Music2, Search, ShieldCheck, XCircle } from "lucide-react"

interface FoundRecording {
  mbid: string
  title: string
  artist: string
  lengthMs?: number
  firstReleaseDate?: string
  releaseCount?: number
  isrcs: string[]
  score: number
}

interface SourceStatus {
  source: string
  status: "ok" | "unavailable" | "error"
  note?: string
}

interface ScanResponse {
  id: string
  recordings: FoundRecording[]
  sources: SourceStatus[]
  status: string
}

const fmtLength = (ms?: number) =>
  ms ? `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}` : "—"

export default function FinderPage() {
  const [artist, setArtist] = useState("")
  const [title, setTitle] = useState("")
  const [isrc, setIsrc] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [result, setResult] = useState<ScanResponse | null>(null)

  const scan = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError("")
    setResult(null)
    try {
      const res = await fetch("/api/scans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ artist, title, isrc }),
      })
      const body = await res.json()
      if (!res.ok && res.status !== 201) throw new Error(body.error ?? "scan failed")
      setResult(body)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scan failed — try again.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Royalty finder</h1>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Look your recording up across public registries. See its ISRCs and releases,
            then register it and seal your splits — so nobody can claim what's yours.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Search className="h-5 w-5 text-primary" /> Scan a recording
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={scan} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label>Artist</Label>
                <Input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="e.g. Lil Metro" />
              </div>
              <div className="space-y-1">
                <Label>Track title</Label>
                <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. A-Town Anthem" />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <Label>…or ISRC (skips name search)</Label>
                <Input value={isrc} onChange={(e) => setIsrc(e.target.value)} placeholder="e.g. USQX90300111" className="font-mono uppercase" />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" disabled={busy || (!isrc.trim() && (!artist.trim() || !title.trim()))} className="w-full">
                  {busy ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Scanning registries…
                    </>
                  ) : (
                    "Run scan"
                  )}
                </Button>
              </div>
            </form>
            {error && (
              <p className="mt-3 rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
            )}
          </CardContent>
        </Card>

        {result && (
          <>
            <div className="flex flex-wrap gap-2">
              {result.sources.map((s) => (
                <span
                  key={s.source}
                  title={s.note}
                  className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium ${
                    s.status === "ok"
                      ? "border-green-300 bg-green-50 text-green-700"
                      : "border-gray-300 bg-gray-100 text-gray-500"
                  }`}
                >
                  {s.status === "ok" ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                  {s.source}
                  {s.status !== "ok" && " (coming)"}
                </span>
              ))}
            </div>

            {result.recordings.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-sm text-muted-foreground">
                  <p>
                    No matching recordings found in the public registries. If this track is yours
                    and unreleased — even better: seal it before anyone else can touch it.
                  </p>
                </CardContent>
              </Card>
            ) : (
              result.recordings.map((r) => (
                <Card key={r.mbid}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Music2 className="h-5 w-5 text-primary" />
                      {r.title} <span className="font-normal text-muted-foreground">— {r.artist}</span>
                      <span className="ml-auto text-xs font-normal text-muted-foreground">match {r.score}%</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm">
                    <dl className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-4">
                      <div>
                        <dt className="text-muted-foreground">Length</dt>
                        <dd>{fmtLength(r.lengthMs)}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">First release</dt>
                        <dd>{r.firstReleaseDate ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">Releases</dt>
                        <dd>{r.releaseCount ?? "—"}</dd>
                      </div>
                      <div>
                        <dt className="text-muted-foreground">ISRCs</dt>
                        <dd className="font-mono text-xs">{r.isrcs.length ? r.isrcs.join(", ") : "none on file"}</dd>
                      </div>
                    </dl>
                  </CardContent>
                </Card>
              ))
            )}

            <Card className="border-primary/40">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6">
                <p className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  <span>
                    <strong>Creator Shield:</strong> register this work, seal the split with every
                    contributor, and keep the verify link as proof against false claims.
                  </span>
                </p>
                <div className="flex gap-2">
                  <Button asChild>
                    <Link href="/works/new">Register work</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/splits">Seal a split</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
