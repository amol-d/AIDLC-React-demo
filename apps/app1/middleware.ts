import { NextResponse, type NextRequest } from 'next/server';
import { StorageKeys } from '@aidlc/shared';

const PROTECTED = ['/home', '/settings'];

/**
 * SSR auth guard — the Next.js counterpart to the Flutter repo's
 * AuthGuard. Reads the session cookie on the server: unauthenticated
 * users hitting a protected route are redirected to /login; an
 * authenticated user hitting /login is sent to /home.
 */
export function middleware(request: NextRequest): NextResponse {
  const token = request.cookies.get(StorageKeys.sessionToken)?.value;
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED.some(
    (base) => pathname === base || pathname.startsWith(`${base}/`)
  );

  if (isProtected && !token) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  if (pathname === '/login' && token) {
    const url = request.nextUrl.clone();
    url.pathname = '/home';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/home/:path*', '/settings/:path*', '/login'],
};
