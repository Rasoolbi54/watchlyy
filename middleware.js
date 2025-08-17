import { NextResponse } from 'next/server'

const protectedRoutes = ['/upload']

export function middleware(req) {
  const token = req.cookies.get('token')?.value
  const isProtected = protectedRoutes.includes(req.nextUrl.pathname)

  if (isProtected && !token) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('redirect', 'upload')
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}


// Only run middleware on protected paths
export const config = {
  matcher: ['/upload'],
}
