export default function ArtistPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-32 rounded-lg bg-blue-600 flex items-center justify-center px-4">
              <span className="font-bold text-white text-lg">SMPT</span>
            </div>
            <span className="text-xl font-bold">SoundProtocol</span>
          </div>
          <nav className="flex items-center gap-6">
            <a className="text-sm font-medium text-muted-foreground hover:text-primary" href="/">
              Home
            </a>
            <a className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2" href="/login">
              Login
            </a>
          </nav>
        </div>
      </header>

      <section className="container py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-100 mb-6">
              <span className="text-3xl">🎵</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              For <span className="text-blue-600">Artists & Producers</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Get your royalties in days. Track earnings from all sources in one dashboard.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-2xl font-bold mb-4">Instant Royalty Payments</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-600">✓</span>
                  </div>
                  <span>90-day wait becomes 0-2 days</span>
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
                  <span>Real-time streaming earnings</span>
                </li>
              </ul>
              <div className="mt-8">
                <a 
                  href="/signup?role=artist"
                  className="inline-flex items-center justify-center w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
                >
                  Start Free Trial as Artist
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-2xl font-bold mb-4">Artist Dashboard Preview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Available Now</span>
                  <span className="font-bold text-green-600">125,430 SEK</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Pending Royalties</span>
                  <span className="font-bold">45,210 SEK</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Works Tracked</span>
                  <span className="font-bold">87</span>
                </div>
              </div>
              <div className="mt-8">
                <a 
                  href="/demo"
                  className="inline-flex items-center justify-center w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50"
                >
                  View Artist Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
