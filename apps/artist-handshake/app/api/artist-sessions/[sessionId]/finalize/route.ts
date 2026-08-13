import { NextResponse } from "next/server";
import { prisma } from "@core/db";
import { finalizeSession } from "@core/handshake";

export async function POST(
  _req: Request,
  { params }: { params: { sessionId: string } }
) {
  const result = await finalizeSession(prisma, params.sessionId);
  return NextResponse.json(result);
}
