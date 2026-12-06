// Relevo · envía un aviso push (Firebase Cloud Messaging) a alguien de tu misma familia.
// Secretos: FCM_SERVICE_ACCOUNT = el JSON de la cuenta de servicio de Firebase (entero).
// Despliegue: supabase functions deploy notify   (con verificación de JWT: solo usuarios con sesión)
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

function b64url(buf: ArrayBuffer | Uint8Array | string) {
  const bytes = typeof buf === "string" ? new TextEncoder().encode(buf) : new Uint8Array(buf as ArrayBuffer);
  let s = ""; bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
let cached: { token: string; exp: number } | null = null;
async function googleToken(sa: any) {
  if (cached && cached.exp > Date.now() / 1000 + 60) return cached.token;
  const now = Math.floor(Date.now() / 1000);
  const head = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({ iss: sa.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 }));
  const pem = sa.private_key.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  const der = Uint8Array.from(atob(pem), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head + "." + claim));
  const r = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: head + "." + claim + "." + b64url(sig) }) });
  const j = await r.json(); if (!j.access_token) throw new Error("google token");
  cached = { token: j.access_token, exp: now + (j.expires_in || 3600) }; return j.access_token;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { to, title, body } = await req.json();
    if (typeof to !== "string" || !/^[0-9a-f-]{36}$/.test(to)) return json({ error: "bad target" }, 400);
    const url = Deno.env.get("SUPABASE_URL")!, admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const me = (await user.auth.getUser()).data.user; if (!me) return json({ error: "no session" }, 401);
    // solo a alguien de tu misma familia
    const fam = await admin.from("members").select("user_id,family_id").in("user_id", [me.id, to]);
    const f = (fam.data || []); if (f.length !== 2 || f[0].family_id !== f[1].family_id) return json({ error: "not family" }, 403);
    const tk = await admin.from("push_tokens").select("token").eq("user_id", to).maybeSingle();
    if (!tk.data) return json({ sent: false, reason: "no token" });
    const sa = JSON.parse(Deno.env.get("FCM_SERVICE_ACCOUNT") || "{}"); if (!sa.private_key) return json({ sent: false, reason: "push not configured" });
    const access = await googleToken(sa);
    const r = await fetch(`https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`, {
      method: "POST", headers: { Authorization: "Bearer " + access, "Content-Type": "application/json" },
      body: JSON.stringify({ message: { token: tk.data.token, notification: { title: String(title || "Relevo").slice(0, 80), body: String(body || "").slice(0, 200) }, android: { priority: "HIGH", notification: { color: "#5e3bc5" } } } }) });
    if (r.status === 404 || r.status === 400) { await admin.from("push_tokens").delete().eq("user_id", to); }
    return json({ sent: r.ok });
  } catch (e) { return json({ error: String(e) }, 500); }
});
