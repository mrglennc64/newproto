import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Check if user is trying to access role-specific pages
  const pathname = request.nextUrl.pathname
  
  // Role-specific login pages
  if (pathname.startsWith('/login/')) {
    const role = pathname.split('/')[2]
    const validRoles = ['artist', 'label', 'publisher', 'pro', 'distributor']
    
    if (!validRoles.includes(role)) {
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }
  
  // Admin-only protection for pipeline dashboard
  if (pathname.startsWith('/dashboard/pipeline')) {
    // Check for admin session
    const token = request.cookies.get('admin_token');
    const isAdmin = token?.value === process.env.ADMIN_SECRET;
    if (!isAdmin) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }
  // Role-specific dashboard pages
  if (pathname.startsWith('/dashboard/')) {
    const role = pathname.split('/')[2]
    const validRoles = ['artist', 'label', 'publisher', 'pro', 'distributor']
    if (validRoles.includes(role)) {
      // You could add authentication check here
      // For now, just allow access
      return NextResponse.next()
    }
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    '/login/:path*',
    '/dashboard/:path*',
    '/dashboard/pipeline/:path*',
  ],
}
