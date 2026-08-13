import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { updateSplits } from "@core/handshake"

export async function POST(
  req: Request,
  { params }: { params: { code: string } }
) {
  const session = await prisma.artistSession.findUnique({
    where: { sessionCode: params.code.toUpperCase() },
  })
  if (!session) {
    return NextResponse.json({ error: "not_found" }, { status: 404 })
  }
  if (session.status === "locked") {
    return NextResponse.json({ error: "session_locked" }, { status: 409 })
  }
  const body = await req.json()
  if (!Array.isArray(body.splits)) {
    return NextResponse.json({ error: "splits array is required" }, { status: 400 })
  }
  const result = await updateSplits(prisma, body.splits)
  return NextResponse.json(result)
}
