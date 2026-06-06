import { NextRequest, NextResponse } from "next/server";
import { i18n } from "./i18n/config";

function getLocale(request: NextRequest): string {
  const accept = request.headers.get("accept-language") ?? "";
  if (accept.toLowerCase().startsWith("en")) return "en";
  return i18n.defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = i18n.locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const locale = getLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
