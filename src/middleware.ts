import { NextRequest, NextResponse } from "next/server";

const locales = ["fr", "en"] as const;
const DEFAULT_LOCALE = "fr";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/assets") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const pathLocale = pathname.split("/")[1];
  const isSupportedLocale = (locales as readonly string[]).includes(pathLocale);

  if (!isSupportedLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
    const res = NextResponse.redirect(url);
    res.cookies.set("locale", DEFAULT_LOCALE, { path: "/" });
    return res;
  }

  const res = NextResponse.next();
  res.cookies.set("locale", pathLocale, { path: "/" });
  return res;
}

export const config = {
  matcher: ["/:path*"],
};
