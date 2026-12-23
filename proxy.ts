import { NextResponse, type NextRequest } from "next/server";

// ⚠ This only redirects people who have no session cookie. It is NOT real security.
// The backend must issue a signed HttpOnly cookie and verify it on every admin API call.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const hasSession = req.cookies.has("lufescent_admin");

  if (pathname === "/admin/login") {
    return hasSession ? NextResponse.redirect(new URL("/admin", req.url)) : NextResponse.next();
  }
  if (!hasSession) return NextResponse.redirect(new URL("/admin/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };