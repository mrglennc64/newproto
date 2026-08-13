import type { PrismaClient } from "@core/db";

export interface CreateSessionInput {
  workingTitle: string;
  studioLocation?: string;
  createdBy?: string;
}

function makeSessionCode(): string {
  // 6-char uppercase alphanumeric, matching the spec's join-code style.
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export async function createSession(prisma: PrismaClient, input: CreateSessionInput) {
  const session = await prisma.artistSession.create({
    data: {
      workingTitle: input.workingTitle,
      studio: input.studioLocation,
      createdByUserId: input.createdBy,
      sessionCode: makeSessionCode(),
      status: "active",
    },
  });

  return {
    sessionId: session.id,
    sessionCode: session.sessionCode,
    joinUrl: `/handshake/${session.sessionCode}`,
  };
}
