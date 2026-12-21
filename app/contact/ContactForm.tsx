"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { budgetOptions, company, legacyInterestMap, serviceOptions } from "@/data/site";

type FormState = {
  name: string;
  email: string;
  company: string;
  website: string;
  service: string;
  budget: string;
  message: string;
  /** Honeypot: real visitors never see or fill this */
  fax: string;
};

const empty: FormState = { name: "", email: "", company: "", website: "", service: "", budget: "", message: "", fax: "" };

const validServices = new Set(serviceOptions.map((o) => o.value));

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  // Pre-select a service from ?service= (new) or ?interest= (previous site)
  useEffect(() => {
    const service = searchParams.get("service");
    const legacy = searchParams.get("interest");
    const raw = service || legacy || "";
    const value = validServices.has(raw) ? raw : legacyInterestMap[raw] || "";
    if (value) setForm((f) => ({ ...f, service: value }));
  }, [searchParams]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        // Show validation messages from the API; use a friendly default otherwise
        throw new Error(res.status === 400 && data.error ? data.error : "Request failed");
      }
      setStatus("success");
      setForm(empty);
    } catch (err) {
      console.error("Contact form error:", err);
      setError(
        err instanceof Error && err.message && err.message !== "Request failed"
          ? err.message
          : `We couldn't send your message. Please try again, or email us at ${company.email}.`
      );
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-center px-4 py-16 text-center focus:outline-none">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Icon name="check" className="h-7 w-7" strokeWidth={2} />
        </span>
        <h2 className="mt-6 text-2xl font-medium tracking-tight text-navy-900">Thank you. We&apos;ve received your message.</h2>
        <p className="mt-3 max-w-md text-navy-500">
          A member of our team will review your challenge and get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 text-sm font-semibold text-electric-600 hover:text-electric-800"
        >
          Send another message
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} className="space-y-5" aria-describedby="form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">
            Name <span className="text-electric-600" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" value={form.name} onChange={onChange} className="field" />
        </div>
        <div>
          <label htmlFor="email" className="label">
            Business email <span className="text-electric-600" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={onChange}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="company" className="label">
            Company <span className="text-electric-600" aria-hidden="true">*</span>
          </label>
          <input id="company" name="company" type="text" required autoComplete="organization" value={form.company} onChange={onChange} className="field" />
        </div>
        <div>
          <label htmlFor="website" className="label">
            Website <span className="font-normal text-navy-400">(optional)</span>
          </label>
          <input
            id="website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="company.com"
            value={form.website}
            onChange={onChange}
            className="field"
          />
        </div>
        <div>
          <label htmlFor="service" className="label">
            Service required <span className="text-electric-600" aria-hidden="true">*</span>
          </label>
          <select id="service" name="service" required value={form.service} onChange={onChange} className="field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2336478f' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
            <option value="">Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className="label">
            Budget range <span className="font-normal text-navy-400">(optional)</span>
          </label>
          <select id="budget" name="budget" value={form.budget} onChange={onChange} className="field appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2336478f' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
            <option value="">Prefer not to say</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="label">
          Your business challenge <span className="text-electric-600" aria-hidden="true">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          minLength={10}
          value={form.message}
          onChange={onChange}
          placeholder="What are you trying to achieve, and what's getting in the way?"
          className="field resize-y"
        />
      </div>

      {/* Honeypot field for basic spam protection */}
      <div aria-hidden="true" className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="fax">Leave this field empty</label>
        <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" value={form.fax} onChange={onChange} />
      </div>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="text-sm text-navy-400">
          <span aria-hidden="true">*</span> Required. We&apos;ll only use your details to respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-500 px-7 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgba(59,100,255,0.65)] transition hover:bg-electric-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Sending…" : "Send message"}
          {!submitting && <Icon name="arrow-right" className="h-4 w-4" />}
        </button>
      </div>
    </form>
  );
}
