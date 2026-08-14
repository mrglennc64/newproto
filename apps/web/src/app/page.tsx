import Link from "next/link"
import {
  ArrowRight,
  FileCheck2,
  Fingerprint,
  PenTool,
  Radar,
  ScrollText,
  ShieldCheck,
} from "lucide-react"

// SoundProtocol landing — fronts what is actually live:
// /finder, /works, /splits, /verify, /recovery. Visual family follows the
// SMPT seal (silver on black) and usesmpt.com, not the app's internal pages.

const steps = [
  {
    n: "01",
    title: "Find",
    body: "Scan public registries for your recordings — ISRCs, releases, what exists under your name.",
    href: "/finder",
    label: "Royalty finder",
  },
  {
    n: "02",
    title: "Register",
    body: "Put the work in your registry: ISRC, contributors, roles, shares.",
    href: "/works",
    label: "Works catalog",
  },
  {
    n: "03",
    title: "Contract",
    body: "Attach the agreements behind the split. Every document is SHA-256 hashed — an immutable chain of title.",
    href: "/works",
    label: "Contracts",
  },
  {
    n: "04",
    title: "Seal",
    body: "Every contributor signs from their own phone. Each signature is hash-anchored the moment it lands.",
    href: "/splits",
    label: "Split sheets",
  },
  {
    n: "05",
    title: "Prove & recover",
    body: "A public verify link for the agreement, and SoundBridge reconciliation to find the money you're owed.",
    href: "/recovery",
    label: "Recovery",
  },
]

const features = [
  {
    icon: Radar,
    title: "Royalty finder",
    body: "Live registry lookups by artist, title, or ISRC. See what the world has on file for your recordings.",
    href: "/finder",
  },
  {
    icon: ScrollText,
    title: "Works & contracts",
    body: "A catalog keyed by ISRC with contributors, shares, recoupment, and hashed contract documents.",
    href: "/works",
  },
  {
    icon: PenTool,
    title: "Digital Handshake",
    body: "Split sheets signed by every contributor, sealed into SHA-256 anchors. No signatures, no seal.",
    href: "/splits",
  },
  {
    icon: FileCheck2,
    title: "Public verification",
    body: "Anyone — a label, a lawyer, a PRO — can check a sealed agreement from its hash or session code.",
    href: "/verify",
  },
  {
    icon: ShieldCheck,
    title: "SoundBridge recovery",
    body: "Upload distributor statements. Every row reconciled against your registry, every gap priced.",
    href: "/recovery",
  },
  {
    icon: Fingerprint,
    title: "UMO evidence packages",
    body: "Export any work as a Universal Music Object: attribution, rules, provenance, one canonical hash.",
    href: "/works",
  },
]

const navLinks = [
  { href: "/finder", label: "Finder" },
  { href: "/works", label: "Works" },
  { href: "/splits", label: "Splits" },
  { href: "/recovery", label: "Recovery" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Nav */}
      <header className="border-b border-neutral-800">
        <nav
          aria-label="Main"
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4"
        >
          <Link href="/" className="text-sm font-black uppercase tracking-[0.2em]">
            Sound<span className="text-neutral-400">Protocol</span>
          </Link>
          <div className="hidden items-center gap-6 sm:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs font-medium uppercase tracking-widest text-neutral-400 transition hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <Link
            href="/verify"
            className="rounded-full bg-white px-4 py-2 text-[11px] font-black uppercase tracking-widest text-neutral-950 transition hover:bg-neutral-300"
          >
            Verify →
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-24">
        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-500">
          The protocol layer for music creation
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Your music. Your splits.
          <br />
          <span className="text-neutral-400">Sealed, provable, paid.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
          SoundProtocol turns a track into a verifiable object: who made it, who gets
          what, which contract says so — signed by everyone, hashed at the moment of
          agreement, and checkable by anyone.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/splits"
            className="inline-flex items-center gap-2 rounded-sm bg-white px-8 py-4 text-xs font-black uppercase tracking-widest text-neutral-950 transition hover:bg-neutral-300"
          >
            Seal a split <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link
            href="/finder"
            className="inline-flex items-center gap-2 rounded-sm border border-neutral-700 px-8 py-4 text-xs font-black uppercase tracking-widest text-white transition hover:border-neutral-400"
          >
            Find your royalties
          </Link>
        </div>
        <p className="mt-8 text-xs text-neutral-500">
          Verify it. Don&apos;t trust it. — every seal on this platform resolves at{" "}
          <Link href="/verify" className="underline decoration-neutral-700 underline-offset-4 hover:text-neutral-300">
            sp.usesmpt.com/verify
          </Link>
        </p>
      </section>

      {/* Pipeline steps */}
      <section aria-labelledby="pipeline" className="border-y border-neutral-800 bg-neutral-900/40">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 id="pipeline" className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-500">
            How the pipeline runs
          </h2>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-sm border border-neutral-800 bg-neutral-800 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s) => (
              <li key={s.n} className="bg-neutral-950 p-6">
                <span className="font-mono text-xs text-neutral-600">{s.n}</span>
                <h3 className="mt-2 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.body}</p>
                <Link
                  href={s.href}
                  className="mt-4 inline-block text-[11px] font-bold uppercase tracking-widest text-neutral-500 transition hover:text-white"
                >
                  {s.label} →
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features" className="mx-auto max-w-6xl px-6 py-20">
        <h2 id="features" className="text-2xl font-bold tracking-tight">
          Everything on this page is live
        </h2>
        <p className="mt-2 max-w-xl text-neutral-400">
          No mockups, no coming-soon screenshots. Every card links to the working tool.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.href}
              className="group rounded-sm border border-neutral-800 p-6 transition hover:border-neutral-500"
            >
              <f.icon className="h-5 w-5 text-neutral-400" aria-hidden />
              <h3 className="mt-4 font-bold group-hover:text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">{f.body}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Creator Shield */}
      <section aria-labelledby="shield" className="border-t border-neutral-800 bg-neutral-900/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-neutral-500">
                Creator Shield
              </p>
              <h2 id="shield" className="mt-4 text-3xl font-bold tracking-tight">
                Seal your track before you upload it.
              </h2>
              <p className="mt-4 leading-relaxed text-neutral-400">
                False copyright claims hit small creators every day — someone else claims
                your upload, and the platform believes them by default. SoundProtocol
                can&apos;t stop a bogus claim from being filed. It makes sure you win the
                dispute: your seal predates their claim, your chain of title carries real
                signatures from real contributors, and your verify link is evidence a
                platform, label, or lawyer can check in seconds.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/works/new"
                  className="rounded-sm bg-white px-6 py-3 text-xs font-black uppercase tracking-widest text-neutral-950 transition hover:bg-neutral-300"
                >
                  Register a work
                </Link>
                <Link
                  href="/splits"
                  className="rounded-sm border border-neutral-700 px-6 py-3 text-xs font-black uppercase tracking-widest text-white transition hover:border-neutral-400"
                >
                  Start a session
                </Link>
              </div>
            </div>
            <div className="flex justify-center" aria-hidden>
              <div className="flex h-56 w-56 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950">
                <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border border-neutral-800 text-center">
                  <Fingerprint className="h-12 w-12 text-neutral-300" strokeWidth={1.25} />
                  <p className="mt-3 px-4 text-[9px] font-black uppercase leading-tight tracking-[0.2em] text-neutral-500">
                    SMPT Certified
                    <br />
                    Verification &amp; Audit
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-xs text-neutral-500">
          <p>
            SoundProtocol · Layer 5 of the{" "}
            <a href="https://usesmpt.com" className="underline decoration-neutral-700 underline-offset-4 hover:text-neutral-300">
              SMPT royalty ecosystem
            </a>
          </p>
          <div className="flex gap-6">
            <a href="https://btb.usesmpt.com" className="transition hover:text-neutral-300">
              BlessTheBeat
            </a>
            <Link href="/verify" className="transition hover:text-neutral-300">
              Verify a seal
            </Link>
            <Link href="/recovery" className="transition hover:text-neutral-300">
              Recovery
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
