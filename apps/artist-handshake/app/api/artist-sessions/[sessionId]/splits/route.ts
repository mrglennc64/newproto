import { NextResponse } from "next/server";
import { prisma } from "@core/db";
import { updateSplits } from "@core/handshake";

export async function POST(
  req: Request,
  _ctx: { params: { sessionId: string } }
) {
  const body = await req.json();
  const result = await updateSplits(prisma, body.splits ?? []);
  return NextResponse.json(result);
}
