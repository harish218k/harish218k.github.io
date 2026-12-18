import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, SearchX } from "lucide-react";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
      <div className="container-x relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </span>
        <p className="mt-6 text-sm font-semibold text-brand-700">404 error</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">This page isn&apos;t indexed here</h1>
        <p className="mt-4 max-w-md text-ink-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home</Link>
          <Link href="/#pricing" className="btn-ghost">View SEO plans</Link>
        </div>
      </div>
    </section>
  );
}
