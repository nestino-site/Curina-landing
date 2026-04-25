"use client";

import { useSearchParams } from "next/navigation";

export function ViewingRevokedNotice() {
  const searchParams = useSearchParams();
  if (searchParams.get("revoked") !== "1") return null;
  return (
    <p className="mt-6 font-sans text-sm text-accent" role="status">
      This viewing link is no longer active. Submit a new request below.
    </p>
  );
}
