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

export function withAuth(handler, { roles } = {}) {
  return async (req, res) => {
    const cookies = parseCookies(req)
    const token = cookies.token
    if (!token) return res.status(401).json({ message: 'Not authenticated' })
    const payload = verify(token)
    if (!payload || !payload.user) return res.status(401).json({ message: 'Invalid or expired token' })
    const user = payload.user
    if (roles && roles.length > 0) {
      const allowed = roles.some((r) => (Array.isArray(user.roles) ? user.roles.includes(r) : user.role === r))
      if (!allowed) return res.status(403).json({ message: 'Forbidden' })
    }
    req.user = user
    return handler(req, res)
  }
}
