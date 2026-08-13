"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Truck, Mail, Lock, ArrowLeft, Cloud, DollarSign, BarChart3 } from 'lucide-react'
import { toast } from "sonner"

export default function DistributorLoginPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({ email: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success("Welcome back, distributor!")
      router.push("/dashboard/distributor")
    }, 1500)
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-1/2 bg-gradient-to-br from-indigo-500 to-blue-700 p-8 flex flex-col justify-between text-white">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
            <Truck className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold">SoundProtocol</span>
        </div>
        <div className="max-w-md">
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="h-8 w-8" />
            <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full">Distributor Portal</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Automate Artist Payments</h1>
          <p className="text-indigo-100">Connect your platform, automate royalty payments, and reduce artist churn with instant payouts.</p>
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3"><BarChart3 className="h-5 w-5 text-yellow-300" /><span>Analytics integration</span></div>
            <div className="flex items-center gap-3"><BarChart3 className="h-5 w-5 text-yellow-300" /><span>Payment automation</span></div>
            <div className="flex items-center gap-3"><BarChart3 className="h-5 w-5 text-yellow-300" /><span>API access</span></div>
          </div>
        </div>
        <div className="text-sm text-indigo-200">Trusted by top distributors</div>
      </div>
      <div className="md:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Card className="border-0 shadow-xl">
            <CardHeader className="space-y-1">
              <div className="flex items-center justify-center mb-4">
                <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Truck className="h-6 w-6 text-indigo-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-center">Distributor Login</CardTitle>
              <CardDescription className="text-center">Sign in to your distributor account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="distributor@example.com" className="pl-10" value={formData.email} onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))} required />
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
                <Button type="submit" className="w-full" disabled={isLoading}>{isLoading ? "Signing in..." : "Sign In as Distributor"}</Button>
                <div className="text-center text-sm space-y-2 mt-4">
                  <p>Don't have a distributor account? <Link href="/signup?role=distributor" className="text-primary hover:underline">Sign up</Link></p>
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
