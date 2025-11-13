import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  console.log("🚀 MIDDLEWARE RUNNING - Path:", pathname);

  // Always allow static files and API routes
  if (
    pathname.startsWith("/api/") ||
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico"
  ) {
    console.log("✅ Allowing static/API path:", pathname);
    return NextResponse.next();
  }

  // Public paths that don't require authentication
  const guestAllowedPaths = [
    "/", // Landing page only
    "/auth", // Auth pages (login, register)
    "/jobs", // Public job listings
  ];

  // Check if current path is allowed for guests
  const isGuestAllowed = guestAllowedPaths.some(
    (path) => pathname === path || pathname.startsWith(path),
  );

  // Get authentication token from cookie or localStorage (checked client-side)
  const token = request.cookies.get("auth_token")?.value;

  // Handle unauthenticated users (guests)
  if (!token) {
    console.log("❌ NO TOKEN - Guest user detected");
    console.log("🔍 Is guest allowed?", isGuestAllowed);
    console.log("📍 Current path:", pathname);

    // Allow access to guest-allowed paths only
    if (isGuestAllowed) {
      console.log("✅ Allowing guest access to:", pathname);
      return NextResponse.next();
    }

    // Redirect to login for protected paths
    console.log(
      "🚫 BLOCKING guest access to:",
      pathname,
      "-> Redirecting to /auth",
    );
    const loginUrl = new URL("/auth", request.url);
    loginUrl.searchParams.set("callbackUrl", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // For authenticated users, we'll handle role-based redirects on client side
  // since we need to check localStorage for user role
  console.log("✅ User authenticated, allowing access");
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files and API routes
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
