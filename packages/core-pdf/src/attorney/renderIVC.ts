import { PdfBuilder } from "../layout";
import { type CaseLike, when } from "./caseTypes";

/** Identity Verification Certificate. */
export async function renderIVC(caseRecord: CaseLike): Promise<Uint8Array> {
  const b = await PdfBuilder.create();

  b.title("IDENTITY VERIFICATION CERTIFICATE", { center: true });
  b.subtitle("Digital Handshake — Attorney Authorization", { center: true });
  b.spacer(8);

  b.metaRow("Case Reference", caseRecord.caseRef);
  b.metaRow("Recording", caseRecord.recordingTitle);
  b.metaRow("ISRC", caseRecord.isrc);

  for (const h of caseRecord.handshakes) {
    b.sectionHeading(`${h.legalName}${h.stageName ? ` (${h.stageName})` : ""}`);
    b.kvTable([
      { label: "Email", value: h.email },
      { label: "Biometric", value: h.biometricStatus },
      { label: "Signed At", value: when(h.signedAt) },
      { label: "Hash Anchor", value: h.hashAnchor ?? "—" },
    ]);
  }

  return b.save();
}
