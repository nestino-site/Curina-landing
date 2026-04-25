import { jwtVerify, SignJWT } from "jose";
import { neon } from "@neondatabase/serverless";

const COOKIE = "curina_pv";

export function getJwtSecretKey(): Uint8Array {
  const s = process.env.CURINA_JWT_SECRET;
  if (!s || s.length < 16) {
    throw new Error("CURINA_JWT_SECRET must be set (min 16 chars)");
  }
  return new TextEncoder().encode(s);
}

export type PrivatePayload = {
  sub: string;
  jti: string;
  scope: "private-viewing";
};

export async function signPrivateToken(
  email: string,
  jti: string,
  expiresAt: Date,
): Promise<string> {
  const key = getJwtSecretKey();
  return new SignJWT({ scope: "private-viewing" as const })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(email)
    .setJti(jti)
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(key);
}

export async function verifyPrivateJwt(token: string): Promise<PrivatePayload | null> {
  try {
    let key: Uint8Array;
    try {
      key = getJwtSecretKey();
    } catch {
      return null;
    }
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    if (payload.scope !== "private-viewing" || typeof payload.jti !== "string") {
      return null;
    }
    return {
      sub: String(payload.sub ?? ""),
      jti: payload.jti,
      scope: "private-viewing",
    };
  } catch {
    return null;
  }
}

export async function assertTokenActive(jti: string): Promise<boolean> {
  const url = process.env.DATABASE_URL;
  if (!url) return true;
  const sql = neon(url);
  const rows = await sql`
    SELECT revoked, expires_at FROM viewing_tokens WHERE jti = ${jti}::uuid LIMIT 1
  `;
  const row = rows[0] as { revoked: boolean; expires_at: string } | undefined;
  if (!row) return false;
  if (row.revoked) return false;
  return new Date(row.expires_at) > new Date();
}

export { COOKIE as PRIVATE_COOKIE_NAME };
