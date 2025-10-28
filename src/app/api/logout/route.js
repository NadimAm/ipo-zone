import { serialize } from "cookie";
import { cookies } from "next/headers";

export async function POST(req) {
  const cookieStore = cookies(); // App Router: if you want to read token

  const token = cookieStore.get("sb-access-token")?.value;

  // Optional: revoke session on Supabase
 

  const headers = new Headers();
  headers.append("Set-Cookie", serialize("sb-access-token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(0),
    path: "/",
  }));
  headers.append("Set-Cookie", serialize("sb-refresh-token", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    expires: new Date(0),
    path: "/",
  }));

  return new Response(JSON.stringify({ message: "Logged out successfully" }), { status: 200, headers });
}
