// Sync for signed-in users. GET returns your saved progress; PUT saves it.
//
// Who you are comes only from your Neon Auth token (checked against Neon Auth's public keys), never from the
// request body, so you can only ever reach your own row.
//
// Saves use optimistic concurrency: PUT sends back the version it last read as "base". The row is written only
// if it is still at that version (a plain number, because timestamps lose precision on the way through JSON);
// otherwise the answer is 409 and the browser pulls, merges and tries again. Two devices saving at once can't
// overwrite each other's work.
import { neon } from "@neondatabase/serverless";
import { createRemoteJWKSet, jwtVerify } from "jose";

const sql = neon(process.env.DATABASE_URL);
const keys = createRemoteJWKSet(new URL(process.env.NEON_AUTH_JWKS_URL));
const MAX_BYTES = 512 * 1024;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

async function who(request) {
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, keys);
    return typeof payload.sub === "string" && payload.sub ? payload.sub : null;
  } catch {
    return null;
  }
}

export async function GET(request) {
  const user = await who(request);
  if (!user) return json(401, { error: "Sign in to sync." });
  const rows = await sql`select data, version from progress where user_id = ${user}`;
  return json(200, rows.length ? { data: rows[0].data, version: Number(rows[0].version) } : { data: null, version: 0 });
}

export async function PUT(request) {
  const user = await who(request);
  if (!user) return json(401, { error: "Sign in to sync." });
  const text = await request.text();
  if (text.length > MAX_BYTES) return json(413, { error: "Progress is too large to sync." });
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return json(400, { error: "Not JSON." });
  }
  const { data, base } = body || {};
  if (!data || typeof data !== "object" || (data.app !== "sheetcode" && data.app !== "seetcode")) {
    return json(400, { error: "That isn't Sheetcode progress." });
  }
  if (!Number.isInteger(base) || base < 0) return json(400, { error: "base must be the version you read (0 if none)." });
  const rows = base > 0
    ? await sql`
        update progress set data = ${JSON.stringify(data)}::jsonb, version = version + 1, updated_at = now()
        where user_id = ${user} and version = ${base}
        returning version`
    : await sql`
        insert into progress (user_id, data) values (${user}, ${JSON.stringify(data)}::jsonb)
        on conflict (user_id) do nothing
        returning version`;
  if (!rows.length) return json(409, { error: "Saved from another device since; pull and merge first." });
  return json(200, { version: Number(rows[0].version) });
}
