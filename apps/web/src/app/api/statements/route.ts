import { NextResponse } from "next/server"
import { createHash } from "node:crypto"
import Papa from "papaparse"
import { prisma } from "@core/db"
import { saveDocument } from "@core/pdf"
import { extractRows, reconcile, type RegistryWork } from "@core/soundbridge"

export async function GET() {
  const statements = await prisma.statement.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { events: true, issues: true } } },
  })
  return NextResponse.json(statements)
}

async function buildRegistry(): Promise<RegistryWork[]> {
  const works = await prisma.work.findMany({ include: { contributors: true } })
  const sessionIds = works.map((w) => w.artistSessionId).filter((x): x is string => Boolean(x))
  const sessions = sessionIds.length
    ? await prisma.artistSession.findMany({
        where: { id: { in: sessionIds } },
        select: { id: true, status: true },
      })
    : []
  const sealed = new Set(sessions.filter((s) => s.status === "locked").map((s) => s.id))
  return works.map((w) => ({
    id: w.id,
    title: w.title,
    isrc: w.isrc,
    hasSealedSplit: w.artistSessionId ? sealed.has(w.artistSessionId) : false,
    shareTotal: w.contributors.reduce((sum, c) => sum + (c.share ?? 0), 0),
    roles: Array.from(new Set(w.contributors.map((c) => c.role))),
  }))
}

export async function POST(req: Request) {
  const form = await req.formData()
  const file = form.get("file")
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "file is required (multipart form field 'file')" }, { status: 400 })
  }
  const source = String(form.get("source") ?? "generic-csv").trim() || "generic-csv"
  const period = String(form.get("period") ?? "").trim() || null

  const bytes = new Uint8Array(await file.arrayBuffer())
  const docHash = createHash("sha256").update(bytes).digest("hex")
  const text = new TextDecoder("utf-8").decode(bytes)

  const parsed = Papa.parse<string[]>(text.trim(), { skipEmptyLines: true })
  if (parsed.errors.length > 0 && parsed.data.length < 2) {
    return NextResponse.json({ error: `CSV parse failed: ${parsed.errors[0].message}` }, { status: 400 })
  }
  const rows = extractRows(parsed.data)
  if (rows === null) {
    return NextResponse.json(
      { error: "Could not find title/earnings columns — is this a distributor statement export?" },
      { status: 400 }
    )
  }

  const registry = await buildRegistry()
  const report = reconcile(rows, registry)

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
  const saved = await saveDocument(`statement-${docHash.slice(0, 12)}-${safeName}`, bytes)

  const statement = await prisma.statement.create({
    data: {
      filename: file.name,
      source,
      period,
      docHash,
      storageUrl: saved.storageUrl,
      rowCount: report.totals.rowCount,
      totalAmount: report.totals.totalAmount,
      events: {
        create: report.rows.map((r) => ({
          workId: r.workId ?? null,
          isrc: r.isrc ?? null,
          trackTitle: r.trackTitle,
          artist: r.artist ?? null,
          store: r.store ?? null,
          territory: r.territory ?? null,
          quantity: r.quantity ?? null,
          amount: r.amount,
          currency: r.currency,
          matchType: r.matchType,
        })),
      },
      issues: {
        create: report.gaps.map((g) => ({
          workId: g.workId ?? null,
          type: g.type,
          severity: g.severity,
          detail: g.detail,
          amountAtRisk: g.amountAtRisk,
        })),
      },
    },
    include: { events: true, issues: true },
  })

  return NextResponse.json(statement, { status: 201 })
}
