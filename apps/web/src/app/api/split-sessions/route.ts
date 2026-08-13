import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { createSession } from "@core/handshake"

export async function POST(req: Request) {
  const body = await req.json()
  if (!body.workingTitle?.trim()) {
    return NextResponse.json({ error: "workingTitle is required" }, { status: 400 })
  }
  const result = await createSession(prisma, {
    workingTitle: body.workingTitle.trim(),
    studioLocation: body.studioLocation?.trim() || undefined,
    createdBy: body.createdBy,
  })
  return NextResponse.json(result)
}
