import type { PrismaClient } from "@core/db";

export interface StartCaseInput {
  caseRef: string;
  isrc: string;
  recordingTitle: string;
  primaryArtist: string;
  performerName: string;
  performerRole: string;
  share: number;

  // Optional richer metadata for the real document templates.
  performerLegalName?: string;
  performerStageName?: string;
  ipiNumbers?: string;
  ipiNote?: string;
  claimBasis?: string;
  rsrReviewDate?: string | Date;
  rsrRegistryResult?: string;
  rsrCommercialStatus?: string;
  rsrCredited?: string;
  attorneyId?: string;
}

export async function startCaseHandshake(
  prisma: PrismaClient,
  input: StartCaseInput
) {
  const caseRecord = await prisma.attorneyCase.create({
    data: {
      caseRef: input.caseRef,
      isrc: input.isrc,
      recordingTitle: input.recordingTitle,
      primaryArtist: input.primaryArtist,
      performerName: input.performerName,
      performerRole: input.performerRole,
      share: input.share,
      performerLegalName: input.performerLegalName,
      performerStageName: input.performerStageName,
      ipiNumbers: input.ipiNumbers,
      ipiNote: input.ipiNote,
      claimBasis: input.claimBasis,
      rsrReviewDate: input.rsrReviewDate
        ? new Date(input.rsrReviewDate)
        : undefined,
      rsrRegistryResult: input.rsrRegistryResult,
      rsrCommercialStatus: input.rsrCommercialStatus,
      rsrCredited: input.rsrCredited,
      attorneyId: input.attorneyId,
      status: "handshake_pending",
    },
  });

  return { caseId: caseRecord.id, caseRef: caseRecord.caseRef };
}
