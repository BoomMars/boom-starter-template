import { NextRequest, NextResponse } from "next/server";
import { isDevAuthEnvironment } from "@/lib/env/app-env";

const SESSION_COOKIE_NAMES = [
  "better-auth.session_token",
  "__Secure-better-auth.session_token",
] as const;

const PROTECTED_PREFIXES = ["/dashboard"];

const PROXY_BYPASS_PREFIXES = ["/monitoring", "/api/auth"] as const;

function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function shouldBypassProxy(pathname: string): boolean {
  return PROXY_BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

function hasSessionCookie(request: NextRequest): boolean {
  return SESSION_COOKIE_NAMES.some((name) => {
    const cookie = request.cookies.get(name);
    return Boolean(cookie?.value);
  });
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (shouldBypassProxy(pathname)) {
    return NextResponse.next();
  }

  if (!isProtectedRoute(pathname)) {
    return NextResponse.next();
  }

  if (!hasSessionCookie(request)) {
    const loginUrl = new URL(isDevAuthEnvironment() ? "/login" : "/", request.url);
    const search = request.nextUrl.search;
    loginUrl.searchParams.set("callbackUrl", pathname + search);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
