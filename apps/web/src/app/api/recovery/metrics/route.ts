import { NextResponse } from "next/server"
import { prisma } from "@core/db"

// The live recovery dashboard numbers — real aggregates, not a story.
export const dynamic = "force-dynamic"

export async function GET() {
  const [statements, events, eventSum, matchedCount, riskSum, openIssues, works, sealedSplits] =
    await Promise.all([
      prisma.statement.count(),
      prisma.royaltyEvent.count(),
      prisma.royaltyEvent.aggregate({ _sum: { amount: true } }),
      prisma.royaltyEvent.count({ where: { NOT: { workId: null } } }),
      prisma.reconciliationIssue.aggregate({
        where: { resolved: false },
        _sum: { amountAtRisk: true },
      }),
      prisma.reconciliationIssue.count({ where: { resolved: false } }),
      prisma.work.count(),
      prisma.artistSession.count({ where: { status: "locked" } }),
    ])

  return NextResponse.json({
    statementsProcessed: statements,
    tracksProcessed: events,
    totalProcessedAmount: eventSum._sum.amount ?? 0,
    matchedEvents: matchedCount,
    valueAtRisk: riskSum._sum.amountAtRisk ?? 0,
    openIssues,
    worksRegistered: works,
    sealedSplits,
  })
}
