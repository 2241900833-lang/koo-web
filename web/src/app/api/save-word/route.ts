import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const {
    word,
    context,
    video_url
  } = await request.json()
  const cookieStore = cookies()
  const supabase = createRouteHandlerClient({ cookies: () => cookieStore })

  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { data, error } = await supabase
    .from('user_words')
    .insert({
      user_id: user.id,
      word,
      context,
      video_url
    })
    .select()

  if (error) {
    console.error('Error saving word:', error)
    return NextResponse.json({ error: 'Failed to save word' }, { status: 500 })
  }

  return NextResponse.json({ message: 'Word saved successfully', data }, { status: 200 })
}
