import { createClient } from '@supabase/supabase-js'

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

export async function POST(request, { params }) {
  const { id } = await params
  const { menu_file_url, menu_file_type } = await request.json()

  const authHeader = request.headers.get('authorization')
  if (!authHeader) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const token = authHeader.replace('Bearer ', '')
  const { data: { user }, error: authError } = await supabaseAdmin.auth.getUser(token)
  if (authError || !user) return Response.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabaseAdmin
    .from('user_profiles')
    .select('role')
    .eq('id', user.id)
    .single()

  const isAdmin = profile?.role === 'admin'

  if (!isAdmin) {
    const { data: claim } = await supabaseAdmin
      .from('claimed_listings')
      .select('id')
      .eq('listing_id', id)
      .eq('user_id', user.id)
      .single()

    if (!claim) return Response.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { data: listing } = await supabaseAdmin
    .from('listings')
    .select('featured')
    .eq('id', id)
    .single()

  if (!listing?.featured) return Response.json({ error: 'Listing must be featured to use this feature' }, { status: 403 })

  const { error } = await supabaseAdmin
    .from('listings')
    .update({ menu_file_url: menu_file_url || null, menu_file_type: menu_file_type || null })
    .eq('id', id)

  if (error) return Response.json({ error: error.message }, { status: 500 })

  return Response.json({ success: true })
}
