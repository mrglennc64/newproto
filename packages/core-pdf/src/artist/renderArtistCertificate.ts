import { renderSimpleDocument, type DocSection } from "../helpers";

interface HandshakeLike {
  biometricStatus: string;
  signedAt?: Date | string | null;
  hashAnchor: string;
}

interface ParticipantLike {
  legalName: string;
  stageName?: string | null;
  email: string;
  handshake?: HandshakeLike | null;
}

interface SessionLike {
  workingTitle: string;
  sessionCode: string;
  participants: ParticipantLike[];
}

const when = (d?: Date | string | null) =>
  d ? new Date(d).toISOString() : "not signed";

export async function renderArtistCertificate(
  session: SessionLike
): Promise<Uint8Array> {
  const sections: DocSection[] = [
    {
      heading: "Recording",
      lines: [
        { label: "Working title", value: session.workingTitle },
        { label: "Session code", value: session.sessionCode },
      ],
    },
  ];

  for (const p of session.participants) {
    sections.push({
      heading: `${p.legalName}${p.stageName ? ` (${p.stageName})` : ""}`,
      lines: [
        { label: "Email", value: p.email },
        {
          label: "Biometric",
          value: p.handshake?.biometricStatus ?? "not captured",
        },
        { label: "Signed at", value: when(p.handshake?.signedAt) },
        { label: "Hash anchor", value: p.handshake?.hashAnchor ?? "—" },
      ],
    });
  }

  return renderSimpleDocument({
    title: "Certificate of Authorization",
    subtitle: "Digital Handshake — Artist Identity & Consent",
    sections,
  });
}
