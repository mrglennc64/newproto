"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Activity, AlertTriangle, FileSpreadsheet, Loader2, ShieldCheck, Upload,
} from "lucide-react"

interface Metrics {
  statementsProcessed: number
  tracksProcessed: number
  totalProcessedAmount: number
  matchedEvents: number
  valueAtRisk: number
  openIssues: number
  worksRegistered: number
  sealedSplits: number
}

interface Issue {
  id: string
  workId: string | null
  type: string
  severity: string
  detail: string
  amountAtRisk: number
}

interface EventRow {
  id: string
  trackTitle: string
  artist: string | null
  isrc: string | null
  store: string | null
  territory: string | null
  quantity: number | null
  amount: number
  matchType: string
}

interface StatementDetail {
  id: string
  filename: string
  source: string
  period: string | null
  docHash: string
  rowCount: number
  totalAmount: number
  events: EventRow[]
  issues: Issue[]
  createdAt: string
}

interface StatementListItem {
  id: string
  filename: string
  source: string
  period: string | null
  rowCount: number
  totalAmount: number
  createdAt: string
  _count: { events: number; issues: number }
}

const money = (n: number) =>
  n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const severityClass: Record<string, string> = {
  critical: "border-red-300 bg-red-50 text-red-800",
  warning: "border-amber-300 bg-amber-50 text-amber-800",
  info: "border-gray-200 bg-gray-50 text-gray-700",
}

export default function RecoveryPage() {
  const [metrics, setMetrics] = useState<Metrics | null>(null)
  const [statements, setStatements] = useState<StatementListItem[]>([])
  const [detail, setDetail] = useState<StatementDetail | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [source, setSource] = useState("distrokid")
  const [period, setPeriod] = useState("")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    const [m, s] = await Promise.all([
      fetch("/api/recovery/metrics", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/statements", { cache: "no-store" }).then((r) => r.json()),
    ])
    setMetrics(m)
    setStatements(s)
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const openStatement = async (id: string) => {
    const res = await fetch(`/api/statements/${id}`, { cache: "no-store" })
    if (res.ok) setDetail(await res.json())
  }

  const upload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) return
    setBusy(true)
    setError("")
    try {
      const form = new FormData()
      form.append("file", file)
      form.append("source", source)
      if (period.trim()) form.append("period", period.trim())
      const res = await fetch("/api/statements", { method: "POST", body: form })
      if (!res.ok) throw new Error((await res.json()).error ?? "upload failed")
      const created: StatementDetail = await res.json()
      setFile(null)
      setDetail(created)
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process the statement.")
    } finally {
      setBusy(false)
    }
  }

  const tiles = metrics
    ? [
        { label: "Statements processed", value: String(metrics.statementsProcessed), icon: FileSpreadsheet },
        { label: "Royalty rows processed", value: String(metrics.tracksProcessed), icon: Activity },
        { label: "Revenue processed", value: `$${money(metrics.totalProcessedAmount)}`, icon: ShieldCheck },
        { label: "Value at risk", value: `$${money(metrics.valueAtRisk)}`, icon: AlertTriangle, alert: metrics.valueAtRisk > 0 },
      ]
    : []

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Royalty recovery</h1>
          <p className="mt-1 text-muted-foreground">
            SoundBridge: upload a distributor statement, reconcile it against your registered
            works, and see exactly where money is leaking.
          </p>
        </div>

        {metrics && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {tiles.map((t) => (
              <Card key={t.label} className={t.alert ? "border-red-300" : ""}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
                    <t.icon className="h-4 w-4" /> {t.label}
                  </div>
                  <div className={`mt-2 text-2xl font-bold ${t.alert ? "text-red-600" : ""}`}>{t.value}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {error && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Upload className="h-5 w-5 text-primary" /> Process a statement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={upload} className="space-y-3">
                <div className="space-y-1">
                  <Label>Statement CSV (DistroKid, TuneCore, or similar export)</Label>
                  <Input type="file" accept=".csv,.txt" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Source</Label>
                    <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="distrokid" />
                  </div>
                  <div className="space-y-1">
                    <Label>Period (optional)</Label>
                    <Input value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="2026-Q2" />
                  </div>
                </div>
                <Button type="submit" disabled={busy || !file} className="w-full">
                  {busy ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Reconciling…
                    </>
                  ) : (
                    "Run SoundBridge"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Processed statements</CardTitle>
            </CardHeader>
            <CardContent>
              {statements.length === 0 ? (
                <p className="text-sm text-muted-foreground">Nothing processed yet.</p>
              ) : (
                <ul className="divide-y text-sm">
                  {statements.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-2 py-2">
                      <button className="text-left hover:underline" onClick={() => openStatement(s.id)}>
                        <span className="font-medium">{s.filename}</span>
                        <span className="ml-2 text-xs text-muted-foreground">
                          {s.source}
                          {s.period ? ` · ${s.period}` : ""} · {s.rowCount} rows
                        </span>
                      </button>
                      <span className="whitespace-nowrap text-xs">
                        ${money(s.totalAmount)}
                        {s._count.issues > 0 && (
                          <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-red-700">
                            {s._count.issues} issues
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {detail && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Reconciliation report — {detail.filename}
                <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">
                  sha256 {detail.docHash.slice(0, 12)}…
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              {detail.issues.length === 0 ? (
                <p className="flex items-center gap-2 text-sm font-medium text-green-700">
                  <ShieldCheck className="h-4 w-4" /> No gaps found — every row matches a registered
                  work with a complete, sealed split.
                </p>
              ) : (
                <div className="space-y-2">
                  {detail.issues.map((i) => (
                    <div key={i.id} className={`rounded border px-3 py-2 text-sm ${severityClass[i.severity] ?? severityClass.info}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium uppercase text-xs tracking-wide">
                          {i.type.replace(/_/g, " ")}
                        </span>
                        <span className="text-xs font-semibold">${money(i.amountAtRisk)} at risk</span>
                      </div>
                      <p className="mt-1">
                        {i.detail}{" "}
                        {i.workId && (
                          <Link href={`/works/${i.workId}`} className="underline">
                            open work
                          </Link>
                        )}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                      <th className="py-2 pr-4">Track</th>
                      <th className="py-2 pr-4">ISRC</th>
                      <th className="py-2 pr-4">Store</th>
                      <th className="py-2 pr-4">Qty</th>
                      <th className="py-2 pr-4">Amount</th>
                      <th className="py-2">Match</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detail.events.map((ev) => (
                      <tr key={ev.id} className="border-b last:border-0">
                        <td className="py-2 pr-4 font-medium">
                          {ev.trackTitle}
                          {ev.artist && <span className="ml-1 text-xs text-muted-foreground">— {ev.artist}</span>}
                        </td>
                        <td className="py-2 pr-4 font-mono text-xs">{ev.isrc ?? "—"}</td>
                        <td className="py-2 pr-4">{ev.store ?? "—"}</td>
                        <td className="py-2 pr-4">{ev.quantity ?? "—"}</td>
                        <td className="py-2 pr-4">${money(ev.amount)}</td>
                        <td className="py-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs ${
                              ev.matchType === "unmatched"
                                ? "bg-red-100 text-red-700"
                                : "bg-green-100 text-green-700"
                            }`}
                          >
                            {ev.matchType.replace("_", "+")}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
