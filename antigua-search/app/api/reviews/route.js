// app/api/reviews/route.js
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function POST(request) {
  try {
    const body = await request.json()
    const { listing_id, user_id, rating, title, comment, reviewer_name, reviewer_email } = body

    if (!listing_id || !rating || !comment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const { error } = await supabaseAdmin
      .from('reviews')
      .insert({
        listing_id,
        user_id: user_id || null,
        rating,
        title: title || null,
        comment,
        reviewer_name: reviewer_name || null,
        reviewer_email: reviewer_email || null,
        status: 'pending'
      })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('reviews route error:', error)
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 })
  }
}
