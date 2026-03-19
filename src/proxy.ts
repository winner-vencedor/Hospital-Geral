
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROLES } from "@/features/auth/constants/auth.constants";

export function proxy(request: NextRequest) {
  const sessionCookie = request.cookies.get("session")?.value;
  const { pathname } = request.nextUrl;

  
  if (pathname === "/login") {
    
    if (sessionCookie) {
      const user = JSON.parse(sessionCookie);

      if (user.role === ROLES.ADMIN) {
        return NextResponse.redirect(new URL("/admin", request.url));
      } else if (user.role === ROLES.BALCAO) {
        return NextResponse.redirect(new URL("/checkin", request.url));
      } else {
        return NextResponse.redirect(new URL("/home", request.url));
      }
    }
   
    return NextResponse.next();
  }

  if (!sessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const user = JSON.parse(sessionCookie);

  if (pathname.startsWith("/dashboard/admin") && user.role !== ROLES.ADMIN) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  if (
    (pathname.startsWith("/dashboard/checkin") ||
      pathname.startsWith("/dashboard/totens")) &&
    user.role !== ROLES.BALCAO
  ) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  if (pathname.startsWith("/appointments") && user.role !== ROLES.USER) {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/dashboard/:path*",
    "/appointments/:path*",
  ],
};