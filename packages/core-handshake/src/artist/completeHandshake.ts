import type { PrismaClient } from "@core/db";
import { buildArtistPayload } from "../hash/buildPayload";
import { computeHash, stableStringify } from "../hash/computeHash";

export interface CompleteHandshakeInput {
  participantId: string;
  biometricStatus: string;
  signature: string;
}

export async function completeHandshake(
  prisma: PrismaClient,
  sessionId: string,
  input: CompleteHandshakeInput
) {
  const signedAt = new Date();

  const payload = buildArtistPayload({
    sessionId,
    participantId: input.participantId,
    biometricStatus: input.biometricStatus,
    signature: input.signature,
    signedAt: signedAt.toISOString(),
  });

  // Store the canonical JSON string so the hash recomputes from the stored row.
  const payloadJson = stableStringify(payload);
  const hash = computeHash(payloadJson);

  const handshake = await prisma.artistHandshake.create({
    data: {
      sessionId,
      participantId: input.participantId,
      biometricStatus: input.biometricStatus,
      signedAt,
      hashAnchor: hash,
      payload: payloadJson,
    },
  });

  return { handshakeId: handshake.id, hash };
}
