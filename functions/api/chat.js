// Server chat: berjalan otomatis di Cloudflare Pages. Butuh binding D1 bernama DB.
const json = (d, status = 200) => Response.json(d, { status, headers: { "Cache-Control": "no-store" } });
const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
const hex = v => /^#[0-9a-f]{6}$/i.test(v) ? v : "#ffffff";
const NEXT = "(SELECT COALESCE(MAX(rev),0)+1 FROM messages)";

// Setiap browser punya kunci rahasia; yang disimpan hanya hash-nya, untuk menandai pemilik pesan.
async function owner(request) {
  const key = request.headers.get("X-Key") || "";
  if (key.length < 16) return "";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// Nama terkunci ke browser pertama yang memakainya. F1ein, FIein, dan "f lein" dianggap sama dengan Flein.
async function claim(db, raw, me) {
  const name = str(raw, 24).trim().replace(/\s+/g, " ");
  if (!name || name === "Guest") return { n: "Guest-" + me.slice(0, 4) };
  const id = name.toLowerCase().replace(/[ _.-]/g, "").replace(/0/g, "o").replace(/[1i]/g, "l");
  if (!/^[A-Za-z0-9 _.-]{2,24}$/.test(name) || !id || id.startsWith("guest"))
    return { error: "Name must be 2-24 letters or numbers." };
  await db.prepare("CREATE TABLE IF NOT EXISTS names (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL)").run();
  await db.prepare("INSERT OR IGNORE INTO names (id, owner, name) VALUES (?, ?, ?)").bind(id, me, name).run();
  const row = await db.prepare("SELECT owner FROM names WHERE id = ?").bind(id).first();
  if (row.owner !== me) return { error: "That name is already taken." };
  // satu browser menyimpan paling banyak 3 nama
  await db.prepare("DELETE FROM names WHERE owner = ?1 AND id NOT IN (SELECT id FROM names WHERE owner = ?1 ORDER BY (id = ?2) DESC, rowid DESC LIMIT 3)").bind(me, id).run();
  return { n: name };
}

export async function onRequest({ request, env }) {
  const db = env.DB, method = request.method, url = new URL(request.url);
  if (!db) return json({ error: "Binding D1 'DB' belum dipasang" }, 500);
  await db.prepare("CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, rev INTEGER NOT NULL, owner TEXT NOT NULL, data TEXT NOT NULL)").run();
  const me = await owner(request);

  if (method === "GET") {
    const after = Number(url.searchParams.get("after")) || 0;
    const q = after
      ? db.prepare("SELECT * FROM messages WHERE rev > ? ORDER BY id").bind(after)
      : db.prepare("SELECT * FROM messages WHERE data != '' ORDER BY id DESC LIMIT 50");
    const { results } = await q.all();
    const top = await db.prepare("SELECT COALESCE(MAX(rev),0) AS r FROM messages").first();
    if (!after) results.reverse();
    return json({ rev: top.r, rows: results.map(r => r.data
      ? { ...JSON.parse(r.data), id: r.id, own: r.owner === me }
      : { id: r.id, gone: true }) });
  }

  if (request.headers.get("Origin") !== url.origin || !me) return json({ error: "Forbidden" }, 403);
  const raw = await request.text();
  if (raw.length > 1000000) return json({ error: "Terlalu besar" }, 413);
  let x; try { x = JSON.parse(raw); } catch { return json({ error: "JSON rusak" }, 400); }
  if (!x) return json({ error: "Kosong" }, 400);

  if (method === "PATCH") { // edit teks pesan sendiri
    const text = str(x.m, 500).trim();
    if (!text) return json({ error: "Kosong" }, 400);
    await db.prepare(`UPDATE messages SET data = json_set(data, '$.m', ?, '$.ed', 1), rev = ${NEXT} WHERE id = ? AND owner = ? AND data != ''`)
      .bind(text, Number(x.id) || 0, me).run();
  } else if (method === "DELETE") {
    await db.prepare(`UPDATE messages SET data = '', rev = ${NEXT} WHERE id = ? AND owner = ?`)
      .bind(Number(x.id) || 0, me).run();
  } else if (method === "PUT") { // ganti nama atau warna: semua pesan sendiri ikut berubah
    const who = await claim(db, x.n, me), c = hex(x.c);
    if (who.error) return json(who, 409);
    const n = who.n;
    await db.prepare(`UPDATE messages SET data = json_set(data, '$.n', ?1, '$.c', ?2), rev = ${NEXT} WHERE owner = ?3 AND data != '' AND (json_extract(data, '$.n') != ?1 OR json_extract(data, '$.c') != ?2)`)
      .bind(n, c, me).run();
  } else if (method === "POST") {
    const who = await claim(db, x.n, me);
    if (who.error) return json(who, 409);
    const m = { t: Date.now(), n: who.n, c: hex(x.c) };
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
    await db.prepare(`INSERT INTO messages (rev, owner, data) VALUES (${NEXT}, ?, ?)`).bind(me, JSON.stringify(m)).run();
    await db.prepare("DELETE FROM messages WHERE id <= (SELECT MAX(id) FROM messages) - 100").run();
  } else return json({ error: "Method" }, 405);
  return json({ ok: true });
}
