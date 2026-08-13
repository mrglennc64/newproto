"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CheckCircle2, Copy, Loader2, ShieldCheck, UserPlus } from "lucide-react"

interface Handshake {
  id: string
  signedAt: string | null
  hashAnchor: string
}

interface Participant {
  id: string
  legalName: string
  stageName: string | null
  email: string
  role: string
  writerShare: number | null
  performerShare: number | null
  producerShare: number | null
  handshake: Handshake | null
}

interface SessionData {
  id: string
  workingTitle: string
  studio: string | null
  sessionCode: string
  status: string
  participants: Participant[]
  documents: { id: string; type: string; storageUrl: string }[]
}

const emptyContributor = { legalName: "", stageName: "", email: "", role: "" }

export default function SplitSessionPage({ params }: { params: { code: string } }) {
  const code = params.code.toUpperCase()
  const [session, setSession] = useState<SessionData | null>(null)
  const [notFound, setNotFound] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const [contributor, setContributor] = useState(emptyContributor)
  const [shares, setShares] = useState<Record<string, { writer: string; performer: string; producer: string }>>({})
  const [signatureFor, setSignatureFor] = useState<string | null>(null)
  const [signatureName, setSignatureName] = useState("")
  const [copied, setCopied] = useState(false)

  const load = useCallback(async () => {
    const res = await fetch(`/api/split-sessions/${code}`, { cache: "no-store" })
    if (!res.ok) {
      setNotFound(true)
      return
    }
    const data: SessionData = await res.json()
    setSession(data)
    setShares((prev) => {
      const next = { ...prev }
      for (const p of data.participants) {
        if (!next[p.id]) {
          next[p.id] = {
            writer: p.writerShare != null ? String(p.writerShare) : "",
            performer: p.performerShare != null ? String(p.performerShare) : "",
            producer: p.producerShare != null ? String(p.producerShare) : "",
          }
        }
      }
      return next
    })
  }, [code])

  useEffect(() => {
    load()
  }, [load])

  const act = async (fn: () => Promise<Response>) => {
    setBusy(true)
    setError("")
    try {
      const res = await fn()
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error ?? `Request failed (${res.status})`)
      }
      await load()
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.")
      return false
    } finally {
      setBusy(false)
    }
  }

  const addContributor = (e: React.FormEvent) => {
    e.preventDefault()
    act(() =>
      fetch(`/api/split-sessions/${code}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contributor),
      })
    ).then((ok) => ok && setContributor(emptyContributor))
  }

  const saveSplits = () => {
    if (!session) return
    const splits = session.participants.map((p) => ({
      participantId: p.id,
      writerShare: shares[p.id]?.writer === "" ? undefined : Number(shares[p.id]?.writer),
      performerShare: shares[p.id]?.performer === "" ? undefined : Number(shares[p.id]?.performer),
      producerShare: shares[p.id]?.producer === "" ? undefined : Number(shares[p.id]?.producer),
    }))
    act(() =>
      fetch(`/api/split-sessions/${code}/splits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ splits }),
      })
    )
  }

  const sign = (e: React.FormEvent) => {
    e.preventDefault()
    if (!signatureFor) return
    act(() =>
      fetch(`/api/split-sessions/${code}/handshake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantId: signatureFor, signature: signatureName }),
      })
    ).then((ok) => {
      if (ok) {
        setSignatureFor(null)
        setSignatureName("")
      }
    })
  }

  const finalize = () => {
    act(() => fetch(`/api/split-sessions/${code}/finalize`, { method: "POST" }))
  }

  const copyCode = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6 text-center text-sm text-muted-foreground">
            <p>
              No session with code <code className="font-mono">{code}</code>.
            </p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/splits">Back to split sheets</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const locked = session.status === "locked"
  const allSigned =
    session.participants.length > 0 && session.participants.every((p) => p.handshake?.signedAt)
  const writerTotal = session.participants.reduce((sum, p) => {
    const v = Number(shares[p.id]?.writer)
    return sum + (Number.isFinite(v) ? v : 0)
  }, 0)

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">{session.workingTitle}</h1>
            <p className="text-sm text-muted-foreground">
              {session.studio ? `${session.studio} · ` : ""}
              {locked ? "Sealed" : "In progress"}
            </p>
          </div>
          <button
            onClick={copyCode}
            className="flex items-center gap-2 rounded border bg-white px-3 py-1.5 font-mono text-sm hover:bg-gray-50"
            title="Copy session code"
          >
            {code}
            {copied ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>

        {error && (
          <p className="rounded border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        {locked && (
          <Card className="border-green-300">
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6">
              <p className="flex items-center gap-2 text-sm font-medium text-green-700">
                <ShieldCheck className="h-5 w-5" />
                This agreement is sealed. Every signature is hash-anchored.
              </p>
              <Button asChild variant="outline">
                <Link href={`/verify/${code}`}>Open public verification</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Contributors &amp; splits{" "}
              <span className="ml-2 text-xs font-normal text-muted-foreground">
                writer total: {writerTotal}%{writerTotal !== 100 && " (must reach 100% before sealing)"}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {session.participants.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No contributors yet — add everyone on the record below.
              </p>
            )}
            {session.participants.map((p) => (
              <div key={p.id} className="rounded border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-medium">
                      {p.stageName ? `${p.stageName} (${p.legalName})` : p.legalName}
                    </span>
                    <span className="ml-2 text-xs uppercase tracking-wide text-muted-foreground">
                      {p.role}
                    </span>
                  </div>
                  {p.handshake?.signedAt ? (
                    <span className="flex items-center gap-1 text-xs font-medium text-green-700">
                      <CheckCircle2 className="h-4 w-4" />
                      signed {p.handshake.signedAt.slice(0, 10)}
                    </span>
                  ) : locked ? null : (
                    <Button size="sm" variant="outline" onClick={() => setSignatureFor(p.id)}>
                      Sign
                    </Button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  {(["writer", "performer", "producer"] as const).map((kind) => (
                    <div key={kind} className="space-y-1">
                      <Label className="text-xs capitalize">{kind} %</Label>
                      <Input
                        type="number"
                        min={0}
                        max={100}
                        disabled={locked || !!p.handshake?.signedAt}
                        value={shares[p.id]?.[kind] ?? ""}
                        onChange={(e) =>
                          setShares((prev) => ({
                            ...prev,
                            [p.id]: { ...prev[p.id], [kind]: e.target.value },
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {!locked && session.participants.length > 0 && (
              <Button onClick={saveSplits} disabled={busy} variant="outline">
                Save splits
              </Button>
            )}
          </CardContent>
        </Card>

        {!locked && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <UserPlus className="h-5 w-5 text-primary" />
                Add a contributor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={addContributor} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label>Legal name</Label>
                  <Input
                    value={contributor.legalName}
                    onChange={(e) => setContributor({ ...contributor, legalName: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label>Stage name (optional)</Label>
                  <Input
                    value={contributor.stageName}
                    onChange={(e) => setContributor({ ...contributor, stageName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={contributor.email}
                    onChange={(e) => setContributor({ ...contributor, email: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label>Role</Label>
                  <Input
                    value={contributor.role}
                    onChange={(e) => setContributor({ ...contributor, role: e.target.value })}
                    placeholder="e.g. hook, verse, producer"
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button type="submit" disabled={busy} className="w-full">
                    Add contributor
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {!locked && (
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-6">
              <p className="text-sm text-muted-foreground">
                {allSigned
                  ? "Everyone has signed — seal the agreement to lock it and generate the documents."
                  : "Sealing unlocks once every contributor has signed."}
              </p>
              <Button onClick={finalize} disabled={!allSigned || busy}>
                {busy ? "Working…" : "Seal agreement"}
              </Button>
            </CardContent>
          </Card>
        )}

        {signatureFor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle className="text-base">Sign this split agreement</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={sign} className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Type your full legal name as your signature. It is hashed with the
                    agreement into a SHA-256 anchor at the moment of signing.
                  </p>
                  <Input
                    autoFocus
                    value={signatureName}
                    onChange={(e) => setSignatureName(e.target.value)}
                    placeholder="Full legal name"
                    required
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSignatureFor(null)
                        setSignatureName("")
                      }}
                    >
                      Cancel
                    </Button>
                    <Button type="submit" disabled={busy || !signatureName.trim()}>
                      Sign &amp; anchor
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
