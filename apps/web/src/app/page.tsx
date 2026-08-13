

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, Zap, Shield, BarChart, Rocket } from 'lucide-react'
import Link from "next/link"
import { Navigation } from "@/components/Navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navigation />

      {/* Hero Section */}
      <section className="container py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Get Your Royalties in <span className="text-primary">Days</span>
          </h1>
          <p className="mt-6 text-lg" style={{ color: 'black' }}>
            SMPT accelerates music royalty payments from 90 days to 0-2 days. 
            Built for artists, labels, and PROs with enterprise-grade compliance.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/signup">Start Free Trial</Link>
            </Button>
            <div className="flex flex-wrap gap-4 justify-center mt-4">
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8 py-4 rounded-xl font-bold text-lg">
                <Link href="/demo">
                  <Rocket className="h-5 w-5 mr-2" />
                  View Live Demo
                </Link>
              </Button>
              <a 
                href="/upload" 
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:opacity-90"
              >
                🚀 Get Started
              </a>
              <Link 
                href="/marketplace" 
                className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg hover:shadow-xl"
              >
                <span>🛒</span>
                <span>Explore Marketplace</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Built for the Music Industry</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle>Instant Payments</CardTitle>
              <CardDescription>
                90-day wait becomes 0-2 days with optional instant access
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle>Unified Dashboard</CardTitle>
              <CardDescription>
                All royalties in one place: PROs, streaming, sync, and more
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle>Audit-Ready</CardTitle>
              <CardDescription>
                Automatic CIS/tax reporting and immutable audit trails
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <div className="h-12 w-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <BarChart className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle>Real-Time Analytics</CardTitle>
              <CardDescription>
                Track earnings as they happen, not quarterly
              </CardDescription>
            </CardHeader>
          </Card>
          {/* Marketplace Feature Card */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 flex flex-col justify-between">
            <div>
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-bold mb-3">Direct-to-Fan Marketplace</h3>
              <p className="text-gray-600 mb-4">
                Sell beats, samples, NFTs, and subscriptions directly to fans. Keep 90% of every sale.
              </p>
            </div>
            <a 
              href="/marketplace" 
              className="inline-flex items-center gap-2 text-purple-600 font-bold hover:text-purple-800"
            >
              Start Selling →
            </a>
          </div>
        </div>
        {/* Add this in features section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Advanced Infrastructure</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 border rounded-xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-3">Pipeline Dashboard</h3>
              <p className="text-gray-600 mb-4">
                Real-time monitoring of our triple-redundant storage system
              </p>
              <Link 
                href="/infrastructure" 
                className="inline-flex items-center text-blue-600 hover:text-blue-800"
              >
                View Pipeline Dashboard
                <span className="ml-2">→</span>
              </Link>
            </div>
            {/* Other features... */}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-16">
        <Card className="border-primary/20 bg-gradient-to-r from-primary/5 to-blue-50">
          <CardContent className="pt-12 pb-12">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Accelerate Your Royalties?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join PROs, labels, and artists who are already using SoundProtocol to get paid faster.
              </p>
              <Button size="lg" className="gap-2">
                <Zap className="h-4 w-4" />
                Start Free Pilot
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <div className="h-6 w-6 rounded-md bg-primary flex items-center justify-center">
              <span className="text-xs font-bold text-white">SP</span>
            </div>
            <span className="font-semibold">SoundProtocol</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © 2024 SoundProtocol. Built for the music industry.
          </div>
        </div>
      </footer>
    </div>
  );
}
