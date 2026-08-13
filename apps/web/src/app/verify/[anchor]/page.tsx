import { prisma } from "@core/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Clock, ShieldAlert, FileText } from "lucide-react"

// Always resolve against the live database — never prerendered.
export const dynamic = "force-dynamic"

function shortHash(hash: string | null | undefined) {
  if (!hash) return "—"
  return hash.length > 20 ? `${hash.slice(0, 10)}…${hash.slice(-8)}` : hash
}

export default async function VerifyPage({ params }: { params: { anchor: string } }) {
  const anchor = decodeURIComponent(params.anchor)

  // Look up by per-signer hash anchor first, then by session code.
  const handshake = await prisma.artistHandshake.findFirst({
    where: { hashAnchor: anchor },
    select: { sessionId: true },
  })

  const session = await prisma.artistSession.findFirst({
    where: handshake ? { id: handshake.sessionId } : { sessionCode: anchor },
    include: {
      participants: { include: { handshake: true } },
      documents: true,
    },
  })

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <Card className="w-full max-w-lg border-red-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <ShieldAlert className="h-6 w-6" />
              No sealed record found
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            <p>
              Nothing in the SoundProtocol registry matches{" "}
              <code className="rounded bg-gray-100 px-1 py-0.5 font-mono">{anchor}</code>.
            </p>
            <p className="mt-2">
              Check that the verification ID or session code was copied exactly. If it came
              from a split sheet PDF, use the hash anchor printed in its seal block.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const signedCount = session.participants.filter((p) => p.handshake?.signedAt).length
  const allSigned = signedCount === session.participants.length && session.participants.length > 0
  const sealed = session.status === "locked" && allSigned

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className={sealed ? "border-green-300" : "border-amber-300"}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {sealed ? (
                <>
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                  <span className="text-green-700">Sealed split agreement</span>
                </>
              ) : (
                <>
                  <Clock className="h-6 w-6 text-amber-600" />
                  <span className="text-amber-700">Agreement in progress</span>
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
              <div>
                <dt className="text-muted-foreground">Working title</dt>
                <dd className="font-medium">{session.workingTitle}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Session code</dt>
                <dd className="font-mono">{session.sessionCode}</dd>
              </div>
              {session.studio && (
                <div>
                  <dt className="text-muted-foreground">Studio</dt>
                  <dd>{session.studio}</dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">Signatures</dt>
                <dd>
                  {signedCount} of {session.participants.length} contributors
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Created</dt>
                <dd>{session.createdAt.toISOString().slice(0, 19).replace("T", " ")} UTC</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Last updated</dt>
                <dd>{session.updatedAt.toISOString().slice(0, 19).replace("T", " ")} UTC</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Contributors &amp; splits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs uppercase tracking-wide text-muted-foreground">
                    <th className="py-2 pr-4">Name</th>
                    <th className="py-2 pr-4">Role</th>
                    <th className="py-2 pr-4">Writer</th>
                    <th className="py-2 pr-4">Performer</th>
                    <th className="py-2 pr-4">Producer</th>
                    <th className="py-2 pr-4">Signed</th>
                    <th className="py-2">Hash anchor</th>
                  </tr>
                </thead>
                <tbody>
                  {session.participants.map((p) => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">
                        {p.stageName ? `${p.stageName} (${p.legalName})` : p.legalName}
                      </td>
                      <td className="py-2 pr-4">{p.role}</td>
                      <td className="py-2 pr-4">{p.writerShare != null ? `${p.writerShare}%` : "—"}</td>
                      <td className="py-2 pr-4">{p.performerShare != null ? `${p.performerShare}%` : "—"}</td>
                      <td className="py-2 pr-4">{p.producerShare != null ? `${p.producerShare}%` : "—"}</td>
                      <td className="py-2 pr-4">
                        {p.handshake?.signedAt
                          ? p.handshake.signedAt.toISOString().slice(0, 10)
                          : "pending"}
                      </td>
                      <td className="py-2 font-mono text-xs">{shortHash(p.handshake?.hashAnchor)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {session.documents.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Sealed documents</CardTitle>
            </CardHeader>
            <CardContent className="text-sm">
              <ul className="space-y-1">
                {session.documents.map((d) => (
                  <li key={d.id} className="flex items-center gap-2">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <span className="capitalize">{d.type.replace(/_/g, " ")}</span>
                    {d.hashAnchor && (
                      <span className="font-mono text-xs text-muted-foreground">
                        {shortHash(d.hashAnchor)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        <p className="text-center text-xs text-muted-foreground">
          SoundProtocol verification · records are SHA-256 hashes of the signed agreement
          payload; a matching anchor proves the agreement existed in this form at signing time.
        </p>
      </div>
    </div>
  )
}
