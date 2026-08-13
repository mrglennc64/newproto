import type { PrismaClient } from "@core/db";

export interface CompleteBiometricInput {
  handshakeId: string;
  biometricStatus: string;
}

export async function completeBiometric(
  prisma: PrismaClient,
  input: CompleteBiometricInput
) {
  await prisma.attorneyHandshake.update({
    where: { id: input.handshakeId },
    data: { biometricStatus: input.biometricStatus },
  });

  return { status: "ok" as const };
}
