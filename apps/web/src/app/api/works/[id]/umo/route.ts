import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { sealUmo, UMO_VERSION, type UniversalMusicObject } from "@core/umo"

const split = (s: string | null): string[] | undefined =>
  s ? s.split(",").filter(Boolean) : undefined

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const work = await prisma.work.findUnique({
    where: { id: params.id },
    include: { contributors: true, contracts: true },
  })
  if (!work) return NextResponse.json({ error: "not_found" }, { status: 404 })

  let splitSession: { sessionCode: string; anchors: string[] } | null = null
  if (work.artistSessionId) {
    const session = await prisma.artistSession.findUnique({
      where: { id: work.artistSessionId },
      include: { participants: { include: { handshake: true } } },
    })
    if (session) {
      splitSession = {
        sessionCode: session.sessionCode,
        anchors: session.participants
          .map((p) => p.handshake?.hashAnchor)
          .filter((h): h is string => Boolean(h)),
      }
    }
  }

  const provenance = [
    { at: work.createdAt.toISOString(), event: "created", detail: `work registered: ${work.title}` },
    ...work.contributors.map((c) => ({
      at: c.createdAt.toISOString(),
      event: "contributor_added",
      detail: `${c.name} (${c.role})`,
    })),
    ...work.contracts.map((c) => ({
      at: c.createdAt.toISOString(),
      event: "contract_attached",
      detail: c.title,
      hashAnchor: c.docHash,
    })),
    ...(splitSession
      ? splitSession.anchors.map((a) => ({
          at: work.updatedAt.toISOString(),
          event: "split_sealed",
          hashAnchor: a,
        }))
      : []),
  ].sort((a, b) => a.at.localeCompare(b.at))

  const umo: UniversalMusicObject = sealUmo({
    umoVersion: UMO_VERSION,
    generatedAt: new Date().toISOString(),
    work: {
      id: work.id,
      title: work.title,
      isrc: work.isrc ?? undefined,
      iswc: work.iswc ?? undefined,
      genres: split(work.genres),
      territories: split(work.territories),
      releaseDate: work.releaseDate?.toISOString().slice(0, 10),
      durationSec: work.durationSec ?? undefined,
      recordingLabel: work.recordingLabel ?? undefined,
      publisher: work.publisher ?? undefined,
      status: work.status,
    },
    assets: [], // populated once the upload/stem pipeline lands (Phase 3+)
    attribution: {
      contributors: work.contributors.map((c) => ({
        id: c.id,
        name: c.name,
        role: c.role,
        share: c.share ?? undefined,
        ipiNumber: c.ipiNumber ?? undefined,
        email: c.email ?? undefined,
        status: c.status,
      })),
    },
    rules: {
      contracts: work.contracts.map((c) => ({
        title: c.title,
        docHash: c.docHash,
        territory: c.territory ?? undefined,
        effectiveDate: c.effectiveDate?.toISOString().slice(0, 10),
        notes: c.notes ?? undefined,
      })),
      recoupment: { advanceAmount: work.advanceAmount, recoupedAmount: work.recoupedAmount },
    },
    settlement: splitSession
      ? { splitSessionCode: splitSession.sessionCode, signatureAnchors: splitSession.anchors }
      : undefined,
    provenance,
  })

  return new NextResponse(JSON.stringify(umo, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="${(work.isrc ?? work.id)}.umo.json"`,
    },
  })
}
