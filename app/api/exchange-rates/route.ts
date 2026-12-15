const RATE_FEED_URL = 'https://open.er-api.com/v6/latest/NGN'
const RATE_CACHE_SECONDS = 86_400

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isPositiveRate(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
}

export async function GET() {
  let upstream: Response

  try {
    upstream = await fetch(RATE_FEED_URL, {
      next: { revalidate: RATE_CACHE_SECONDS },
    })
  } catch (error) {
    console.error('Unable to fetch daily registration currency rates:', error)
    return Response.json({ error: 'Currency rates are temporarily unavailable.' }, { status: 502 })
  }

  if (!upstream.ok) {
    console.error(`Daily currency rate feed returned HTTP ${upstream.status}.`)
    return Response.json({ error: 'Currency rates are temporarily unavailable.' }, { status: 502 })
  }

  let payload: unknown
  try {
    payload = await upstream.json()
  } catch (error) {
    console.error('Daily currency rate feed returned invalid JSON:', error)
    return Response.json({ error: 'Currency rates are temporarily unavailable.' }, { status: 502 })
  }

  if (!isRecord(payload) || payload.result !== 'success' || !isRecord(payload.rates)) {
    console.error('Daily currency rate feed returned an invalid response.')
    return Response.json({ error: 'Currency rates are temporarily unavailable.' }, { status: 502 })
  }

  const zar = payload.rates.ZAR
  const ghs = payload.rates.GHS
  const updatedAt = payload.time_last_update_utc
  if (
    !isPositiveRate(zar) ||
    !isPositiveRate(ghs) ||
    typeof updatedAt !== 'string' ||
    !Number.isFinite(Date.parse(updatedAt))
  ) {
    console.error('Daily currency rate feed is missing valid ZAR or GHS rates.')
    return Response.json({ error: 'Currency rates are temporarily unavailable.' }, { status: 502 })
  }

  return Response.json(
    {
      baseCurrency: 'NGN',
      rates: { ZAR: zar, GHS: ghs },
      updatedAt,
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
