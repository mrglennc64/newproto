import crypto from 'crypto'

const SECRET = process.env.JWT_SECRET || 'dev-secret'

function base64url(input) {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export function sign(payload, opts = {}) {
  const header = { alg: 'HS256', typ: 'JWT' }
  const iat = Math.floor(Date.now() / 1000)
  let exp
  if (opts.expiresIn) {
    // opts.expiresIn in seconds
    exp = iat + opts.expiresIn
  } else {
    // default 7 days
    exp = iat + 7 * 24 * 60 * 60
  }
  const body = { ...payload, iat, exp }
  const encodedHeader = base64url(JSON.stringify(header))
  const encodedPayload = base64url(JSON.stringify(body))
  const signature = crypto
    .createHmac('sha256', SECRET)
    .update(`${encodedHeader}.${encodedPayload}`)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
  return `${encodedHeader}.${encodedPayload}.${signature}`
}

export function verify(token) {
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const [encodedHeader, encodedPayload, signature] = parts
    const expected = crypto
      .createHmac('sha256', SECRET)
      .update(`${encodedHeader}.${encodedPayload}`)
      .digest('base64')
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '')
    // constant-time compare
    const valid = crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
    if (!valid) return null
    const payloadJson = Buffer.from(encodedPayload, 'base64').toString('utf8')
    const payload = JSON.parse(payloadJson)
    const now = Math.floor(Date.now() / 1000)
    if (payload.exp && payload.exp < now) return null
    return payload
  } catch (e) {
    return null
  }
}
