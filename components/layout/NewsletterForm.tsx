"use client";

import { useState } from "react";

/** Newsletter signup posting to the existing /api/newsletter endpoint. */
export default function NewsletterForm({ tone = "dark", id = "newsletter-email" }: { tone?: "dark" | "light"; id?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("ok");
        setMessage(data.message || "Thanks for subscribing.");
        setEmail("");
      } else {
        setStatus("error");
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  const dark = tone === "dark";
  return (
    <form onSubmit={onSubmit} className="w-full" noValidate={false}>
      <label htmlFor={id} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={id}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          disabled={status === "loading"}
          className={`min-w-0 flex-1 rounded-full px-4 py-2.5 text-base sm:text-sm focus:outline-none focus:ring-4 ${
            dark
              ? "border border-white/15 bg-white/[0.05] text-white placeholder:text-navy-300 focus:border-electric-400 focus:ring-electric-500/20"
              : "border border-navy-200 bg-white text-navy-900 placeholder:text-navy-300 focus:border-electric-500 focus:ring-electric-500/15"
          }`}
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="rounded-full bg-gradient-to-r from-electric-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-electric-600 disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`mt-2 min-h-[1.25rem] text-sm ${status === "error" ? "text-red-400" : dark ? "text-emerald-300" : "text-emerald-600"}`}>
        {message}
      </p>
    </form>
  );
}
