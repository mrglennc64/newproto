import type { PrismaClient } from "@core/db";
import { buildAttorneyPayload } from "../hash/buildPayload";
import { computeHash, stableStringify } from "../hash/computeHash";

export interface SignAuthorizationInput {
  handshakeId: string;
  signature: string;
}

export async function signAuthorization(
  prisma: PrismaClient,
  input: SignAuthorizationInput
) {
  const handshake = await prisma.attorneyHandshake.findUnique({
    where: { id: input.handshakeId },
    include: { case: true },
  });

  if (!handshake) {
    throw new Error(`AttorneyHandshake ${input.handshakeId} not found`);
  }

  const signedAt = new Date();

  const payload = buildAttorneyPayload({
    caseRef: handshake.case.caseRef,
    isrc: handshake.case.isrc,
    performer: handshake.legalName,
    signature: input.signature,
    signedAt: signedAt.toISOString(),
  });

  const payloadJson = stableStringify(payload);
  const hash = computeHash(payloadJson);

  await prisma.attorneyHandshake.update({
    where: { id: handshake.id },
    data: { signedAt, hashAnchor: hash, payload: payloadJson },
  });

  return { hash };
}
