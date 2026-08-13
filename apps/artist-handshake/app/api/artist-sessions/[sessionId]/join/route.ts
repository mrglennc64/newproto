import { NextResponse } from "next/server";
import { prisma } from "@core/db";
import { joinSession } from "@core/handshake";

export async function POST(
  req: Request,
  { params }: { params: { sessionId: string } }
) {
  const body = await req.json();
  const result = await joinSession(prisma, params.sessionId, {
    legalName: body.legalName,
    stageName: body.stageName,
    email: body.email,
    role: body.role,
    managerEmail: body.managerEmail,
    lawyerEmail: body.lawyerEmail,
  });
  return NextResponse.json(result);
}
