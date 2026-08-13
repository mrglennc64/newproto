export default function HandshakeStep({
  params,
}: {
  params: { sessionCode: string };
}) {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-xl font-bold text-[--brand]">
        Handshake · {params.sessionCode}
      </h1>
      <p className="mt-2 text-neutral-600">
        Biometric + signature — UI pending.
      </p>
    </main>
  );
}
