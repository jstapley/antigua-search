import { NextResponse } from 'next/server'

const CF_GRAPHQL = 'https://api.cloudflare.com/client/v4/graphql'
const ACCOUNT_ID = process.env.CF_ACCOUNT_ID
const API_TOKEN = process.env.CF_API_TOKEN

// Map referrer hostnames to channel group names
function classifyReferrer(host) {
  if (!host || host === '' || host === 'antiguasearch.com' || host === 'www.antiguasearch.com') {
    return 'Direct'
  }
  const h = host.toLowerCase()
  if (/google\.|bing\.com|yahoo\.com|duckduckgo\.com|ecosia\.org|baidu\.com|yandex\./.test(h)) {
    return 'Organic Search'
  }
  if (/perplexity\.ai|chatgpt\.com|claude\.ai|you\.com|phind\.com|gemini\.google|bard\.google|copilot\.microsoft/.test(h)) {
    return 'AI Assistant'
  }
  if (/facebook\.com|instagram\.com|twitter\.com|x\.com|tiktok\.com|linkedin\.com|pinterest\.com/.test(h)) {
    return 'Organic Social'
  }
  return 'Referral'
}

// Convert a URL path slug to a readable title
function slugToTitle(path) {
  const segment = path.split('/').filter(Boolean).pop() || path
  return segment
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

export async function GET(request) {
  if (!ACCOUNT_ID || !API_TOKEN) {
    return NextResponse.json({ error: 'Cloudflare credentials not configured' }, { status: 500 })
  }

  const { searchParams } = new URL(request.url)
  const days = parseInt(searchParams.get('days') || '30', 10)

  const end = new Date()
  const start = new Date()
  start.setDate(start.getDate() - days)
  const fmt = d => d.toISOString().split('T')[0]
  const startDate = fmt(start)
  const endDate = fmt(end)

  const query = `{
    viewer {
      accounts(filter: { accountTag: "${ACCOUNT_ID}" }) {
        daily: rumPageloadEventsAdaptiveGroups(
          filter: { date_geq: "${startDate}", date_leq: "${endDate}" }
          limit: 100
          orderBy: [count_DESC]
        ) {
          count
          dimensions { date }
        }
        byCountry: rumPageloadEventsAdaptiveGroups(
          filter: { date_geq: "${startDate}", date_leq: "${endDate}" }
          limit: 10
          orderBy: [count_DESC]
        ) {
          count
          dimensions { countryName }
        }
        byPath: rumPageloadEventsAdaptiveGroups(
          filter: { date_geq: "${startDate}", date_leq: "${endDate}" }
          limit: 50
          orderBy: [count_DESC]
        ) {
          count
          dimensions { requestPath }
        }
        byReferer: rumPageloadEventsAdaptiveGroups(
          filter: { date_geq: "${startDate}", date_leq: "${endDate}" }
          limit: 50
          orderBy: [count_DESC]
        ) {
          count
          dimensions { refererHost }
        }
      }
    }
  }`

  try {
    const res = await fetch(CF_GRAPHQL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 }, // cache for 1 hour
    })

    if (!res.ok) {
      return NextResponse.json({ error: `Cloudflare API error: ${res.status}` }, { status: 502 })
    }

    const json = await res.json()

    if (json.errors) {
      console.error('[cf-analytics] GraphQL errors:', JSON.stringify(json.errors))
      return NextResponse.json({ error: json.errors[0]?.message || 'GraphQL error' }, { status: 502 })
    }

    const data = json.data?.viewer?.accounts?.[0]

    if (!data) {
      return NextResponse.json({ error: 'No account data returned' }, { status: 502 })
    }

    // Daily trend — sort by date in JS since orderBy date_ASC may not be supported
    const trend = (data.daily || [])
      .map(row => ({ date: row.dimensions.date, visits: row.count }))
      .filter(r => r.date)
      .sort((a, b) => a.date.localeCompare(b.date))

    // Total visits — derive from channels if daily trend is empty (Cloudflare API change)
    const trendTotal = trend.reduce((sum, d) => sum + d.visits, 0)
    const refererTotal = (data.byReferer || []).reduce((sum, r) => sum + r.count, 0)
    const totalVisits = trendTotal > 0 ? trendTotal : refererTotal

    console.log('[cf-analytics] daily rows:', data.daily?.length, 'trendTotal:', trendTotal, 'refererTotal:', refererTotal)

    // Top countries (top 5)
    const countries = (data.byCountry || [])
      .filter(r => r.dimensions.countryName)
      .slice(0, 5)
      .map(r => ({ name: r.dimensions.countryName, visits: r.count }))

    // Blog posts: paths starting with /blog/
    const blogPosts = (data.byPath || [])
      .filter(r => r.dimensions.requestPath?.startsWith('/blog/') && r.dimensions.requestPath !== '/blog/')
      .slice(0, 5)
      .map(r => ({
        path: r.dimensions.requestPath,
        title: slugToTitle(r.dimensions.requestPath),
        visits: r.count,
      }))

    // Business listings: paths starting with /listing/
    const listings = (data.byPath || [])
      .filter(r => r.dimensions.requestPath?.startsWith('/listing/'))
      .slice(0, 5)
      .map(r => ({
        path: r.dimensions.requestPath,
        name: slugToTitle(r.dimensions.requestPath),
        visits: r.count,
      }))

    // Channels: group referrers into channel categories
    const channelMap = {}
    for (const row of data.byReferer || []) {
      const channel = classifyReferrer(row.dimensions.refererHost)
      channelMap[channel] = (channelMap[channel] || 0) + row.count
    }
    const channels = Object.entries(channelMap)
      .map(([name, visits]) => ({ name, visits }))
      .sort((a, b) => b.visits - a.visits)

    // Previous period for % change (approximate — use first vs second half of trend)
    const half = Math.floor(trend.length / 2)
    const firstHalf = trend.slice(0, half).reduce((s, d) => s + d.visits, 0)
    const secondHalf = trend.slice(half).reduce((s, d) => s + d.visits, 0)
    const pctChange = firstHalf > 0
      ? (((secondHalf - firstHalf) / firstHalf) * 100).toFixed(1)
      : null

    return NextResponse.json({
      period: { start: startDate, end: endDate, days },
      totals: { visits: totalVisits },
      trend,
      countries,
      blogPosts,
      listings,
      channels,
      pctChange,
    })
  } catch (err) {
    console.error('CF Analytics API error:', err)
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 })
  }
}
