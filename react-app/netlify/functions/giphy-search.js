import { getFirebaseServices, makeHmac } from './_shared/firebase.js'

const RATE_LIMIT = 30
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
  if (typeof value !== 'string') return false
  try {
    const url = new URL(value)
    return url.protocol === 'https:' &&
      (url.hostname === 'giphy.com' || url.hostname.endsWith('.giphy.com'))
  } catch {
    return false
  }
}

async function checkRateLimit(db, secret, ip) {
  const now = Date.now()
  const windowStart = Math.floor(now / RATE_WINDOW_MS) * RATE_WINDOW_MS
  const rateLimitId = makeHmac(secret, 'giphy-search-ip', ip)
  const rateLimitRef = db.collection('giphy_search_rate_limits').doc(rateLimitId)

  await db.runTransaction(async (transaction) => {
    const snapshot = await transaction.get(rateLimitRef)
    const rateData = snapshot.data()
    const attempts = rateData?.windowStart === windowStart && Number.isSafeInteger(rateData.attempts)
      ? rateData.attempts
      : 0

    if (attempts >= RATE_LIMIT) {
      const error = new Error('GIF search limit reached.')
      error.code = 'rate-limit-exceeded'
      error.retryAfter = Math.ceil((windowStart + RATE_WINDOW_MS - now) / 1000)
      throw error
    }

    transaction.set(rateLimitRef, {
      windowStart,
      attempts: attempts + 1,
      expiresAt: new Date(windowStart + RATE_WINDOW_MS),
    })
  })
}

export default async (request, context) => {
  if (request.method !== 'GET') {
    return jsonResponse(405, { error: 'Method not allowed.' }, { Allow: 'GET' })
  }

  const query = new URL(request.url).searchParams.get('q')?.trim() || ''
  if (!query || query.length > 100) {
    return jsonResponse(400, { error: 'Enter a search term up to 100 characters.' })
  }
  if (!context.ip) return jsonResponse(503, { error: 'GIF search is temporarily unavailable.' })

  const apiKey = process.env.GIPHY_API_KEY
  if (!apiKey) return jsonResponse(503, { error: 'GIF search is temporarily unavailable.' })

  try {
    const { db, hmacSecret } = getFirebaseServices()
    await checkRateLimit(db, hmacSecret, context.ip)

    const url = new URL('https://api.giphy.com/v1/gifs/search')
    url.searchParams.set('api_key', apiKey)
    url.searchParams.set('q', query)
    url.searchParams.set('limit', '9')
    url.searchParams.set('rating', 'pg-13')

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 8000)
    let response
    try {
      response = await fetch(url, { signal: controller.signal })
    } finally {
      clearTimeout(timeout)
    }
    if (!response.ok) throw new Error(`GIPHY returned ${response.status}.`)

    const result = await response.json()
    const gifs = Array.isArray(result.data) ? result.data.map((gif) => ({
      id: typeof gif.id === 'string' ? gif.id : '',
      title: typeof gif.title === 'string' ? gif.title.slice(0, 120) : 'Choose this image',
      preview: gif.images?.fixed_width_small?.url,
      url: gif.images?.downsized?.url,
    })).filter((gif) => gif.id && isGiphyUrl(gif.preview) && isGiphyUrl(gif.url)) : []

    return jsonResponse(200, { data: gifs })
  } catch (error) {
    if (error.code === 'rate-limit-exceeded') {
      return jsonResponse(
        429,
        { error: 'GIF search limit reached. Try again later.' },
        { 'Retry-After': String(error.retryAfter) },
      )
    }
    console.error('GIPHY search failed.', error)
    return jsonResponse(502, { error: 'GIF search is temporarily unavailable.' })
  }
}
