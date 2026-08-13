import { NextResponse } from "next/server"
import { prisma } from "@core/db"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const work = await prisma.work.findUnique({
    where: { id: params.id },
    include: { contributors: true, contracts: true },
  })
  if (!work) return NextResponse.json({ error: "not_found" }, { status: 404 })

  // If linked to a split session, include its seal state for the UI.
  let splitSession = null
  if (work.artistSessionId) {
    splitSession = await prisma.artistSession.findUnique({
      where: { id: work.artistSessionId },
      select: { sessionCode: true, status: true },
    })
  }
  return NextResponse.json({ ...work, splitSession })
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const body = await req.json()
  const data: Record<string, unknown> = {}
  if (typeof body.status === "string" && ["active", "inactive", "disputed"].includes(body.status)) {
    data.status = body.status
  }
  if (typeof body.advanceAmount === "number") data.advanceAmount = body.advanceAmount
  if (typeof body.recoupedAmount === "number") data.recoupedAmount = body.recoupedAmount
  if (typeof body.splitSessionCode === "string") {
    const session = await prisma.artistSession.findUnique({
      where: { sessionCode: body.splitSessionCode.toUpperCase() },
    })
    if (!session) return NextResponse.json({ error: "split session not found" }, { status: 404 })
    data.artistSessionId = session.id
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "nothing to update" }, { status: 400 })
  }
  try {
    const work = await prisma.work.update({ where: { id: params.id }, data })
    return NextResponse.json(work)
  } catch {
    return NextResponse.json({ error: "not_found" }, { status: 404 })
  }
}
