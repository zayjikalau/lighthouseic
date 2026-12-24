// Server chat: berjalan otomatis di Cloudflare Pages. Butuh binding D1 bernama DB.
const json = (d, status = 200) => Response.json(d, { status, headers: { "Cache-Control": "no-store" } });
const table = db => db.prepare("CREATE TABLE IF NOT EXISTS chat (id INTEGER PRIMARY KEY AUTOINCREMENT, data TEXT NOT NULL)").run();

export async function onRequestGet({ request, env }) {
  if (!env.DB) return json({ error: "Binding D1 'DB' belum dipasang" }, 500);
  await table(env.DB);
  const after = Number(new URL(request.url).searchParams.get("after")) || 0;
  const { results } = await env.DB.prepare("SELECT id, data FROM chat WHERE id > ? ORDER BY id DESC LIMIT 50").bind(after).all();
  return json(results.reverse().map(r => ({ ...JSON.parse(r.data), id: r.id })));
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return json({ error: "Binding D1 'DB' belum dipasang" }, 500);
  if (request.headers.get("Origin") !== new URL(request.url).origin) return json({ error: "Forbidden" }, 403);
  const raw = await request.text();
  if (raw.length > 1000000) return json({ error: "Terlalu besar" }, 413);
  let x; try { x = JSON.parse(raw); } catch { return json({ error: "JSON rusak" }, 400); }
  if (!x) return json({ error: "Kosong" }, 400);
  const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
  const m = { t: Date.now(), n: str(x.n, 24) || "Guest", c: /^#[0-9a-f]{6}$/i.test(x.c) ? x.c : "#ffffff" };
  if (str(x.m, 500)) m.m = str(x.m, 500);
  for (const [k, p] of [["img", "data:image/"], ["au", "data:audio/"], ["file", "data:"]])
    if (typeof x[k] === "string" && x[k].startsWith(p)) m[k] = x[k];
  if (m.file) { m.fn = str(x.fn, 120); m.fs = Number(x.fs) || 0; }
  if (str(x.q, 300) && Array.isArray(x.o) && x.o.length >= 2) {
    m.q = str(x.q, 300);
    m.o = x.o.slice(0, 10).map(o => ({ t: str(o && o.t, 100), e: str(o && o.e, 8) }));
    m.multi = !!x.multi; m.end = Number(x.end) || m.t + 864e5;
  }
  if (!(m.m || m.img || m.au || m.file || m.q)) return json({ error: "Kosong" }, 400);
  await table(env.DB);
  await env.DB.prepare("INSERT INTO chat (data) VALUES (?)").bind(JSON.stringify(m)).run();
  await env.DB.prepare("DELETE FROM chat WHERE id <= (SELECT MAX(id) FROM chat) - 100").run();
  return json({ ok: true });
}
