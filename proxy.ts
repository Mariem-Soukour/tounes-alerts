import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

const locales = ["ar", "fr", "en"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Locale redirect men "/"
  if (pathname === "/") {
    return NextResponse.redirect(new URL("/ar", request.url));
  }

  // 2. Verifi el locale
  const localeMatch = pathname.match(/^\/([^\/]+)(?:\/|$)/);
  const locale = localeMatch?.[1];

  if (locale && !locales.includes(locale)) {
    return NextResponse.redirect(new URL(`/ar${pathname}`, request.url));
  }

  // 3. Protection /admin
  if (locale && pathname.startsWith(`/${locale}/admin`)) {
    const response = NextResponse.next({ request });

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.redirect(
        new URL(`/${locale}/login?redirect=/admin`, request.url)
      );
    }

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};