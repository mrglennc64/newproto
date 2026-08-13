import { NextResponse } from "next/server";
import { prisma } from "@core/db";
import { completeHandshake } from "@core/handshake";

export async function POST(
  req: Request,
  { params }: { params: { sessionId: string } }
) {
  const body = await req.json();
  const result = await completeHandshake(prisma, params.sessionId, {
    participantId: body.participantId,
    biometricStatus: body.biometricStatus,
    signature: body.signature,
  });
  return NextResponse.json(result);
}
