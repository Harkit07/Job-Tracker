import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // your existing logic
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};