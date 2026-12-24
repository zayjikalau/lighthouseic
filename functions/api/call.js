// Server panggilan: hanya meneruskan daftar peserta dan sinyal WebRTC.
// Suara dan video langsung antar browser. Memakai binding D1 "DB" yang sama dengan chat.
const json = (d, status = 200) => Response.json(d, { status, headers: { "Cache-Control": "no-store" } });
const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
const hex = v => /^#[0-9a-f]{6}$/i.test(v) ? v : "#ffffff";
const STALE = 15000, MAX = 8;

async function owner(request) {
  const key = request.headers.get("X-Key") || "";
  if (key.length < 16) return "";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, "0")).join("");
}

// Server TURN dipakai kalau dua browser tidak bisa tersambung langsung.
// Butuh secret TURN_KEY_ID dan TURN_KEY_API_TOKEN. Token asli tidak pernah dikirim ke browser.
const STUN = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }];
async function iceServers(env) {
  if (!env.TURN_KEY_ID || !env.TURN_KEY_API_TOKEN) return STUN;
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${env.TURN_KEY_ID}/credentials/generate-ice-servers`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.TURN_KEY_API_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ttl: 21600 })
    });
    if (!r.ok) { console.log("TURN gagal", r.status); return STUN; }
    const list = [].concat((await r.json()).iceServers || []);
    // port 53 diblokir browser
    const out = list.map(s => ({ ...s, urls: [].concat(s.urls).filter(u => !/:53(\?|$)/.test(u)) })).filter(s => s.urls.length);
    return out.length ? out : STUN;
  } catch (e) { console.log("TURN gagal", e.message); return STUN; }
}

async function setup(db) {
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS call_peers (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL, color TEXT NOT NULL, mic INTEGER, cam INTEGER, screen INTEGER, seen INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS call_signals (n INTEGER PRIMARY KEY AUTOINCREMENT, src TEXT NOT NULL, dst TEXT NOT NULL, data TEXT NOT NULL, t INTEGER NOT NULL)"),
    db.prepare("CREATE TABLE IF NOT EXISTS names (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL)")
  ]);
}

// Nama yang sudah dikunci orang lain di chat tidak boleh dipakai di call.
async function nameFor(db, raw, me) {
  const name = str(raw, 24).trim().replace(/\s+/g, " ");
  const id = name.toLowerCase().replace(/[ _.-]/g, "").replace(/0/g, "o").replace(/[1i]/g, "l");
  if (!/^[A-Za-z0-9 _.-]{2,24}$/.test(name) || !id || id.startsWith("guest")) return { n: "Guest-" + me.slice(0, 4) };
  const row = await db.prepare("SELECT owner FROM names WHERE id = ?").bind(id).first();
  return row && row.owner !== me ? { error: "That name is already taken." } : { n: name };
}

async function peers(db) {
  const { results } = await db.prepare("SELECT id, name, color, mic, cam, screen FROM call_peers WHERE seen > ? ORDER BY rowid")
    .bind(Date.now() - STALE).all();
  return results;
}

export async function onRequest({ request, env }) {
  const db = env.DB, url = new URL(request.url);
  if (!db) return json({ error: "Binding D1 'DB' belum dipasang" }, 500);
  await setup(db);
  if (request.method === "GET") return json({ peers: await peers(db) });
  if (request.method !== "POST") return json({ error: "Method" }, 405);

  const me = await owner(request);
  if (request.headers.get("Origin") !== url.origin || !me) return json({ error: "Forbidden" }, 403);
  const raw = await request.text();
  if (raw.length > 500000) return json({ error: "Terlalu besar" }, 413);
  let x; try { x = JSON.parse(raw); } catch { return json({ error: "JSON rusak" }, 400); }
  const id = str(x && x.id, 40);
  if (!/^[0-9a-f]{24}$/.test(id)) return json({ error: "ID salah" }, 400);

  const now = Date.now();
  const mine = await db.prepare("SELECT owner, seen FROM call_peers WHERE id = ?").bind(id).first();
  if (mine && mine.owner !== me) return json({ error: "Forbidden" }, 403);

  if (x.leave) {
    await db.batch([
      db.prepare("DELETE FROM call_peers WHERE id = ?").bind(id),
      db.prepare("DELETE FROM call_signals WHERE src = ?1 OR dst = ?1").bind(id)
    ]);
    return json({ ok: true });
  }

  const who = await nameFor(db, x.name, me);
  if (who.error) return json(who, 409);
  if ((!mine || mine.seen <= now - STALE) && (await peers(db)).length >= MAX) return json({ error: "The call is full." }, 409);

  const send = (Array.isArray(x.send) ? x.send.slice(0, 100) : []).filter(s => s && typeof s.to === "string" && s.data);
  await db.batch([
    db.prepare("INSERT INTO call_peers (id, owner, name, color, mic, cam, screen, seen) VALUES (?1,?2,?3,?4,?5,?6,?7,?8) ON CONFLICT(id) DO UPDATE SET name=?3, color=?4, mic=?5, cam=?6, screen=?7, seen=?8")
      .bind(id, me, who.n, hex(x.color), x.mic ? 1 : 0, x.cam ? 1 : 0, x.screen ? 1 : 0, now),
    ...send.map(s => db.prepare("INSERT INTO call_signals (src, dst, data, t) VALUES (?,?,?,?)")
      .bind(id, str(s.to, 40), JSON.stringify(s.data), now)),
    db.prepare("DELETE FROM call_peers WHERE seen <= ?").bind(now - STALE),
    db.prepare("DELETE FROM call_signals WHERE t <= ?").bind(now - STALE * 2)
  ]);
  const { results } = await db.prepare("DELETE FROM call_signals WHERE dst = ? RETURNING n, src, data").bind(id).all();
  results.sort((a, b) => a.n - b.n);
  const out = { peers: await peers(db), signals: results.map(r => ({ from: r.src, data: JSON.parse(r.data) })) };
  if (x.needIce) {
    out.ice = await iceServers(env);
    out.turn = out.ice.some(s => [].concat(s.urls).some(u => u.startsWith("turn")));
  }
  return json(out);
}
