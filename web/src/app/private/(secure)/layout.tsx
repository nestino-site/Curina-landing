import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { assertTokenActive, PRIVATE_COOKIE_NAME, verifyPrivateJwt } from "@/lib/private-auth";

export default async function SecurePrivateLayout({ children }: { children: React.ReactNode }) {
  const jar = await cookies();
  const raw = jar.get(PRIVATE_COOKIE_NAME)?.value;
  if (!raw) {
    redirect("/viewing");
  }
  const payload = await verifyPrivateJwt(raw);
  if (!payload) {
    redirect("/viewing");
  }
  const active = await assertTokenActive(payload.jti);
  if (!active) {
    redirect("/viewing?revoked=1");
  }
  return <>{children}</>;
}
