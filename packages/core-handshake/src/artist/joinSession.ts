import type { PrismaClient } from "@core/db";

export interface JoinSessionInput {
  legalName: string;
  stageName?: string;
  email: string;
  role: string;
  managerEmail?: string;
  lawyerEmail?: string;
}

export async function joinSession(
  prisma: PrismaClient,
  sessionId: string,
  input: JoinSessionInput
) {
  const participant = await prisma.artistSessionParticipant.create({
    data: {
      sessionId,
      legalName: input.legalName,
      stageName: input.stageName,
      email: input.email,
      role: input.role,
      managerEmail: input.managerEmail,
      lawyerEmail: input.lawyerEmail,
    },
  });

  return { participantId: participant.id };
}
