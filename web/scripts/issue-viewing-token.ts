/**
 * Issue a private-viewing JWT and persist jti for revocation.
 *
 * Usage:
 *   SITE_URL=https://... CURINA_JWT_SECRET=... DATABASE_URL=... npx tsx scripts/issue-viewing-token.ts you@operator.com 14
 */
import { randomUUID } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { signPrivateToken } from "../src/lib/private-auth";

const email = process.argv[2];
const days = Number(process.argv[3] ?? 7);

if (!email) {
  console.error("Usage: npx tsx scripts/issue-viewing-token.ts <email> [days]");
  process.exit(1);
}

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";
const db = process.env.DATABASE_URL;

async function main() {
  const jti = randomUUID();
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000);

  if (db) {
    const sql = neon(db);
    await sql`
      INSERT INTO viewing_tokens (jti, email, expires_at)
      VALUES (${jti}::uuid, ${email}, ${expiresAt.toISOString()}::timestamptz)
    `;
  } else {
    console.warn("No DATABASE_URL: token is signed but not stored (revocation will not work).");
  }

  const token = await signPrivateToken(email, jti, expiresAt);
  const url = `${siteUrl.replace(/\/$/, "")}/api/private/session?token=${encodeURIComponent(token)}`;
  console.log("\nGive this URL to the recipient (one-time open recommended):\n");
  console.log(url);
  console.log(`\nExpires: ${expiresAt.toISOString()}\n`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
