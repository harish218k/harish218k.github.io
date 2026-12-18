"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Loader2, Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { enquirySchema, PLAN_VALUES, type EnquiryField } from "@/lib/enquiry-schema";
import { planLabels, type PlanId } from "@/data/content";
import { PLAN_EVENT, type PlanSelection } from "@/lib/plan-events";

type Props = {
  whatsappNumber: string;
  email: string;
  turnstileSiteKey: string;
  /** "api" = own server route; "web3forms" / "formsubmit" = static hosting; "none" = not configured */
  mode: "api" | "web3forms" | "formsubmit" | "none";
  web3formsKey?: string;
  brandName: string;
};

const MIN_FILL_MS = 3000;
type Status = "idle" | "submitting" | "success" | "error";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
    };
  }
}

const initial = {
  fullName: "", businessName: "", email: "", whatsapp: "", website: "", location: "",
  plan: "" as PlanId | "", message: "", consent: false,
};

const AUDIT_MESSAGE = "I'd like a free SEO audit of my website. ";

export function ContactForm({ whatsappNumber, email, turnstileSiteKey, mode, web3formsKey, brandName }: Props) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<EnquiryField | "form", string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const startedAt = useRef<number>(0);
  const honeypot = useRef<HTMLInputElement>(null);
  const turnstileEl = useRef<HTMLDivElement>(null);
  const turnstileId = useRef<string | undefined>(undefined);
  const formRef = useRef<HTMLFormElement>(null);

  const applySelection = useCallback((sel: PlanSelection) => {
    setValues((v) => ({
      ...v,
      plan: sel.plan,
      message: sel.intent === "audit" && !v.message ? AUDIT_MESSAGE : v.message,
    }));
    setErrors((e) => ({ ...e, plan: undefined }));
    setStatus((s) => (s === "success" ? "idle" : s));
  }, []);

  useEffect(() => {
    startedAt.current = Date.now();
    const params = new URLSearchParams(window.location.search);
    const p = params.get("plan");
    if (p && (PLAN_VALUES as readonly string[]).includes(p)) {
      applySelection({ plan: p as PlanId, intent: params.get("intent") === "audit" ? "audit" : "plan" });
    }
    const handler = (e: Event) => applySelection((e as CustomEvent<PlanSelection>).detail);
    window.addEventListener(PLAN_EVENT, handler);
    return () => window.removeEventListener(PLAN_EVENT, handler);
  }, [applySelection]);

  const renderTurnstile = useCallback(() => {
    if (!turnstileSiteKey || !window.turnstile || !turnstileEl.current || turnstileId.current) return;
    turnstileId.current = window.turnstile.render(turnstileEl.current, {
      sitekey: turnstileSiteKey,
      theme: "light",
      callback: (t: string) => setTurnstileToken(t),
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => setTurnstileToken(""),
    });
  }, [turnstileSiteKey]);

  useEffect(() => {
    renderTurnstile();
  }, [renderTurnstile]);

  const set = <K extends keyof typeof initial>(k: K, v: (typeof initial)[K]) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k as EnquiryField]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validateField = (k: EnquiryField) => {
    const res = enquirySchema.safeParse(values);
    const issue = res.success ? undefined : res.error.issues.find((i) => i.path[0] === k);
    setErrors((e) => ({ ...e, [k]: issue?.message }));
  };

  const whatsappHref = () => {
    if (!whatsappNumber) return "";
    const lines = [
      "Hi, I'm interested in your SEO services.",
      values.fullName && `Name: ${values.fullName}`,
      values.businessName && `Business: ${values.businessName}`,
      values.website && `Website: ${values.website}`,
      values.location && `Location: ${values.location}`,
      values.plan && `Package: ${planLabels[values.plan as PlanId]}`,
      values.message && `Requirements: ${values.message}`,
    ].filter(Boolean);
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setServerError("");

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const fe: Partial<Record<EnquiryField, string>> = {};
      for (const i of parsed.error.issues) {
        const k = i.path[0] as EnquiryField;
        fe[k] ??= i.message;
      }
      setErrors(fe);
      const first = Object.keys(fe)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if (turnstileSiteKey && !turnstileToken) {
      setErrors({ form: "Please complete the spam check below." });
      return;
    }

    // Client-side bot checks (the server route repeats them; Web3Forms adds its own filtering)
    if ((honeypot.current?.value ?? "") !== "" || Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus("error");
      setServerError("Your submission could not be verified. Please wait a moment and try again.");
      return;
    }

    const alt = [whatsappNumber && "WhatsApp", email && "email"].filter(Boolean).join(" or ");
    if (mode === "none") {
      setStatus("error");
      setServerError(`Online enquiries are temporarily unavailable.${alt ? ` Please contact me on ${alt} instead.` : " Please try again later."}`);
      return;
    }

    setStatus("submitting");
    try {
      let ok = false;
      let data: { ok?: boolean; success?: boolean; error?: string; message?: string; fieldErrors?: Record<string, string> } = {};
      if (mode === "web3forms") {
        const d = parsed.data;
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            subject: `New SEO enquiry: ${d.businessName} (${planLabels[d.plan].split(" - ")[0]})`,
            from_name: `${brandName} website`,
            replyto: d.email,
            botcheck: "",
            "Full name": d.fullName,
            "Business name": d.businessName,
            Email: d.email,
            WhatsApp: d.whatsapp,
            Website: d.website || "-",
            Location: d.location,
            Package: planLabels[d.plan],
            Message: d.message,
          }),
        });
        data = await res.json().catch(() => ({}));
        ok = res.ok && data.success === true;
        if (!ok) data.error = `Sorry, your enquiry could not be sent right now.${alt ? ` Please contact me on ${alt} instead.` : " Please try again later."}`;
      } else if (mode === "formsubmit") {
        const d = parsed.data;
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(email)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: `New SEO enquiry: ${d.businessName} (${planLabels[d.plan].split(" - ")[0]})`,
            _replyto: d.email,
            _template: "table",
            _captcha: "false",
            _honey: "",
            "Full name": d.fullName,
            "Business name": d.businessName,
            Email: d.email,
            WhatsApp: d.whatsapp,
            Website: d.website || "-",
            Location: d.location,
            Package: planLabels[d.plan],
            Message: d.message,
          }),
        });
        const fs = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
        ok = res.ok && String(fs.success) === "true";
        if (!ok) data.error = `Sorry, your enquiry could not be sent right now.${alt ? ` Please contact me on ${alt} instead.` : " Please try again later."}`;
      } else {
        const res = await fetch("/api/enquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...values,
            startedAt: startedAt.current,
            company_url: honeypot.current?.value ?? "",
            turnstileToken,
          }),
        });
        data = await res.json().catch(() => ({}));
        ok = res.ok && data.ok === true;
      }
      if (ok) {
        setStatus("success");
        setValues(initial);
        setErrors({});
        startedAt.current = Date.now();
      } else {
        setStatus("error");
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setServerError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerError("Network error. Please check your connection and try again.");
    } finally {
      if (turnstileId.current && window.turnstile) {
        window.turnstile.reset(turnstileId.current);
        setTurnstileToken("");
      }
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="card flex flex-col items-center p-8 text-center sm:p-12">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">Thank you, your enquiry has been sent.</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-600">
          I&apos;ve received your details and will review your website before getting back to you on email or WhatsApp.
        </p>
        <button type="button" className="btn-ghost mt-6" onClick={() => setStatus("idle")}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (k: EnquiryField) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 text-xs font-medium text-rose-600">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: EnquiryField) => ({
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="card p-6 sm:p-8" aria-describedby="form-status">
      {turnstileSiteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="lazyOnload"
          onReady={renderTurnstile}
        />
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="field-label">Full Name <span className="text-rose-500">*</span></label>
          <input id="fullName" name="fullName" autoComplete="name" className="field" value={values.fullName}
            onChange={(e) => set("fullName", e.target.value)} onBlur={() => values.fullName && validateField("fullName")}
            maxLength={80} required {...aria("fullName")} />
          {err("fullName")}
        </div>
        <div>
          <label htmlFor="businessName" className="field-label">Business Name <span className="text-rose-500">*</span></label>
          <input id="businessName" name="businessName" autoComplete="organization" className="field" value={values.businessName}
            onChange={(e) => set("businessName", e.target.value)} onBlur={() => values.businessName && validateField("businessName")}
            maxLength={120} required {...aria("businessName")} />
          {err("businessName")}
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email Address <span className="text-rose-500">*</span></label>
          <input id="email" name="email" type="email" inputMode="email" autoComplete="email" className="field" value={values.email}
            onChange={(e) => set("email", e.target.value)} onBlur={() => values.email && validateField("email")}
            maxLength={160} required {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="whatsapp" className="field-label">WhatsApp Number <span className="text-rose-500">*</span></label>
          <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210"
            className="field" value={values.whatsapp} onChange={(e) => set("whatsapp", e.target.value)}
            onBlur={() => values.whatsapp && validateField("whatsapp")} maxLength={20} required {...aria("whatsapp")} />
          {err("whatsapp")}
        </div>
        <div>
          <label htmlFor="website" className="field-label">Website URL <span className="font-normal text-ink-400">(optional)</span></label>
          <input id="website" name="website" type="text" inputMode="url" autoComplete="url" placeholder="yourbusiness.com"
            className="field" value={values.website} onChange={(e) => set("website", e.target.value)}
            onBlur={() => values.website && validateField("website")} maxLength={200} {...aria("website")} />
          {err("website")}
        </div>
        <div>
          <label htmlFor="location" className="field-label">Business Location <span className="text-rose-500">*</span></label>
          <input id="location" name="location" autoComplete="address-level2" placeholder="e.g. Coimbatore, Tamil Nadu"
            className="field" value={values.location} onChange={(e) => set("location", e.target.value)}
            onBlur={() => values.location && validateField("location")} maxLength={120} required {...aria("location")} />
          {err("location")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="plan" className="field-label">Interested Package <span className="text-rose-500">*</span></label>
          <select id="plan" name="plan" className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_12px_center] bg-no-repeat pr-10"
            value={values.plan} onChange={(e) => set("plan", e.target.value as PlanId)} required {...aria("plan")}>
            <option value="" disabled>Select a package</option>
            {PLAN_VALUES.map((p) => (
              <option key={p} value={p}>{planLabels[p]}</option>
            ))}
          </select>
          {err("plan")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="field-label">Message / SEO Requirements <span className="text-rose-500">*</span></label>
          <textarea id="message" name="message" rows={5} className="field resize-y"
            placeholder="Tell me about your business, target customers and SEO goals."
            value={values.message} onChange={(e) => set("message", e.target.value)}
            onBlur={() => values.message && validateField("message")} maxLength={2000} required {...aria("message")} />
          <div className="flex justify-between">
            {err("message") ?? <span />}
            <span className="mt-1.5 text-xs text-ink-400">{values.message.length}/2000</span>
          </div>
        </div>
      </div>

      {/* Honeypot - hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="company_url">Leave this field empty</label>
        <input ref={honeypot} id="company_url" name="company_url" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-ink-600">
          <input type="checkbox" name="consent" checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-brand-600" {...aria("consent")} />
          <span>
            I agree to be contacted about my enquiry by email or WhatsApp, as described in the{" "}
            <Link href="/privacy-policy" className="font-medium text-brand-700 underline underline-offset-2">Privacy Policy</Link>.
          </span>
        </label>
        {err("consent")}
      </div>

      {turnstileSiteKey && <div ref={turnstileEl} className="mt-5 min-h-[65px]" />}

      <div id="form-status" aria-live="polite">
        {errors.form && (
          <p className="mt-5 flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {errors.form}
          </p>
        )}
        {status === "error" && serverError && (
          <div role="alert" className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <p className="flex items-start gap-2">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {serverError}
            </p>
            {(whatsappNumber || email) && (
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 pl-6">
                {whatsappNumber && (
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    Send on WhatsApp
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}?subject=${encodeURIComponent("SEO enquiry")}`} className="font-semibold underline">
                    Email {email}
                  </a>
                )}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-accent flex-1 !py-3.5" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
            </>
          ) : (
            <>
              Request My SEO Consultation <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        {whatsappNumber && (
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn-ghost !py-3.5">
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" /> Enquire on WhatsApp
          </a>
        )}
      </div>
      <p className="mt-4 text-xs text-ink-500">Your details are used only to reply to your enquiry. No spam, ever.</p>
    </form>
  );
}
