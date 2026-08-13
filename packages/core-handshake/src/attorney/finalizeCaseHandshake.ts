import type { PrismaClient } from "@core/db";
import {
  renderCoverLetter,
  renderLODPart1,
  renderSchedule1,
  renderRoyaltyStatusReview,
  renderIVC,
  renderChainOfCustody,
  saveDocument,
} from "@core/pdf";

export async function finalizeCaseHandshake(
  prisma: PrismaClient,
  caseRef: string
) {
  const caseRecord = await prisma.attorneyCase.findUnique({
    where: { caseRef },
    include: { handshakes: true, attorney: true },
  });

  if (!caseRecord) {
    throw new Error(`AttorneyCase ${caseRef} not found`);
  }

  // Render the full superset of documents.
  const [
    coverPdf,
    lodPdf,
    schedulePdf,
    rsrPdf,
    ivcPdf,
    cocPdf,
  ] = await Promise.all([
    renderCoverLetter(caseRecord),
    renderLODPart1(caseRecord),
    renderSchedule1(caseRecord),
    renderRoyaltyStatusReview(caseRecord),
    renderIVC(caseRecord),
    renderChainOfCustody(caseRecord),
  ]);

  const [cover, lod, schedule, rsr, ivc, coc] = await Promise.all([
    saveDocument(`cover-letter-${caseRef}.pdf`, coverPdf),
    saveDocument(`lod-part1-${caseRef}.pdf`, lodPdf),
    saveDocument(`schedule1-${caseRef}.pdf`, schedulePdf),
    saveDocument(`royalty-status-review-${caseRef}.pdf`, rsrPdf),
    saveDocument(`ivc-${caseRef}.pdf`, ivcPdf),
    saveDocument(`coc-hash-${caseRef}.pdf`, cocPdf),
  ]);

  await prisma.document.createMany({
    data: [
      { caseId: caseRecord.id, type: "cover_letter", storageUrl: cover.storageUrl },
      { caseId: caseRecord.id, type: "lod_part_1", storageUrl: lod.storageUrl },
      { caseId: caseRecord.id, type: "schedule_1", storageUrl: schedule.storageUrl },
      { caseId: caseRecord.id, type: "royalty_status_review", storageUrl: rsr.storageUrl },
      { caseId: caseRecord.id, type: "ivc", storageUrl: ivc.storageUrl },
      { caseId: caseRecord.id, type: "coc_hash", storageUrl: coc.storageUrl },
    ],
  });

  await prisma.attorneyCase.update({
    where: { caseRef },
    data: { status: "handshake_complete" },
  });

  return {
    status: "complete" as const,
    documents: {
      coverLetter: cover.storageUrl,
      lod: lod.storageUrl,
      schedule: schedule.storageUrl,
      royaltyStatusReview: rsr.storageUrl,
      ivc: ivc.storageUrl,
      hash: coc.storageUrl,
    },
  };
}
