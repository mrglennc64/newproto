export default function HandshakeHome() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-2xl font-bold text-[--brand]">Artist Digital Handshake</h1>
      <p className="mt-2 text-neutral-600">
        Create or join a session. UI is pending — the backend API is live at{" "}
        <code className="font-mono">/api/artist-sessions</code>.
      </p>
      <ul className="mt-6 list-disc pl-6 text-sm text-neutral-700">
        <li>POST /api/artist-sessions — create session</li>
        <li>POST /api/artist-sessions/[id]/join — join</li>
        <li>POST /api/artist-sessions/[id]/splits — enter splits</li>
        <li>POST /api/artist-sessions/[id]/handshake — biometric + signature</li>
        <li>POST /api/artist-sessions/[id]/finalize — generate PDFs</li>
      </ul>
    </main>
  );
}
