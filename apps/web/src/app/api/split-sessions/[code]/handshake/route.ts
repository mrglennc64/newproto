import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { completeHandshake } from "@core/handshake"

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
  const body = await req.json()
  if (!body.participantId || !body.signature?.trim()) {
    return NextResponse.json(
      { error: "participantId and signature are required" },
      { status: 400 }
    )
  }
  const existing = await prisma.artistHandshake.findUnique({
    where: { participantId: body.participantId },
  })
  if (existing) {
    return NextResponse.json({ error: "already_signed" }, { status: 409 })
  }
  const result = await completeHandshake(prisma, session.id, {
    participantId: body.participantId,
    biometricStatus: body.biometricStatus ?? "none",
    signature: body.signature.trim(),
  })
  return NextResponse.json(result)
}
