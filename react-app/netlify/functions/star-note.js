import { FieldValue } from 'firebase-admin/firestore'
import { getFirebaseServices, makeHmac } from './_shared/firebase.js'

const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000

function jsonResponse(status, payload, headers = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
      ...headers,
    },
  })
}

function isGiphyUrl(value) {
  if (typeof value !== 'string' || value.length > 2048) return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' &&
      (url.hostname === 'giphy.com' || url.hostname.endsWith('.giphy.com'))
  } catch {
    return false
  }
}

function validateNote(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null

  const author = typeof payload.author === 'string' ? payload.author.trim() : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''
  const { x, y } = payload
  const gifUrl = payload.gifUrl ?? null
  if (
    author.length > 32 ||
    message.length < 2 ||
    message.length > 280 ||
    !Number.isFinite(x) ||
    x < 0 ||
    x > 100 ||
    !Number.isFinite(y) ||
    y < 0 ||
    y > 100 ||
    (gifUrl !== null && !isGiphyUrl(gifUrl))
  ) {
    return null
  }

  return {
    author: author || 'Anonymous',
    message,
    gifUrl,
    x,
    y,
  }
}

async function saveNote(db, secret, ip, note) {
  const now = Date.now()
  const windowStart = Math.floor(now / RATE_WINDOW_MS) * RATE_WINDOW_MS
  const rateLimitId = makeHmac(secret, 'star-note-ip', ip)
  const rateLimitRef = db.collection('star_note_rate_limits').doc(rateLimitId)
  const noteRef = db.collection('notes').doc()

  await db.runTransaction(async (transaction) => {
    const rateLimit = await transaction.get(rateLimitRef)
    const rateData = rateLimit.data()
    const attempts = rateData?.windowStart === windowStart && Number.isSafeInteger(rateData.attempts)
      ? rateData.attempts
      : 0

    if (attempts >= RATE_LIMIT) {
      const error = new Error('You have added several stars recently. Try again later.')
      error.code = 'rate-limit-exceeded'
      error.retryAfter = Math.ceil((windowStart + RATE_WINDOW_MS - now) / 1000)
      throw error
    }

    transaction.set(rateLimitRef, {
      windowStart,
      attempts: attempts + 1,
      expiresAt: new Date(windowStart + RATE_WINDOW_MS),
    })
    transaction.create(noteRef, {
      ...note,
      timestamp: now,
      createdAt: FieldValue.serverTimestamp(),
    })
  })
}

export default async (request, context) => {
  if (request.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' }, { Allow: 'POST' })
  }

  if (!request.headers.get('content-type')?.includes('application/json')) {
    return jsonResponse(415, { error: 'Expected JSON.' })
  }

  let payload
  try {
    payload = await request.json()
  } catch {
    return jsonResponse(400, { error: 'Invalid request.' })
  }

  const note = validateNote(payload)
  if (!note) return jsonResponse(400, { error: 'The note is invalid.' })
  if (!context.ip) return jsonResponse(503, { error: 'Posting is temporarily unavailable.' })

  try {
    const { db, hmacSecret } = getFirebaseServices()
    await saveNote(db, hmacSecret, context.ip, note)
    return jsonResponse(201, { accepted: true })
  } catch (error) {
    if (error.code === 'rate-limit-exceeded') {
      return jsonResponse(
        429,
        { error: error.message },
        { 'Retry-After': String(error.retryAfter) },
      )
    }
    console.error('Star Notes could not save a note.', error)
    return jsonResponse(500, { error: 'Posting is temporarily unavailable.' })
  }
}
