
"use client"


import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Upload, Music, DollarSign, TrendingUp } from 'lucide-react'

export default function ArtistDashboard() {
  const [showEarnings, setShowEarnings] = useState(true)
  const router = useRouter()

  const handleUploadWork = () => {
    router.push("/works/new")
  }
  const handleViewCatalog = () => {
    router.push("/works")
  }
  const handleWithdraw = () => {
    router.push("/payments/instant")
  }
  const handleViewAnalytics = () => {
    router.push("/analytics")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-32 rounded-lg bg-blue-600 flex items-center justify-center px-4">
              <span className="font-bold text-white text-lg">SMPT</span>
            </div>
            <span className="text-xl font-bold">SoundProtocol</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-600 hover:text-blue-600">
              Home
            </Link>
            <Link href="/settings/profile" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Dashboard Main */}
            <div>
              <div className="bg-white p-8 rounded-xl shadow-lg border">
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="text-2xl">🎤</span>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">Artist Dashboard</h1>
                    <p className="text-gray-600">Welcome back! Here are your latest stats and actions.</p>
                  </div>
                </div>


                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Earnings Overview</h2>
                    <button
                      className="text-blue-600 hover:underline text-sm"
                      onClick={() => setShowEarnings((v) => !v)}
                    >
                      {showEarnings ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {showEarnings && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-blue-600">$2,340.50</div>
                        <div className="text-sm text-gray-600">This Month</div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-green-600">$18,900.00</div>
                        <div className="text-sm text-gray-600">Total Earnings</div>
                      </div>
                    </div>
                  )}

                  {/* Quick Actions Card */}
                  <div className="mt-8">
                    <div className="bg-white rounded-lg shadow border">
                      <div className="p-4 border-b">
                        <h3 className="font-semibold flex items-center gap-2">
                          Quick Actions
                        </h3>
                      </div>
                      <div className="p-4 space-y-3">
                        <Button className="w-full justify-start" variant="outline" onClick={() => router.push('/upload?type=pdf')}>
                          <Upload className="h-4 w-4 mr-2 text-red-500" />
                          Upload PDF Statement
                        </Button>
                        <Button className="w-full justify-start" variant="outline" onClick={handleUploadWork}>
                          <Upload className="h-4 w-4 mr-2" />
                          Upload Work
                        </Button>
                        <Button className="w-full justify-start" variant="outline" onClick={handleViewCatalog}>
                          <Music className="h-4 w-4 mr-2" />
                          View Catalog
                        </Button>
                        <Button className="w-full justify-start" variant="outline" onClick={handleWithdraw}>
                          <DollarSign className="h-4 w-4 mr-2" />
                          Withdraw
                        </Button>
                        <Button className="w-full justify-start" variant="outline" onClick={handleViewAnalytics}>
                          <TrendingUp className="h-4 w-4 mr-2" />
                          View Analytics
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t">
                  <p className="text-center text-gray-600">
                    Need help?{' '}
                    <Link href="/support" className="text-blue-600 hover:underline">
                      Contact Support
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Stats & Info */}
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                <h2 className="text-xl font-bold mb-4">🎵 Artist Benefits</h2>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600">✓</span>
                    </div>
                    <span>Get paid in 0-2 days instead of 90</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600">✓</span>
                    </div>
                    <span>Connect STIM, ASCAP, BMI accounts</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600">✓</span>
                    </div>
                    <span>Upload PDF royalty statements</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600">✓</span>
                    </div>
                    <span>Track earnings in real-time</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow border">
                <h2 className="text-xl font-bold mb-4">📊 Quick Stats</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">5,000+</div>
                    <div className="text-sm text-gray-600">Artists</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">87%</div>
                    <div className="text-sm text-gray-600">Faster Payments</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">∞</div>
                    <div className="text-sm text-gray-600">Works Tracked</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">24/7</div>
                    <div className="text-sm text-gray-600">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
