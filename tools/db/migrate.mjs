// Applies tools/db/schema.sql to the database in DATABASE_URL_UNPOOLED (from .env.local; never printed).
// Run from the repo root: node tools/db/migrate.mjs
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";

for (const line of readFileSync(".env.local", "utf8").split("\n")) {
  const m = line.match(/^([A-Z_]+)="?(.*?)"?$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}
const sql = neon(process.env.DATABASE_URL_UNPOOLED);
const schema = readFileSync("tools/db/schema.sql", "utf8").replace(/--.*$/gm, "");
for (const statement of schema.split(";").map((s) => s.trim()).filter(Boolean)) await sql.query(statement);
const cols = await sql`select column_name, data_type from information_schema.columns where table_name = 'progress' order by ordinal_position`;
console.log("progress:", cols.map((c) => `${c.column_name} ${c.data_type}`).join(", "));
