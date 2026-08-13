"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, Mail, Lock, ArrowLeft, Scale, BookOpen, Award } from 'lucide-react'
import { toast } from "sonner"

export default function PublisherLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success("Welcome back, publisher!")
      router.push("/dashboard/publisher")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-1/2 bg-gradient-to-br from-violet-500 to-purple-600 p-8 flex flex-col justify-between text-white">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
            <FileText className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold">SoundProtocol</span>
        </div>
        <div className="max-w-md">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-8 w-8" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Publisher Portal</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Streamline Royalty Distribution</h1>
          <p className="text-violet-100">Automate writer payments, track licensing revenue, and manage your catalog with enterprise-grade tools built for publishers.</p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3"><Scale className="h-5 w-5 text-yellow-300" /><span>Automated split calculations</span></div>
            <div className="flex items-center gap-3"><Scale className="h-5 w-5 text-yellow-300" /><span>Writer payment automation</span></div>
            <div className="flex items-center gap-3"><Scale className="h-5 w-5 text-yellow-300" /><span>License tracking & management</span></div>
          </div>
        </div>
        <div className="text-sm text-violet-200">Serving 150+ publishing companies</div>
      </div>
      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-xl">
            <CardHeader className="space-y-1">
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-lg bg-violet-100 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-violet-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-center">Publisher Login</CardTitle>
              <CardDescription className="text-center">Sign in to your publishing account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="publisher@example.com" className="pl-10" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} required />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link href="/forgot-password" className="text-sm text-primary hover:underline">Forgot password?</Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="password" type="password" className="pl-10" value={formData.password} onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))} required />
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? "Signing in..." : "Sign In as Publisher"}</Button>
                <div className="text-center text-sm space-y-2 mt-4">
                  <p>Don't have a publisher account? <Link href="/signup?role=publisher" className="text-primary hover:underline">Sign up</Link></p>
                  <p><Link href="/login" className="text-primary hover:underline inline-flex items-center"><ArrowLeft className="mr-2 h-3 w-3" />Back to all roles</Link></p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
