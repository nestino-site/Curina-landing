"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

export function LenisProvider({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.85 }}>
      {children}
    </ReactLenis>
  );
}
