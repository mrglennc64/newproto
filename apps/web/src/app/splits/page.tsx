"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PenTool, LogIn } from "lucide-react"

export default function SplitsHomePage() {
  const router = useRouter()
  const [workingTitle, setWorkingTitle] = useState("")
  const [studio, setStudio] = useState("")
  const [joinCode, setJoinCode] = useState("")
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState("")

  const createSession = async (e: React.FormEvent) => {
    e.preventDefault()
    setCreating(true)
    setError("")
    try {
      const res = await fetch("/api/split-sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ workingTitle, studioLocation: studio }),
      })
      if (!res.ok) throw new Error((await res.json()).error ?? "create failed")
      const data = await res.json()
      router.push(`/splits/${data.sessionCode}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the session.")
      setCreating(false)
    }
  }

  const joinSession = (e: React.FormEvent) => {
    e.preventDefault()
    const code = joinCode.trim().toUpperCase()
    if (code) router.push(`/splits/${code}`)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">Split sheets</h1>
          <p className="mt-2 text-muted-foreground">
            Start a session in the studio, invite every contributor, agree the split, and
            seal it with a digital handshake.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <PenTool className="h-5 w-5 text-primary" />
              Start a new session
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={createSession} className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="title">Working title</Label>
                <Input
                  id="title"
                  value={workingTitle}
                  onChange={(e) => setWorkingTitle(e.target.value)}
                  placeholder='e.g. "A-Town Anthem"'
                  required
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="studio">Studio / location (optional)</Label>
                <Input
                  id="studio"
                  value={studio}
                  onChange={(e) => setStudio(e.target.value)}
                  placeholder="e.g. Patchwerk, Atlanta"
                />
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <Button type="submit" disabled={creating || !workingTitle.trim()} className="w-full">
                {creating ? "Creating…" : "Create session"}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <LogIn className="h-5 w-5 text-primary" />
              Join with a session code
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={joinSession} className="flex gap-2">
              <Input
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="6-character code, e.g. K3X9PA"
                className="font-mono uppercase"
                maxLength={6}
              />
              <Button type="submit" variant="outline" disabled={!joinCode.trim()}>
                Open
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
