"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  ArrowLeft, Download, FileText, Loader2, Music, ShieldCheck, Upload, Link2,
} from "lucide-react"

interface Contributor {
  id: string
  name: string
  role: string
  share: number | null
  status: string
  ipiNumber: string | null
}

interface Contract {
  id: string
  title: string
  docHash: string
  territory: string | null
  effectiveDate: string | null
  notes: string | null
  createdAt: string
}

interface WorkDetail {
  id: string
  title: string
  isrc: string | null
  iswc: string | null
  genres: string | null
  territories: string | null
  releaseDate: string | null
  recordingLabel: string | null
  publisher: string | null
  status: string
  advanceAmount: number
  recoupedAmount: number
  contributors: Contributor[]
  contracts: Contract[]
  splitSession: { sessionCode: string; status: string } | null
}

const shortHash = (h: string) => `${h.slice(0, 10)}…${h.slice(-8)}`

export default function WorkDetailPage({ params }: { params: { id: string } }) {
  const [work, setWork] = useState<WorkDetail | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [contractFile, setContractFile] = useState<File | null>(null)
  const [contractTitle, setContractTitle] = useState("")
  const [contractTerritory, setContractTerritory] = useState("")
  const [sessionCode, setSessionCode] = useState("")

  const load = useCallback(async () => {
    const res = await fetch(`/api/works/${params.id}`, { cache: "no-store" })
    if (!res.ok) {
      setNotFound(true)
      return
    }
    setWork(await res.json())
  }, [params.id])

  useEffect(() => {
    load()
  }, [load])

  const uploadContract = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contractFile) return
    setBusy(true)
    setError("")
    try {
      const form = new FormData()
      form.append("file", contractFile)
      if (contractTitle.trim()) form.append("title", contractTitle.trim())
      if (contractTerritory.trim()) form.append("territory", contractTerritory.trim())
      const res = await fetch(`/api/works/${params.id}/contracts`, { method: "POST", body: form })
      if (!res.ok) throw new Error((await res.json()).error ?? "upload failed")
      setContractFile(null)
      setContractTitle("")
      setContractTerritory("")
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not attach the contract.")
    } finally {
      setBusy(false)
    }
  }

  const linkSession = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!sessionCode.trim()) return
    setBusy(true)
    setError("")
    try {
      const res = await fetch(`/api/works/${params.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ splitSessionCode: sessionCode.trim() }),
      })
      if (!res.ok) throw new Error((await res.json()).error ?? "link failed")
      setSessionCode("")
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not link the session.")
    } finally {
      setBusy(false)
    }
  }

  if (notFound) {
    return (
      <div className="container max-w-3xl mx-auto py-16 text-center">
        <p className="text-muted-foreground">No work with this id.</p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/works">Back to works</Link>
        </Button>
      </div>
    )
  }

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const remaining = Math.max(0, work.advanceAmount - work.recoupedAmount)

  return (
    <div className="container max-w-4xl mx-auto py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/works" className="mb-2 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Works
          </Link>
          <h1 className="flex items-center gap-2 text-3xl font-bold">
            <Music className="h-7 w-7 text-primary" /> {work.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {work.isrc ? `ISRC ${work.isrc}` : "No ISRC"} {work.iswc ? `· ISWC ${work.iswc}` : ""} · {work.status}
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <a href={`/api/works/${work.id}/umo`} download>
              <Download className="mr-2 h-4 w-4" /> Export UMO
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={`/api/works/cwr?ids=${work.id}`} download>
              <FileText className="mr-2 h-4 w-4" /> Export CWR
            </a>
          </Button>
        </div>
      </div>

      {error && (
        <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Contributors</CardTitle>
        </CardHeader>
        <CardContent>
          {work.contributors.length === 0 ? (
            <p className="text-sm text-muted-foreground">No contributors registered.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">Share</th>
                    <th className="py-2 pr-4">IPI</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {work.contributors.map((c) => (
                    <tr key={c.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{c.name}</td>
                      <td className="py-2 pr-4">{c.role}</td>
                      <td className="py-2 pr-4">{c.share != null ? `${c.share}%` : "—"}</td>
                      <td className="py-2 pr-4">{c.ipiNumber ?? "—"}</td>
                      <td className="py-2">{c.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck className="h-5 w-5 text-primary" /> Split agreement
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            {work.splitSession ? (
              <p>
                Linked to session <code className="font-mono">{work.splitSession.sessionCode}</code>{" "}
                ({work.splitSession.status === "locked" ? "sealed" : "in progress"}) —{" "}
                <Link className="text-primary underline" href={`/verify/${work.splitSession.sessionCode}`}>
                  public verification
                </Link>
              </p>
            ) : (
              <>
                <p className="text-muted-foreground">
                  No sealed split sheet linked yet. Link the Digital Handshake session for this track:
                </p>
                <form onSubmit={linkSession} className="flex gap-2">
                  <Input
                    value={sessionCode}
                    onChange={(e) => setSessionCode(e.target.value)}
                    placeholder="Session code, e.g. K3X9PA"
                    className="font-mono uppercase"
                    maxLength={6}
                  />
                  <Button type="submit" variant="outline" disabled={busy || !sessionCode.trim()}>
                    <Link2 className="mr-1 h-4 w-4" /> Link
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recoupment</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <dl className="grid grid-cols-3 gap-2">
              <div>
                <dt className="text-muted-foreground">Advance</dt>
                <dd className="font-medium">${work.advanceAmount.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Recouped</dt>
                <dd className="font-medium">${work.recoupedAmount.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Remaining</dt>
                <dd className={`font-medium ${remaining === 0 ? "text-green-600" : ""}`}>
                  ${remaining.toLocaleString()}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">
              Royalty events pay down the advance before contributor payouts (wired in Phase 3).
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FileText className="h-5 w-5 text-primary" /> Contracts &amp; rules
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {work.contracts.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No contracts attached. The rules behind the splits live here — every upload is
              SHA-256 hashed so the chain of title is immutable.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2 pr-4">Title</th>
                    <th className="py-2 pr-4">Territory</th>
                    <th className="py-2 pr-4">Attached</th>
                    <th className="py-2">Document hash</th>
                  </tr>
                </thead>
                <tbody>
                  {work.contracts.map((c) => (
                    <tr key={c.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{c.title}</td>
                      <td className="py-2 pr-4">{c.territory ?? "World"}</td>
                      <td className="py-2 pr-4">{c.createdAt.slice(0, 10)}</td>
                      <td className="py-2 font-mono text-xs">{shortHash(c.docHash)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <form onSubmit={uploadContract} className="grid grid-cols-1 gap-3 rounded border p-4 sm:grid-cols-2">
            <div className="space-y-1 sm:col-span-2">
              <Label>Contract document (PDF or image)</Label>
              <Input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                onChange={(e) => setContractFile(e.target.files?.[0] ?? null)}
              />
            </div>
            <div className="space-y-1">
              <Label>Title (optional)</Label>
              <Input
                value={contractTitle}
                onChange={(e) => setContractTitle(e.target.value)}
                placeholder="e.g. Producer agreement"
              />
            </div>
            <div className="space-y-1">
              <Label>Territory (optional)</Label>
              <Input
                value={contractTerritory}
                onChange={(e) => setContractTerritory(e.target.value)}
                placeholder="e.g. World, US, EU"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" disabled={busy || !contractFile}>
                <Upload className="mr-2 h-4 w-4" />
                {busy ? "Attaching…" : "Attach & hash contract"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
