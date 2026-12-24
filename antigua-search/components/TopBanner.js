// components/TopBanner.js
import Link from 'next/link'
import { MONTHLY_VISITOR_COUNT } from '@/lib/constants'

async function getVisitCount() {
  try {
    const accountId = process.env.CF_ACCOUNT_ID
    const apiToken = process.env.CF_API_TOKEN
    if (!accountId || !apiToken) return null

    const end = new Date()
    const start = new Date()
    start.setDate(start.getDate() - 30)
    const fmt = d => d.toISOString().split('T')[0]

    const query = `{
      viewer {
        accounts(filter: { accountTag: "${accountId}" }) {
          daily: rumPageloadEventsAdaptiveGroups(
            filter: { date_geq: "${fmt(start)}", date_leq: "${fmt(end)}" }
            limit: 100
            orderBy: [date_ASC]
          ) {
            count
            dimensions { date }
          }
        }
      }
    }`

    const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
      next: { revalidate: 3600 },
    })

    if (!res.ok) return null
    const json = await res.json()
    if (json.errors) return null
    const rows = json.data?.viewer?.accounts?.[0]?.daily || []
    const total = rows.reduce((sum, r) => sum + r.count, 0)
    return total > 0 ? total : null
  } catch {
    return null
  }
}

export default async function TopBanner() {
  const visitCount = await getVisitCount()
  const displayCount = visitCount ?? MONTHLY_VISITOR_COUNT

  return (
    <div className="bg-brand-600 text-white py-3 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <Link
            href="/metrics"
            className="flex items-center gap-2 hover:text-yellow-200 transition group"
          >
            <span className="text-2xl">📊</span>
            <span className="font-semibold group-hover:underline">
              {displayCount.toLocaleString()} page visits in the last 30 days
            </span>
          </Link>
          <Link
            href="/advertise"
            className="text-yellow-300 font-semibold hover:text-yellow-200 transition text-sm md:text-base"
          >
            Own a business? Get premium visibility
          </Link>
        </div>
      </div>
    </div>
  )
}