import { NextResponse, type NextRequest } from "next/server";

// A short-lived receipt is issued only after the quote is saved by the API.
// Ordinary direct visits, prefetches and refreshes must not load the conversion URL.
export function proxy(request: NextRequest) {
  const receipt = request.cookies.get("red_dirt_quote_receipt")?.value;
  const prefetch = request.headers.has("next-router-prefetch") ||
    /prefetch/i.test(request.headers.get("purpose") || request.headers.get("sec-purpose") || "");
  const allowed = request.method === "GET" && receipt === "saved" && !prefetch;
  const response = allowed
    ? NextResponse.next()
    : NextResponse.redirect(new URL("/", request.url), 303);

  if (allowed) {
    response.cookies.set("red_dirt_quote_receipt", "", {
      path: "/quote-confirmation",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 0,
    });
  }
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

export const config = { matcher: "/quote-confirmation" };
