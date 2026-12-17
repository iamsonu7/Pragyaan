/*
  Pragyan 2026 · the lock (Vercel Routing Middleware)
  ----------------------------------------------------
  Runs on Vercel's servers before any file is sent. Without a valid login
  cookie, the only files anyone can get are the front door (lock.html) and
  the few public files it needs. Every other file (the board, its content,
  its code and styles) is refused, so the source cannot be read without
  the password.

  Set these in Vercel -> Project -> Settings -> Environment Variables:
    SITE_PASSWORD  the password (never write it in this repo)
    SITE_SECRET    a long random string that signs the login cookie
  If SITE_PASSWORD is missing, everything stays locked (fails closed).

  Endpoints:
    POST /api/login   { "password": "..." } -> sets the cookie, 200 or 401
    GET  /api/logout  clears the cookie and goes back to the lock
*/

/* no config: it runs on every path */

const COOKIE = "pg_auth";
const DAYS = 7;
const PUBLIC = new Set([
  "/lock.html",
  "/css/lock.css",
  "/js/intro-content.js",
  "/js/rumi.js",
  "/js/sound.js",
  "/js/lock.js",
  "/sounds/car.mp3",
  "/sounds/happy.mp3",
  "/img/intro.jpg",
  "/img/intro.png",
  "/sw.js",
  "/favicon.ico",
  "/robots.txt"
]);

const enc = new TextEncoder();

function next() {
  return new Response(null, { headers: { "x-middleware-next": "1" } });
}
function secretOf() {
  return process.env.SITE_SECRET || process.env.SITE_PASSWORD || "";
}
function b64url(buf) {
  let s = "";
  const b = new Uint8Array(buf);
  for (let i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return b64url(await crypto.subtle.sign("HMAC", k, enc.encode(msg)));
}
/* compare without leaking where the strings differ */
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function getCookie(req, name) {
  const all = req.headers.get("cookie") || "";
  for (const part of all.split(/;\s*/)) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i) === name) return part.slice(i + 1);
  }
  return "";
}
async function makeToken() {
  const exp = Math.floor(Date.now() / 1000) + DAYS * 86400;
  return exp + "." + (await hmac(secretOf(), "pragyan|" + exp));
}
async function validToken(tok) {
  if (!tok || !secretOf()) return false;
  const i = tok.indexOf(".");
  if (i < 1) return false;
  const exp = Number(tok.slice(0, i));
  if (!Number.isFinite(exp) || exp < Date.now() / 1000) return false;
  return same(tok.slice(i + 1), await hmac(secretOf(), "pragyan|" + exp));
}
function json(status, body, extra) {
  const h = new Headers({ "Content-Type": "application/json", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" });
  if (extra) for (const k in extra) h.append(k, extra[k]);
  return new Response(JSON.stringify(body), { status, headers: h });
}
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

async function login(req) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return json(503, { ok: false, error: "locked: SITE_PASSWORD is not set" });
  let given = "";
  try {
    const text = await req.text();
    if (text.length > 1000) return json(413, { ok: false });
    given = String((JSON.parse(text) || {}).password || "");
  } catch (e) {
    return json(400, { ok: false });
  }
  /* hash both sides first so the comparison takes the same time either way */
  const k = secretOf();
  if (!same(await hmac(k, "pw|" + given), await hmac(k, "pw|" + password))) {
    await sleep(400); /* slows down guessing */
    return json(401, { ok: false });
  }
  const cookie = COOKIE + "=" + (await makeToken()) + "; Path=/; Max-Age=" + DAYS * 86400 + "; HttpOnly; Secure; SameSite=Lax";
  return json(200, { ok: true }, { "Set-Cookie": cookie });
}

export default async function middleware(req) {
  const url = new URL(req.url);
  const path = url.pathname;

  if (path === "/api/login") {
    if (req.method !== "POST") return json(405, { ok: false });
    /* only from this site's own page */
    const origin = req.headers.get("origin");
    if (origin && origin !== url.origin) return json(403, { ok: false });
    return login(req);
  }
  if (path === "/api/logout") {
    return new Response(null, {
      status: 303,
      headers: { Location: "/lock.html?gate", "Cache-Control": "no-store", "Set-Cookie": COOKIE + "=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax" }
    });
  }

  const authed = await validToken(getCookie(req, COOKIE));

  if (PUBLIC.has(path)) {
    /* already in? skip the lock and go straight to the board */
    if (authed && path === "/lock.html") return Response.redirect(new URL("/", url), 307);
    return next();
  }
  if (authed) return next();

  /* locked: pages go to the front door, everything else is refused */
  const accept = req.headers.get("accept") || "";
  const isPage = path === "/" || path.endsWith(".html") || !/\.[a-z0-9]+$/i.test(path) || accept.includes("text/html");
  if (isPage && (req.method === "GET" || req.method === "HEAD")) {
    return new Response(null, { status: 307, headers: { Location: "/lock.html", "Cache-Control": "no-store" } });
  }
  return new Response("Locked.", { status: 401, headers: { "Content-Type": "text/plain", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
}
