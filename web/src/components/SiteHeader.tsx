"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/Button";

const nav = [
  { href: "/#start", label: "Overview" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/system", label: "The System" },
  { href: "/impact", label: "Impact" },
  { href: "/principles", label: "Principles" },
  { href: "/journal", label: "Journal" },
];

function ariaCurrentForHref(href: string, pathname: string | null): "page" | undefined {
  if (!pathname) return undefined;
  if (href.startsWith("/#")) {
    return pathname === "/" ? "page" : undefined;
  }
  const base = href.split("#")[0];
  if (base === "/philosophy" && pathname.startsWith("/philosophy")) return "page";
  if (base === "/system" && pathname.startsWith("/system")) return "page";
  if (base === "/impact" && pathname.startsWith("/impact")) return "page";
  if (base === "/principles" && pathname.startsWith("/principles")) return "page";
  if (base === "/journal" && pathname.startsWith("/journal")) return "page";
  return undefined;
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="22"
      height="18"
      viewBox="0 0 22 18"
      className="text-anthracite"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      aria-hidden
    >
      {open ? (
        <>
          <path d="M3 3l16 12" />
          <path d="M19 3L3 15" />
        </>
      ) : (
        <>
          <path d="M1 4h20" />
          <path d="M1 9h20" />
          <path d="M1 14h20" />
        </>
      )}
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const panelId = useId();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [menuOpen, closeMenu]);

  return (
    <header className="sticky top-0 z-50">
      {menuOpen ? (
        <button
          type="button"
          aria-hidden
          tabIndex={-1}
          className="fixed inset-0 z-[1] bg-anthracite/25 backdrop-blur-[2px] lg:hidden"
          onClick={closeMenu}
        />
      ) : null}

      <div className="relative z-[2] border-b border-line bg-ivory/92 backdrop-blur-md supports-[backdrop-filter]:bg-ivory/88 shadow-[0_1px_0_rgba(28,27,23,0.05)]">
        <div className="shell flex min-h-[3.25rem] items-center justify-between gap-4 py-3 sm:min-h-0 sm:items-end sm:py-5">
          <Link href="/" className="group min-w-0 shrink py-1" onClick={closeMenu}>
            <span className="font-display text-xl tracking-tight text-anthracite transition-colors group-hover:text-accent sm:text-2xl">
              Curina
            </span>
            <span className="block font-sans text-[10px] tracking-[0.18em] uppercase text-stone sm:text-[11px] sm:tracking-[0.2em] mt-0.5 sm:mt-1 leading-snug">
              Intelligence for hospitality
            </span>
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-line bg-bone/40 text-anthracite transition hover:bg-ivory focus-visible:outline focus-visible:outline-1 focus-visible:outline-accent focus-visible:outline-offset-2 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={panelId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <MenuIcon open={menuOpen} />
          </button>

          <nav
            aria-label="Primary"
            className="hidden flex-wrap items-end justify-end gap-x-5 gap-y-2 font-sans text-sm text-stone lg:flex xl:gap-x-6"
          >
            {nav.map((item) => (
              <Button
                key={item.href}
                variant="ghost"
                href={item.href}
                aria-current={ariaCurrentForHref(item.href, pathname)}
              >
                {item.label}
              </Button>
            ))}
            <span className="text-anthracite [&_a:hover]:text-accent">
              <Button variant="ghost" href="/viewing" aria-current={pathname?.startsWith("/viewing") ? "page" : undefined}>
                Viewing
              </Button>
            </span>
          </nav>
        </div>
      </div>

      <div
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`relative z-[2] border-b border-line bg-ivory lg:hidden ${menuOpen ? "" : "hidden"}`}
      >
        <nav
          aria-label="Primary mobile"
          className="shell max-h-[min(70vh,28rem)] overflow-y-auto overscroll-contain py-2 pb-[max(1rem,env(safe-area-inset-bottom,0px))]"
        >
          <ul className="flex flex-col divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Button
                  variant="ghost"
                  href={item.href}
                  aria-current={ariaCurrentForHref(item.href, pathname)}
                  className="min-h-12 w-full justify-start rounded-none py-3.5 text-base text-stone hover:bg-bone/35 hover:text-anthracite"
                  onClick={closeMenu}
                >
                  {item.label}
                </Button>
              </li>
            ))}
            <li className="pt-3">
              <Button
                variant="secondary"
                href="/viewing"
                aria-current={pathname?.startsWith("/viewing") ? "page" : undefined}
                className="min-h-12 w-full justify-center text-base"
                onClick={closeMenu}
              >
                Request viewing
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
