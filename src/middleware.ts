import { NextRequest, NextResponse } from "next/server";

const locales = ["en", "id"];
const defaultLocale = "en";

// Get the preferred locale from request headers
function getLocale(request: NextRequest): string {
  // Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  
  if (acceptLanguage) {
    // Parse the header and find the first matching locale
    const preferredLocales = acceptLanguage
      .split(",")
      .map((lang) => lang.split(";")[0].trim().substring(0, 2).toLowerCase());
    
    for (const preferred of preferredLocales) {
      if (locales.includes(preferred)) {
        return preferred;
      }
    }
  }
  
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Check if the pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );
  
  if (pathnameHasLocale) {
    return NextResponse.next();
  }
  
  // Redirect to the detected locale
  const locale = getLocale(request);
  const newUrl = new URL(`/${locale}${pathname}`, request.url);
  
  return NextResponse.redirect(newUrl);
}

export const config = {
  // Match the root path and other paths that need locale prefixing
  // Must explicitly include "/" (root) in the matcher
  matcher: [
    // Match root path
    "/",
    // Match all paths except static files, API, and Next.js internals
    "/((?!_next|api|favicon\\.ico|.*\\..*).*)",
  ],
};
