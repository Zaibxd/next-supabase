import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          // Step 1: Write cookies back into the request
          // so Server Components can read the refreshed token
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );

          // Step 2: Create a new response that includes the updated request
          supabaseResponse = NextResponse.next({
            request,
          });

          // Step 3: Write cookies into the response
          // so the browser receives the refreshed token
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // ⚠️ IMPORTANT: Do NOT run any logic between createServerClient
  // and getClaims(). Even a console.log() can cause session bugs.

  const { data: claims } = await supabase.auth.getClaims();

  // Optional: Redirect unauthenticated users from protected routes
  if (
    !claims &&
    !request.nextUrl.pathname.startsWith("/login") &&
    !request.nextUrl.pathname.startsWith("/signup") &&
    !request.nextUrl.pathname.startsWith("/auth")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // ⚠️ IMPORTANT: Always return supabaseResponse — do NOT return
  // a new NextResponse.next() here, or the cookies will be lost.
  return supabaseResponse;
}
