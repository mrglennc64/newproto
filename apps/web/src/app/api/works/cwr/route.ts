import { NextResponse } from "next/server"
import { prisma } from "@core/db"
import { buildCWR, toCwrWork, validateForCwr, type CwrPublisher } from "@core/cwr"

export const dynamic = "force-dynamic"

// GET /api/works/cwr            -> CWR file for every registered work
// GET /api/works/cwr?ids=a,b    -> CWR file for specific works
// Optional query overrides: submitter, ipi, pro, publisherShare, status=NWR|REV
// ?check=1 returns the preflight report as JSON instead of the file.
export async function GET(req: Request) {
  const url = new URL(req.url)
  const ids = url.searchParams.get("ids")?.split(",").filter(Boolean)
  const status = url.searchParams.get("status") === "REV" ? "REV" : "NWR"

  const publisher: CwrPublisher = {
    name: (url.searchParams.get("submitter") ?? "SOUNDPROTOCOL PUBLISHING LLC").toUpperCase(),
    ipi: url.searchParams.get("ipi") ?? "00000000000",
    pro: (url.searchParams.get("pro") ?? "ASCAP").toUpperCase(),
    share: Number(url.searchParams.get("publisherShare") ?? 50),
  }

  const works = await prisma.work.findMany({
    where: ids?.length ? { id: { in: ids } } : undefined,
    include: { contributors: true },
    orderBy: { createdAt: "asc" },
  })
  if (!works.length) {
    return NextResponse.json({ error: "no works to export" }, { status: 404 })
  }

  const cwrWorks = works.map((w) => toCwrWork(w, publisher, status))
  const problems = cwrWorks.flatMap(validateForCwr)

  if (url.searchParams.get("check") === "1") {
    return NextResponse.json({
      works: cwrWorks.length,
      ready: problems.length === 0,
      problems,
    })
  }

  const file = buildCWR(cwrWorks, { name: publisher.name, ipi: publisher.ipi })
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, "")

  return new NextResponse(file, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=ascii",
      "Content-Disposition": `attachment; filename="CW${today}_SOUNDPROTOCOL.V21"`,
      // Registrations that would bounce, surfaced without blocking the export:
      "X-CWR-Problems": String(problems.length),
    },
  })
}
