import { NextResponse } from "next/server"
import { createHash } from "node:crypto"
import { prisma } from "@core/db"
import { saveDocument } from "@core/pdf"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const contracts = await prisma.contract.findMany({
    where: { workId: params.id },
    orderBy: { createdAt: "desc" },
  })
  return NextResponse.json(contracts)
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const work = await prisma.work.findUnique({ where: { id: params.id } })
  if (!work) return NextResponse.json({ error: "work not found" }, { status: 404 })

  const form = await req.formData()
  const file = form.get("file")
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "file is required (multipart form field 'file')" }, { status: 400 })
  }
  const title = String(form.get("title") ?? file.name).trim()
  const territory = String(form.get("territory") ?? "").trim() || null
  const notes = String(form.get("notes") ?? "").trim() || null
  const effectiveDateRaw = String(form.get("effectiveDate") ?? "").trim()

  const bytes = new Uint8Array(await file.arrayBuffer())
  const docHash = createHash("sha256").update(bytes).digest("hex")

  // Immutable naming: hash-prefixed so the stored file can never be silently swapped.
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
  const saved = await saveDocument(`contract-${docHash.slice(0, 12)}-${safeName}`, bytes)

  const contract = await prisma.contract.create({
    data: {
      workId: work.id,
      title,
      storageUrl: saved.storageUrl,
      docHash,
      territory,
      notes,
      effectiveDate: effectiveDateRaw ? new Date(effectiveDateRaw) : null,
    },
  })
  return NextResponse.json(contract, { status: 201 })
}
