import { supabase } from "@/app/lib/SupaBaseClient";
import { serialize } from "cookie";


export async function POST(req) {
    const { email, password } = req.json()

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) return new Response(JSON.stringify({ error: error.message }, { status: 401 }))

    const { session } = data;

    if (!session) return new Response(JSON.stringify({ error: error.message }, { status: 401 }))

    const headers = new Headers();
    headers.append("Set-Cookie", serialize("sb-access-token", session.access_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7,
        path: "/",
    }));
    headers.append("Set-Cookie", serialize("sb-refresh-token", session.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 30,
        path: "/",
    }));

    return new Response(JSON.stringify({ message: "Login successful" }), { status: 200, headers });

}
