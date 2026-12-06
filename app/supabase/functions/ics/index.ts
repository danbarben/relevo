// Relevo · calendario de solo lectura para Google Calendar (formato iCalendar).
// URL: https://<proyecto>.supabase.co/functions/v1/ics?t=<token>&l=es|ca|en
// Despliegue: supabase functions deploy ics --no-verify-jwt
import { createClient } from "jsr:@supabase/supabase-js@2";

const TXT: Record<string, Record<string, string>> = {
  es: { cal: "Relevo · familia", vac: "vacaciones", exc: "excedencia", noSchool: "Sin cole", extra: "Extraescolar", casal: "Casal", sick: "Enfermo/a", med: "Cita médica", covered: "se queda", open: "sin cuidador" },
  ca: { cal: "Relevo · família", vac: "vacances", exc: "excedència", noSchool: "Sense escola", extra: "Extraescolar", casal: "Casal", sick: "Malalt/a", med: "Visita mèdica", covered: "s'hi queda", open: "sense cuidador" },
  en: { cal: "Relevo · family", vac: "vacation", exc: "unpaid leave", noSchool: "No school", extra: "After-school", casal: "Holiday camp", sick: "Sick", med: "Doctor", covered: "looked after by", open: "needs care" },
};
const DAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];

function esc(s: string) { return String(s || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n"); }
function d8(s: string) { return s.replace(/-/g, ""); }
function next(s: string) { const d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + 1); return d.toISOString().slice(0, 10); }
function hm(h: string) { const m = /^(\d{1,2}):(\d{2})/.exec(h || ""); return m ? m[1].padStart(2, "0") + m[2] + "00" : ""; }
function ranges(list: string[]) {
  const s = [...new Set(list)].filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort(); const out: [string, string][] = [];
  for (const x of s) { const l = out[out.length - 1]; if (l && next(l[1]) === x) l[1] = x; else out.push([x, x]); }
  return out;
}

Deno.serve(async (req) => {
  const u = new URL(req.url), token = u.searchParams.get("t") || "", L = TXT[u.searchParams.get("l") || "es"] || TXT.es;
  if (!/^[a-z0-9]{20,64}$/.test(token)) return new Response("Not found", { status: 404 });
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const tok = await sb.from("docs").select("family_id").eq("path", "family/ics").eq("data->>token", token).maybeSingle();
  if (!tok.data) return new Response("Not found", { status: 404 });
  const rows = await sb.from("docs").select("path,data").eq("family_id", tok.data.family_id);
  const D: Record<string, any> = {}; (rows.data || []).forEach((r: any) => { D[r.path] = r.data; });

  const now = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ev: string[] = []; let n = 0;
  const add = (uid: string, sum: string, s: string, e: string, t1 = "", t2 = "", rrule = "") => {
    const L2 = ["BEGIN:VEVENT", "UID:" + uid + "-" + (n++) + "@relevo", "DTSTAMP:" + now, "SUMMARY:" + esc(sum)];
    if (t1) { L2.push("DTSTART;TZID=Europe/Madrid:" + d8(s) + "T" + hm(t1), "DTEND;TZID=Europe/Madrid:" + d8(s) + "T" + (hm(t2) || hm(t1))); }
    else { L2.push("DTSTART;VALUE=DATE:" + d8(s), "DTEND;VALUE=DATE:" + d8(next(e))); }
    if (rrule) L2.push("RRULE:" + rrule);
    L2.push("TRANSP:TRANSPARENT", "END:VEVENT"); ev.push(L2.join("\r\n"));
  };
  const people: Record<string, any> = {}, contacts: Record<string, any> = {};
  for (const p in D) { const i = p.indexOf("/"), k = p.slice(0, i), id = p.slice(i + 1); if (k === "people") people[id] = D[p]; if (k === "contacts") contacts[id] = D[p]; }
  const who = (c: string) => c.startsWith("u:") ? (people[c.slice(2)]?.name || "") : (contacts[c]?.name || "");

  for (const id in people) {
    const p = people[id], nm = p.name || "";
    ranges(p.mv || []).forEach(([a, b]) => add("vac-" + id, nm + " · " + L.vac, a, b));
    ranges(p.me || []).forEach(([a, b]) => add("exc-" + id, nm + " · " + L.exc, a, b));
  }
  for (const p in D) {
    const i = p.indexOf("/"), k = p.slice(0, i), id = p.slice(i + 1), x = D[p];
    if (k === "schools") (x.events || []).forEach((e: any) => add("sch-" + id, L.noSchool + (x.kid ? " · " + x.kid : "") + (e.l ? " (" + e.l + ")" : ""), e.s, e.e));
    if (k === "kidev") {
      const title = (x.l || L[x.type] || "") + " · " + x.kid;
      if (x.type === "extra" && (x.days || []).length && x.a) {
        let s = x.s; for (let g = 0; g < 7 && !(x.days || []).includes((new Date(s + "T00:00:00Z").getUTCDay() + 6) % 7); g++) s = next(s);
        add("kev-" + id, title, s, s, x.a, x.b, "FREQ=WEEKLY;BYDAY=" + x.days.map((d: number) => DAYS[d]).join(",") + ";UNTIL=" + d8(x.e) + "T235959Z");
      } else if (x.type === "med" && x.a) add("kev-" + id, title, x.s, x.s, x.a, x.b);
      else add("kev-" + id, title, x.s, x.e);
    }
    if (k === "requests" && x.status !== "cancelled") {
      const sum = x.title + " · " + (x.status === "covered" ? L.covered + " " + who(x.cov || "") : L.open);
      if (x.t1 && x.s === x.e) add("req-" + id, sum, x.s, x.s, x.t1, x.t2); else add("req-" + id, sum, x.s, x.e);
    }
  }
  const body = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Relevo//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + esc(L.cal), "X-WR-TIMEZONE:Europe/Madrid", ...ev, "END:VCALENDAR"].join("\r\n") + "\r\n";
  return new Response(body, { headers: { "content-type": "text/calendar; charset=utf-8", "cache-control": "public, max-age=900" } });
});
