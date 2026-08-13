import { NextResponse } from "next/server";
import { prisma } from "@core/db";

export async function GET(
  _req: Request,
  { params }: { params: { sessionId: string } }
) {
  const session = await prisma.artistSession.findUnique({
    where: { id: params.sessionId },
    include: { participants: { include: { handshake: true } } },
  });

  if (!session) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  return NextResponse.json(session);
}
