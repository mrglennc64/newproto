// Very small token helper for local/dev stubs only.
// Replace with strong JWT signing + verification in production.

export function createToken(payload) {
  const json = JSON.stringify(payload)
  return Buffer.from(json).toString('base64')
}

export function parseToken(token) {
  try {
    const json = Buffer.from(token, 'base64').toString('utf8')
    return JSON.parse(json)
  } catch (e) {
    return null
  }
}
