export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  // Expire cookie
  res.setHeader('Set-Cookie', 'token=; Path=/; HttpOnly; Max-Age=0; SameSite=Lax')
  return res.status(200).json({ ok: true })
}
