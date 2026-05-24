import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

/* ── Protected route patterns ── */
const isProtectedRoute = createRouteMatcher([
  "/dashboard(.*)",
  "/projects(.*)",
  "/clips(.*)",
  "/editor(.*)",
  "/subtitles(.*)",
  "/downloads(.*)",
  "/settings(.*)",
  "/billing(.*)",
  "/admin(.*)",
]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

/* ── Public API routes (no auth required) ── */
const isPublicApiRoute = createRouteMatcher([
  "/api/webhooks/(.*)",
  "/api/health",
  "/api/payments/plans",
]);

/* ── Clerk Middleware ── */
export default clerkMiddleware(async (auth, req) => {
  // Allow public API routes without auth
  if (isPublicApiRoute(req)) return NextResponse.next();

  // Protect dashboard/editor/admin routes
  if (isProtectedRoute(req)) {
    const { userId, sessionClaims } = await auth();

    // Redirect unauthenticated users to sign-in
    if (!userId) {
      const signInUrl = new URL("/sign-in", req.url);
      signInUrl.searchParams.set("redirect_url", req.url);
      return NextResponse.redirect(signInUrl);
    }

    // Admin routes: check role from session claims
    if (isAdminRoute(req)) {
      const role = (sessionClaims?.metadata as any)?.role;
      if (role !== "admin") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
