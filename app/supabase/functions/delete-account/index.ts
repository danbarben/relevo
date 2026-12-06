// Relevo · elimina la cuenta de quien la llama y sus datos.
// Borra: su perfil, su nómina, sus respuestas, su foto, su aviso push y su pertenencia a la familia.
// Si era la última persona de la familia, borra también todos los datos de la familia.
// Despliegue: supabase functions deploy delete-account   (con verificación de JWT)
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = Deno.env.get("SUPABASE_URL")!, admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const user = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const me = (await user.auth.getUser()).data.user; if (!me) return json({ error: "no session" }, 401);
    const { confirm } = await req.json().catch(() => ({}));
    if (confirm !== "DELETE") return json({ error: "not confirmed" }, 400);
    const m = await admin.from("members").select("family_id").eq("user_id", me.id).maybeSingle();
    const fam = m.data?.family_id as string | undefined;
    if (fam) {
      await admin.from("docs").delete().eq("family_id", fam).in("path", ["people/" + me.id, "private/" + me.id]);
      await admin.from("docs").delete().eq("family_id", fam).like("path", "answers/%__" + me.id);
      await admin.storage.from("avatars").remove([fam + "/" + me.id + ".webp"]);
      await admin.from("members").delete().eq("user_id", me.id);
      const left = await admin.from("members").select("user_id", { count: "exact", head: true }).eq("family_id", fam);
      if (!left.count) {
        await admin.from("docs").delete().eq("family_id", fam);
        const files = await admin.storage.from("avatars").list(fam);
        if (files.data?.length) await admin.storage.from("avatars").remove(files.data.map((f) => fam + "/" + f.name));
      }
    }
    await admin.from("push_tokens").delete().eq("user_id", me.id);
    const del = await admin.auth.admin.deleteUser(me.id);
    if (del.error) return json({ error: del.error.message }, 500);
    return json({ deleted: true });
  } catch (e) { return json({ error: String(e) }, 500); }
});
