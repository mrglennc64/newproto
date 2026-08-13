import { NextResponse } from "next/server";
import { prisma } from "@core/db";
import { createSession } from "@core/handshake";

export async function POST(req: Request) {
  const body = await req.json();
  const result = await createSession(prisma, {
    workingTitle: body.workingTitle,
    studioLocation: body.studioLocation,
    createdBy: body.createdBy,
  });
  return NextResponse.json(result);
}
