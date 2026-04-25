import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

const focusRing =
  "focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent focus-visible:outline-offset-[3px]";

const variants = {
  primary:
    "inline-flex items-center justify-center rounded-sm bg-anthracite text-ivory px-8 py-3 text-sm font-sans transition hover:bg-accent " +
    focusRing,
  secondary:
    "inline-flex items-center justify-center rounded-sm border border-line bg-bone/50 px-4 py-2.5 text-sm font-sans text-anthracite transition hover:border-anthracite/25 hover:bg-ivory " +
    focusRing,
  ghost:
    "inline-flex items-center text-sm font-sans underline underline-offset-4 decoration-line decoration-transparent transition hover:decoration-accent " +
    focusRing,
} as const;

export type ButtonVariant = keyof typeof variants;

type Base = {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
};

export type ButtonProps = Base &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children">)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">)
  );

function cn(...parts: (string | undefined | false)[]) {
  return parts.filter(Boolean).join(" ");
}

export function Button(props: ButtonProps) {
  const { variant = "secondary", className = "", children } = props;
  const styles = cn(variants[variant], className);

  if ("href" in props && props.href) {
    const { href, ...anchorRest } = props;
    return (
      <Link href={href} className={styles} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonRest } = props as Base & ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={styles} {...buttonRest}>
      {children}
    </button>
  );
}
