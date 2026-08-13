import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { joinSession } from "@core/handshake"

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
  if (!body.legalName?.trim() || !body.email?.trim() || !body.role?.trim()) {
    return NextResponse.json(
      { error: "legalName, email and role are required" },
      { status: 400 }
    )
  }
  const result = await joinSession(prisma, session.id, {
    legalName: body.legalName.trim(),
    stageName: body.stageName?.trim() || undefined,
    email: body.email.trim(),
    role: body.role.trim(),
    managerEmail: body.managerEmail?.trim() || undefined,
    lawyerEmail: body.lawyerEmail?.trim() || undefined,
  })
  return NextResponse.json(result)
}
