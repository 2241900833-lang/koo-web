import { createServerClient, type CookieOptions } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return req.cookies.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          req.cookies.set(name, value, options)
          res.cookies.set(name, value, options)
        },
        remove(name: string, options: CookieOptions) {
          req.cookies.set(name, '', options)
          res.cookies.set(name, '', options)
        },
      },
    }
  )

  const {
    data: { session },
  } = await supabase.auth.getSession()

  const { pathname } = req.nextUrl

  // Define protected routes that require authentication
  const protectedRoutes = ['/dashboard']

  // Define authentication routes that should redirect authenticated users
  const authRoutes = ['/login', '/signup', '/forgot-password']

  // If trying to access a protected route without a session, redirect to login
  if (protectedRoutes.includes(pathname) && !session) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  // If trying to access an auth route with an active session, redirect to dashboard
  if (authRoutes.includes(pathname) && session) {
    return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
