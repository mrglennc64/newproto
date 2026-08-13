"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth"
import { Music, Mail, Lock, User, AlertCircle } from 'lucide-react'

export default function SignupPage() {
  const router = useRouter()
  const { setUser } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      // Mock signup - replace with real API
      setTimeout(() => {
        setUser({
          id: 'user_456',
          email,
          name,
          role: 'artist',
          isVerified: false,
          settings: {
            currency: 'USD',
            language: 'en',
            notifications: {
              email: true,
              push: false,
              paymentAlerts: true,
              royaltyUpdates: true,
            },
            twoFactorEnabled: false,
            defaultView: 'dashboard',
          },
          onboarding: {
            completed: false,
            steps: {
              profile: false,
              verification: false,
              bankAccount: false,
              proLinking: false,
            },
          },
          subscription: {
            plan: 'free',
            status: 'trialing',
            features: [],
          },
        })
        setLoading(false)
        router.push("/dashboard")
      }, 1000)
    } catch (err) {
      setError("Signup failed. Please try again.")
      setLoading(false)
    }
  }

    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <div className="container flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-32 rounded-lg bg-primary flex items-center justify-center px-4">
                <span className="font-bold text-white text-lg">SMPT</span>
              </div>
              <span className="text-xl font-bold">Sound & Music Protocol Technology</span>
            </div>
            <nav className="flex items-center gap-6">
              <a className="text-sm font-medium text-muted-foreground hover:text-primary" href="/">
                Home
              </a>
              <a className="text-sm font-medium text-muted-foreground hover:text-primary" href="/login">
                Login
              </a>
            </nav>
          </div>
        </header>

        <section className="container py-20">
          <div className="mx-auto max-w-md text-center">
            <h1 className="text-4xl font-bold tracking-tight">Get Started</h1>
            <p className="mt-4 text-gray-600">Create your free account</p>
            
            <div className="mt-8 bg-white p-8 rounded-lg shadow-sm border">
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <input 
                    type="password" 
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="••••••••"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90"
                >
                  Start Free Trial
                </button>
              </form>
              
              <div className="mt-6 text-center">
                <a href="/" className="text-primary hover:underline">
                  ← Back to Home
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    )
}
