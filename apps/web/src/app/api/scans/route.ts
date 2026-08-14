import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { runScan } from "@core/scanner"

export const dynamic = "force-dynamic"

export async function GET() {
  const scans = await prisma.royaltyScan.findMany({
    orderBy: { createdAt: "desc" },
    take: 25,
    select: { id: true, artist: true, title: true, isrc: true, status: true, createdAt: true },
  })
  return NextResponse.json(scans)
}

export async function POST(req: Request) {
  const body = await req.json()
  const artist = String(body.artist ?? "").trim()
  const title = String(body.title ?? "").trim()
  const isrc = String(body.isrc ?? "").trim().toUpperCase() || undefined
  if (!isrc && (!artist || !title)) {
    return NextResponse.json(
      { error: "Provide artist + title, or an ISRC." },
      { status: 400 }
    )
  }

  const result = await runScan({ artist, title, isrc })

  const scan = await prisma.royaltyScan.create({
    data: {
      artist: artist || "(by ISRC)",
      title: title || isrc || "",
      isrc: isrc ?? null,
      status: result.status,
      sources: JSON.stringify(result.sources),
      results: JSON.stringify(result.recordings),
    },
  })

  return NextResponse.json(
    { id: scan.id, ...result },
    { status: result.status === "failed" ? 502 : 201 }
  )
}
