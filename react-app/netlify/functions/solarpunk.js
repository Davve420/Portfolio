import { createHash } from 'node:crypto'
import { FieldValue } from 'firebase-admin/firestore'
import { getFirebaseServices, makeHmac } from './_shared/firebase.js'

const RATE_LIMIT = 5
const RATE_WINDOW_MS = 60 * 60 * 1000
const COMMITMENTS_COLLECTION = 'solarpunk_commitments'
const COUNTERS_COLLECTION = 'solarpunk_counters'
const RATE_LIMITS_COLLECTION = 'solarpunk_rate_limits'

function jsonResponse(status, payload, cacheControl = 'no-store') {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Cache-Control': cacheControl,
      'Content-Type': 'application/json; charset=utf-8',
    },
  })
}

async function ensurePublicCounter(database) {
  const counterRef = database.collection(COUNTERS_COLLECTION).doc('public')
  const currentCounter = await counterRef.get()
  if (currentCounter.exists) return counterRef

  const existingCommitments = await database
    .collection(COMMITMENTS_COLLECTION)
    .count()
    .get()
  const count = existingCommitments.data().count

  try {
    await counterRef.create({ count, updatedAt: FieldValue.serverTimestamp() })
  } catch (error) {
    if (error.code !== 6 && error.code !== 'already-exists') throw error
  }

  return counterRef
}

async function readPublicCounter(database) {
  const counterRef = await ensurePublicCounter(database)
  const counter = await counterRef.get()
  const count = counter.data()?.count
  if (!Number.isSafeInteger(count) || count < 0) {
    throw new Error('Solar Punk counter has an invalid value.')
  }
  return count
}

async function saveCommitment(database, secret, email, ip) {
  const now = Date.now()
  const windowStart = Math.floor(now / RATE_WINDOW_MS) * RATE_WINDOW_MS
  const commitmentId = makeHmac(secret, 'email', email)
  const legacyId = createHash('sha256').update(email).digest('hex')
  const rateLimitId = makeHmac(secret, 'solarpunk-ip', ip)
  const commitmentRef = database.collection(COMMITMENTS_COLLECTION).doc(commitmentId)
  const legacyRef = database.collection(COMMITMENTS_COLLECTION).doc(legacyId)
  const rateLimitRef = database.collection(RATE_LIMITS_COLLECTION).doc(rateLimitId)
  const counterRef = await ensurePublicCounter(database)

  await database.runTransaction(async (transaction) => {
    const rateLimit = await transaction.get(rateLimitRef)
    const commitment = await transaction.get(commitmentRef)
    const legacyCommitment = await transaction.get(legacyRef)
    const counter = await transaction.get(counterRef)
    const rateData = rateLimit.data()
    const attempts = rateData?.windowStart === windowStart && Number.isSafeInteger(rateData.attempts)
      ? rateData.attempts
      : 0

    if (attempts >= RATE_LIMIT) {
      const error = new Error('Too many sign-up attempts.')
      error.code = 'rate-limit-exceeded'
      throw error
    }

    if (!counter.exists || !Number.isSafeInteger(counter.data().count)) {
      throw new Error('Solar Punk counter is not initialized.')
    }

    transaction.set(rateLimitRef, {
      windowStart,
      attempts: attempts + 1,
      expiresAt: new Date(windowStart + RATE_WINDOW_MS),
    })

    if (!commitment.exists && !legacyCommitment.exists) {
      transaction.create(commitmentRef, { createdAt: FieldValue.serverTimestamp() })
      transaction.update(counterRef, {
        count: counter.data().count + 1,
        updatedAt: FieldValue.serverTimestamp(),
      })
    }
  })
}

export default async (request, context) => {
  if (request.method !== 'GET' && request.method !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' })
  }

  try {
    const { db: database, hmacSecret: secret } = getFirebaseServices()

    if (request.method === 'GET') {
      const count = await readPublicCounter(database)
      return jsonResponse(200, { count }, 'public, max-age=0, s-maxage=30, stale-while-revalidate=60')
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

    const email = typeof payload?.email === 'string' ? payload.email.trim().toLowerCase() : ''
    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return jsonResponse(400, { error: 'Enter a valid email address.' })
    }

    if (!context.ip) {
      return jsonResponse(503, { error: 'Sign-up is temporarily unavailable.' })
    }

    await saveCommitment(database, secret, email, context.ip)
    return jsonResponse(202, { accepted: true })
  } catch (error) {
    if (error.code === 'rate-limit-exceeded') {
      return jsonResponse(429, { error: 'Please wait before trying again.' })
    }
    console.error('Solar Punk function failed.', error)
    return jsonResponse(500, { error: 'Sign-up is temporarily unavailable.' })
  }
}
