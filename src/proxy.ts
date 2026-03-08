import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// List of exact routes or prefixes that require authentication
const protectedRoutes = [
    "/admin",
    "/dashboard",
    "/dashboard/trips",
    "/dashboard/requests",
    "/dashboard/offers",
    "/dashboard/orders",
    "/dashboard/messages",
    "/dashboard/wallet",
    "/post-trip",
    "/post-request",
];

// List of routes that should redirect to dashboard if ALREADY authenticated
const authRoutes = ["/login", "/register", "/forgot-password"];

export function proxy(request: NextRequest) {
    const token = request.cookies.get("auth-token")?.value;
    const { pathname } = request.nextUrl;

    // Check if the current path is a protected route
    const isProtectedRoute = protectedRoutes.some(
        (route) => pathname === route || pathname.startsWith(`${route}/`)
    );

    // Check if the current path is an auth route
    const isAuthRoute = authRoutes.some((route) => pathname === route);

    // If trying to access a protected route without a token
    if (isProtectedRoute && !token) {
        const loginUrl = new URL("/login", request.url);
        // Optionally pass the original URL as a redirect parameter
        loginUrl.searchParams.set("returnUrl", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // If trying to access login/register while ALREADY authenticated
    if (isAuthRoute && token) {
        return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Allow the request to proceed
    return NextResponse.next();
}

export const config = {
    // Matcher for proxy to skip unnecessary paths (like _next/static, images, etc)
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};
