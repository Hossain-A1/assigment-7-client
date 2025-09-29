import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
export const config = {
  matcher: "/dashboard/:path*",
};
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  console.log(request);
  const token = request.cookies.get("accessToken");
  const pathName = request.nextUrl.pathname === "/dashboard";
  if (!token && pathName) {
    return NextResponse.redirect(new URL("/", request.url));
  }
}
