export default function DspPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white">
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-32 rounded-lg bg-indigo-600 flex items-center justify-center px-4">
              <span className="font-bold text-white text-lg">SMPT</span>
            </div>
            <span className="text-xl font-bold">SoundProtocol</span>
          </div>
          <nav className="flex items-center gap-6">
            <a className="text-sm font-medium text-muted-foreground hover:text-primary" href="/">
              Home
            </a>
            <a className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-indigo-600 text-white hover:bg-indigo-700 h-10 px-4 py-2" href="/login">
              Login
            </a>
          </nav>
        </div>
      </header>

      <section className="container py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-100 mb-6">
              <span className="text-3xl">🚚</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              For <span className="text-indigo-600">Distributors & DSPs</span>
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Integrate with DistroKid, TuneCore, Spotify and reduce artist churn with instant payments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-2xl font-bold mb-4">DSP Solutions</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-600">✓</span>
                  </div>
                  <span>API integration with major platforms</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-600">✓</span>
                  </div>
                  <span>Automated payout processing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-indigo-100 flex items-center justify-center">
                    <span className="text-indigo-600">✓</span>
                  </div>
                  <span>Artist retention analytics</span>
                </li>
              </ul>
              <div className="mt-8">
                <a 
                  href="/signup?role=dsp"
                  className="inline-flex items-center justify-center w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700"
                >
                  Start Free Trial as DSP
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border">
              <h3 className="text-2xl font-bold mb-4">DSP Dashboard Preview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Artist Retention</span>
                  <span className="font-bold text-green-600">85%</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Revenue Share</span>
                  <span className="font-bold">$2.5M</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <span>Platforms Integrated</span>
                  <span className="font-bold">8</span>
                </div>
              </div>
              <div className="mt-8">
                <a 
                  href="/demo"
                  className="inline-flex items-center justify-center w-full border border-indigo-600 text-indigo-600 py-3 rounded-lg hover:bg-indigo-50"
                >
                  View DSP Demo
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
