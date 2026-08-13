import { renderSimpleDocument, type DocSection } from "../helpers";

interface ParticipantLike {
  legalName: string;
  stageName?: string | null;
  role: string;
  writerShare?: number | null;
  performerShare?: number | null;
  producerShare?: number | null;
}

interface SessionLike {
  workingTitle: string;
  studio?: string | null;
  sessionCode: string;
  participants: ParticipantLike[];
}

const pct = (n?: number | null) => (n == null ? "—" : `${n}%`);

export async function renderSplitSheet(session: SessionLike): Promise<Uint8Array> {
  const sections: DocSection[] = [
    {
      heading: "Session",
      lines: [
        { label: "Working title", value: session.workingTitle },
        { label: "Studio", value: session.studio ?? "—" },
        { label: "Session code", value: session.sessionCode },
      ],
    },
  ];

  for (const p of session.participants) {
    sections.push({
      heading: `${p.legalName}${p.stageName ? ` (${p.stageName})` : ""}`,
      lines: [
        { label: "Role", value: p.role },
        { label: "Writer share", value: pct(p.writerShare) },
        { label: "Performer share", value: pct(p.performerShare) },
        { label: "Producer share", value: pct(p.producerShare) },
      ],
    });
  }

  return renderSimpleDocument({
    title: "Split Sheet",
    subtitle: "Digital Handshake — Artist Collaboration",
    sections,
  });
}
