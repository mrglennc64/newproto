import { verify } from '../../../utils/jwt'

function parseCookies(req) {
  const header = req.headers?.cookie
  if (!header) return {}
  return Object.fromEntries(
    header.split(';').map((c) => {
      const [k, ...v] = c.trim().split('=')
      return [k, decodeURIComponent(v.join('='))]
    })
  )
}

export default function handler(req, res) {
  const cookies = parseCookies(req)
  const token = cookies.token
  if (!token) return res.status(401).json({ message: 'Not authenticated' })
  const payload = verify(token)
  if (!payload || !payload.user) return res.status(401).json({ message: 'Invalid or expired token' })
  return res.status(200).json({ user: payload.user })
}
