import { NextRequest, NextResponse } from "next/server";

const PUBLIC_FILE = /\.(.*)$/;
const LOCALES = ["en", "ko", "ja", "zh-CN", "zh-TW", "es"];
const DEFAULT_LOCALE = "en";

function getPreferredLocale(request: NextRequest): string {
  // 1. Check cookie for saved locale preference
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale && LOCALES.includes(cookieLocale)) {
    return cookieLocale;
  }

  // 2. Check Accept-Language header
  const acceptLanguage = request.headers.get("accept-language");
  if (acceptLanguage) {
    const languages = acceptLanguage.split(",").map((lang) => {
      const [code] = lang.trim().split(";");
      return code.toLowerCase();
    });

    // Map common language codes to our supported locales
    const localeMap: Record<string, string> = {
      en: "en",
      "en-us": "en",
      "en-gb": "en",
      ko: "ko",
      "ko-kr": "ko",
      ja: "ja",
      "ja-jp": "ja",
      zh: "zh-CN",
      "zh-cn": "zh-CN",
      "zh-hans": "zh-CN",
      "zh-tw": "zh-TW",
      "zh-hant": "zh-TW",
      es: "es",
      "es-es": "es",
      "es-mx": "es",
    };

    for (const lang of languages) {
      const mapped = localeMap[lang];
      if (mapped && LOCALES.includes(mapped)) {
        return mapped;
      }
      // Try base language code
      const baseLang = lang.split("-")[0];
      const baseMapped = localeMap[baseLang];
      if (baseMapped && LOCALES.includes(baseMapped)) {
        return baseMapped;
      }
    }
  }

  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip public files, API routes, and Next.js internals
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Get locale from URL or detect preferred locale
  const pathnameLocale = LOCALES.find(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  const headers = new Headers(request.headers);
  const response = NextResponse.next({
    request: {
      headers,
    },
  });

  // If no locale in URL and visiting root, set preferred locale cookie
  if (!pathnameLocale && pathname === "/") {
    const preferredLocale = getPreferredLocale(request);

    // Set cookie for preferred locale (Next.js i18n will use this)
    response.cookies.set("NEXT_LOCALE", preferredLocale, {
      maxAge: 60 * 60 * 24 * 365, // 1 year
      path: "/",
    });
  }

  return response;
}

export const config = {
  matcher: [
    // Match all paths except static files and API
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
