import { sign } from '../../../utils/jwt'

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { username, password } = req.body || {}

  // Very small stub: accept any username/password for dev/demo
  if (!username || !password) {
    return res.status(400).json({ message: 'Missing credentials' })
  }

  // Map simple usernames to roles for demo/testing
  const roleMap = {
    alice: ['artist'],
    bob: ['label'],
    carl: ['publisher'],
    admin: ['pro_admin', 'admin'],
  }

  const user = {
    id: username,
    name: username.charAt(0).toUpperCase() + username.slice(1),
    roles: roleMap[username] || ['artist'],
  }

  const token = sign({ user })

  // Set cookie (HttpOnly; add Secure when running on HTTPS in prod)
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : ''
  res.setHeader(
    'Set-Cookie',
    `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${7 * 24 * 60 * 60}${secure}`
  )
  return res.status(200).json({ user })
}
