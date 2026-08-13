import type { PrismaClient } from "@core/db";
import {
  renderSplitSheet,
  renderArtistCertificate,
  saveDocument,
} from "@core/pdf";

export async function finalizeSession(prisma: PrismaClient, sessionId: string) {
  const session = await prisma.artistSession.findUnique({
    where: { id: sessionId },
    include: { participants: { include: { handshake: true } } },
  });

  if (!session) {
    throw new Error(`ArtistSession ${sessionId} not found`);
  }

  const splitSheetPdf = await renderSplitSheet(session);
  const certPdf = await renderArtistCertificate(session);

  const splitSheet = await saveDocument(
    `split-sheet-${session.sessionCode}.pdf`,
    splitSheetPdf
  );
  const certificate = await saveDocument(
    `artist-certificate-${session.sessionCode}.pdf`,
    certPdf
  );

  await prisma.document.createMany({
    data: [
      {
        artistSessionId: session.id,
        type: "split_sheet",
        storageUrl: splitSheet.storageUrl,
      },
      {
        artistSessionId: session.id,
        type: "artist_cert",
        storageUrl: certificate.storageUrl,
      },
    ],
  });

  await prisma.artistSession.update({
    where: { id: session.id },
    data: { status: "locked" },
  });

  return {
    status: "complete" as const,
    documents: {
      splitSheet: splitSheet.storageUrl,
      certificate: certificate.storageUrl,
    },
  };
}
