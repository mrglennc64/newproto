import { withAuth } from './_utils/withAuth'

async function handler(req, res) {
  // req.user is populated by withAuth
  return res.status(200).json({ ok: true, user: req.user })
}

export default withAuth(handler)
