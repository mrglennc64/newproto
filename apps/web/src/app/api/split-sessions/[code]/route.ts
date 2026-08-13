import { NextResponse } from "next/server"
import { prisma } from "@core/db"

export async function GET(
  _req: Request,
  { params }: { params: { code: string } }
) {
  const session = await prisma.artistSession.findUnique({
    where: { sessionCode: params.code.toUpperCase() },
    include: { participants: { include: { handshake: true } }, documents: true },
  })
  if (!session) {
    return NextResponse.json({ error: "not_found" }, { status: 404 })
  }
  return NextResponse.json(session)
}
