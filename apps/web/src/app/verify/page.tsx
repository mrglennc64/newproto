"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ShieldCheck } from "lucide-react"

export default function VerifyLookupPage() {
  const router = useRouter()
  const [value, setValue] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (trimmed) router.push(`/verify/${encodeURIComponent(trimmed)}`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-green-600" />
            Verify a split agreement
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-muted-foreground">
            Paste the hash anchor from a sealed split sheet, or a session code, to check the
            agreement against the SoundProtocol registry.
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Hash anchor or session code"
              className="font-mono"
            />
            <Button type="submit" disabled={!value.trim()}>
              Verify
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
