import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { finalizeSession } from "@core/handshake"

export async function POST(
  _req: Request,
  { params }: { params: { code: string } }
) {
  const session = await prisma.artistSession.findUnique({
    where: { sessionCode: params.code.toUpperCase() },
    include: { participants: { include: { handshake: true } } },
  })
  if (!session) {
    return NextResponse.json({ error: "not_found" }, { status: 404 })
  }
  if (session.status === "locked") {
    return NextResponse.json({ error: "already_finalized" }, { status: 409 })
  }
  const unsigned = session.participants.filter((p) => !p.handshake?.signedAt)
  if (session.participants.length === 0 || unsigned.length > 0) {
    return NextResponse.json(
      { error: "all_participants_must_sign", pending: unsigned.map((p) => p.legalName) },
      { status: 409 }
    )
  }
  const result = await finalizeSession(prisma, session.id)
  return NextResponse.json(result)
}
