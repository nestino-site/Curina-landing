"use client";

import { useCallback, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      remove: (id: string) => void;
      reset: (id: string) => void;
    };
  }
}

export function ViewingForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [turnstileToken, setTurnstileToken] = useState<string | undefined>();
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    if (!siteKey || !turnstileRef.current) return;
    let cancelled = false;

    const load = () => {
      if (cancelled || !window.turnstile || !turnstileRef.current) return;
      const host = turnstileRef.current;
      widgetId.current = window.turnstile.render(host, {
        sitekey: siteKey,
        callback: (t: string) => setTurnstileToken(t),
        "error-callback": () => setTurnstileToken(undefined),
      });
    };

    if (window.turnstile) {
      load();
      return () => {
        cancelled = true;
        if (widgetId.current && window.turnstile?.remove) {
          window.turnstile.remove(widgetId.current);
        }
      };
    }

    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => load();
    document.body.appendChild(s);

    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetId.current);
      }
      s.remove();
    };
  }, [siteKey]);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus("sending");
      const fd = new FormData(e.currentTarget);
      const body = {
        name: String(fd.get("name") ?? ""),
        role: String(fd.get("role") ?? ""),
        operator: String(fd.get("operator") ?? ""),
        interest: String(fd.get("interest") ?? ""),
        turnstileToken,
      };
      try {
        const res = await fetch("/api/viewing", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(body),
        });
        if (!res.ok) {
          setStatus("error");
          return;
        }
        setStatus("sent");
        e.currentTarget.reset();
        setTurnstileToken(undefined);
        if (widgetId.current) {
          window.turnstile?.reset?.(widgetId.current);
        }
      } catch {
        setStatus("error");
      }
    },
    [turnstileToken],
  );

  return (
    <div>
      <form onSubmit={onSubmit} className="space-y-8">
        <div>
          <label htmlFor="name" className="block font-sans text-xs tracking-wide uppercase text-stone mb-2">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            className="w-full border border-line bg-ivory px-3 py-2.5 font-sans text-sm text-anthracite focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="role" className="block font-sans text-xs tracking-wide uppercase text-stone mb-2">
            Role
          </label>
          <input
            id="role"
            name="role"
            required
            className="w-full border border-line bg-ivory px-3 py-2.5 font-sans text-sm text-anthracite focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="operator" className="block font-sans text-xs tracking-wide uppercase text-stone mb-2">
            Operator
          </label>
          <input
            id="operator"
            name="operator"
            required
            className="w-full border border-line bg-ivory px-3 py-2.5 font-sans text-sm text-anthracite focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
        <div>
          <label htmlFor="interest" className="block font-sans text-xs tracking-wide uppercase text-stone mb-2">
            In one sentence, what brings you here?
          </label>
          <textarea
            id="interest"
            name="interest"
            required
            rows={4}
            className="w-full border border-line bg-ivory px-3 py-2.5 font-sans text-sm text-anthracite focus:outline-none focus:ring-1 focus:ring-accent resize-y min-h-[120px]"
          />
        </div>
        {siteKey ? <div ref={turnstileRef} className="min-h-[65px]" /> : null}
        <button
          type="submit"
          disabled={status === "sending" || (Boolean(siteKey) && !turnstileToken)}
          className="font-sans text-sm tracking-wide uppercase text-ivory bg-anthracite px-8 py-3 hover:bg-accent transition-colors disabled:opacity-40"
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>
      </form>
      {status === "sent" ? (
        <p className="mt-8 font-sans text-sm text-stone" role="status">
          Got it. We will reply within five working days.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="mt-8 font-sans text-sm text-accent" role="alert">
          Something went wrong. Please try again, or write to us directly if it keeps happening.
        </p>
      ) : null}
    </div>
  );
}
