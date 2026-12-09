import { NextResponse } from "next/server";

// Passes the requested path to server components: src/app/layout.js uses it to load
// the page's meta from the Meta Admin API (layouts don't receive the pathname).
export function middleware(request) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  // Pages only: skip API routes, Next.js assets and files with an extension (images, sitemap.xml...).
  matcher: ["/((?!api/|_next/static|_next/image|.*\\.[A-Za-z0-9]+$).*)"],
};
