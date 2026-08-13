// Dev smoke seed: one sealed artist session to exercise /verify/[anchor].
import { PrismaClient } from "@prisma/client"
import { createHash } from "node:crypto"

const prisma = new PrismaClient()

const sha256 = (obj) => createHash("sha256").update(JSON.stringify(obj)).digest("hex")

const existing = await prisma.artistSession.findUnique({ where: { sessionCode: "SMOKE1" } })
if (existing) {
  await prisma.artistSession.delete({ where: { id: existing.id } })
}

const session = await prisma.artistSession.create({
  data: {
    workingTitle: "A-Town Anthem (smoke test)",
    studio: "Patchwerk, Atlanta",
    sessionCode: "SMOKE1",
    status: "locked",
    participants: {
      create: [
        {
          legalName: "Marcus Lee",
          stageName: "Lil Metro",
          email: "metro@example.com",
          role: "hook",
          writerShare: 30,
          performerShare: 30,
        },
        {
          legalName: "Deshawn Carter",
          stageName: "TrapGod",
          email: "trapgod@example.com",
          role: "producer",
          writerShare: 20,
          producerShare: 100,
        },
      ],
    },
  },
  include: { participants: true },
})

for (const p of session.participants) {
  const payload = {
    sessionId: session.id,
    participantId: p.id,
    legalName: p.legalName,
    splits: { writer: p.writerShare, performer: p.performerShare, producer: p.producerShare },
  }
  await prisma.artistHandshake.create({
    data: {
      sessionId: session.id,
      participantId: p.id,
      biometricStatus: "verified",
      signedAt: new Date(),
      hashAnchor: sha256(payload),
      payload: JSON.stringify(payload),
    },
  })
}

const anchors = await prisma.artistHandshake.findMany({
  where: { sessionId: session.id },
  select: { hashAnchor: true },
})
console.log("sessionCode: SMOKE1")
console.log("anchor:", anchors[0].hashAnchor)
await prisma.$disconnect()
