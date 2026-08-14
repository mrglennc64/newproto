import { NextResponse } from "next/server"
import { prisma } from "@core/db"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const statement = await prisma.statement.findUnique({
    where: { id: params.id },
    include: {
      events: { orderBy: { amount: "desc" } },
      issues: { orderBy: { amountAtRisk: "desc" } },
    },
  })
  if (!statement) return NextResponse.json({ error: "not_found" }, { status: 404 })
  return NextResponse.json(statement)
}
