import type { PrismaClient } from "@core/db";

export interface SplitInput {
  participantId: string;
  writerShare?: number;
  performerShare?: number;
  producerShare?: number;
}

export async function updateSplits(
  prisma: PrismaClient,
  splits: SplitInput[]
) {
  await prisma.$transaction(
    splits.map((s) =>
      prisma.artistSessionParticipant.update({
        where: { id: s.participantId },
        data: {
          writerShare: s.writerShare,
          performerShare: s.performerShare,
          producerShare: s.producerShare,
        },
      })
    )
  );

  return { status: "ok" as const };
}
