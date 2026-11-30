import { sendListingRejectionEmail } from '@/lib/resend'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const data = await request.json()
    console.log('notify-rejection called with:', data)

    const result = await sendListingRejectionEmail(data)
    return NextResponse.json({ success: result.success })
  } catch (error) {
    console.error('Rejection email error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
