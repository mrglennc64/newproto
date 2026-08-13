import type { PrismaClient } from "@core/db";

export interface CaptureIdentityInput {
  legalName: string;
  stageName?: string;
  email: string;
}

export async function captureIdentity(
  prisma: PrismaClient,
  caseRef: string,
  input: CaptureIdentityInput
) {
  const caseRecord = await prisma.attorneyCase.findUnique({
    where: { caseRef },
  });

  if (!caseRecord) {
    throw new Error(`AttorneyCase ${caseRef} not found`);
  }

  const handshake = await prisma.attorneyHandshake.create({
    data: {
      caseId: caseRecord.id,
      legalName: input.legalName,
      stageName: input.stageName,
      email: input.email,
      biometricStatus: "pending",
    },
  });

  return { handshakeId: handshake.id };
}
