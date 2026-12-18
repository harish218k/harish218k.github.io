"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "privacy-notice-ack-v1";

/**
 * This site uses no advertising or analytics cookies by default, so a simple
 * informational notice is sufficient. If you add analytics, extend this into a
 * consent banner that blocks those scripts until the visitor accepts.
 */
export function CookieNotice() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setShow(true);
    } catch {
      /* storage unavailable */
    }
  }, []);
  if (!show) return null;
  return (
    <div role="region" aria-label="Privacy notice" className="fixed bottom-3 left-3 z-50 max-w-[calc(100%-5.5rem)] sm:bottom-5 sm:left-5 sm:max-w-sm">
      <div className="card flex items-center gap-3 px-4 py-3 text-xs leading-relaxed text-ink-600 shadow-lift">
        <p>
          No tracking cookies here, only essential storage. See the{" "}
          <Link href="/privacy-policy" className="font-medium text-brand-700 underline underline-offset-2">Privacy Policy</Link>.
        </p>
        <button
          type="button"
          className="btn-primary shrink-0 !rounded-lg !px-3 !py-1.5 !text-xs"
          onClick={() => {
            try { localStorage.setItem(KEY, "1"); } catch { /* ignore */ }
            setShow(false);
          }}
        >
          Got it
        </button>
      </div>
    </div>
  );
}
