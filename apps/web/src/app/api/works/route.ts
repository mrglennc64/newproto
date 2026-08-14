import { NextResponse } from "next/server"
import { prisma } from "@core/db"

const csv = (arr: unknown): string | null =>
  Array.isArray(arr) && arr.length ? arr.map(String).join(",") : null

export async function GET() {
  const works = await prisma.work.findMany({
    include: { contributors: true, contracts: { select: { id: true, title: true, docHash: true, territory: true } } },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(works)
}

export async function POST(req: Request) {
  const body = await req.json()
  if (!body.title?.trim()) {
    return NextResponse.json({ error: "title is required" }, { status: 400 })
  }
  if (body.isrc) {
    const existing = await prisma.work.findUnique({ where: { isrc: body.isrc } })
    if (existing) {
      return NextResponse.json({ error: "a work with this ISRC already exists", workId: existing.id }, { status: 409 })
    }
  }
  const work = await prisma.work.create({
    data: {
      title: body.title.trim(),
      isrc: body.isrc?.trim() || null,
      iswc: body.iswc?.trim() || null,
      genres: csv(body.genres),
      territories: csv(body.territories),
      releaseDate: body.releaseDate ? new Date(body.releaseDate) : null,
      durationSec: typeof body.durationSec === "number" ? body.durationSec : null,
      recordingLabel: body.recordingLabel?.trim() || null,
      publisher: body.publisher?.trim() || null,
      advanceAmount: typeof body.advanceAmount === "number" ? body.advanceAmount : 0,
      artistSessionId: body.artistSessionId || null,
      contributors: {
        create: (Array.isArray(body.contributors) ? body.contributors : []).map((c: any) => ({
          name: String(c.name ?? "").trim(),
          role: String(c.role ?? "writer"),
          share: typeof c.share === "number" ? c.share : null,
          email: c.email?.trim() || null,
          ipiNumber: c.ipiNumber?.trim() || null,
          pro: c.pro?.trim()?.toUpperCase() || null,
          status: c.status === "confirmed" ? "confirmed" : "pending",
        })),
      },
    },
    include: { contributors: true },
  })
  return NextResponse.json(work, { status: 201 })
}
