import { NextResponse, type NextRequest } from "next/server";
import { buildCsp } from "@/lib/security-headers";

const SESSION_COOKIE = "mw_admin";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Cheap gate for the admin area. Every admin page and action still checks the session in MySQL.
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!request.cookies.get(SESSION_COOKIE)?.value) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce, process.env.NODE_ENV === "development");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  return response;
}

export const config = {
  matcher: [
    {
      source:
        "/((?!api|monitoring|_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|manifest.webmanifest).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
