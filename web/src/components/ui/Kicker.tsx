import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Uppercase editorial label; uses `.kicker` from globals.css */
export function Kicker({ children, className = "" }: Props) {
  return <p className={`kicker ${className}`.trim()}>{children}</p>;
}
