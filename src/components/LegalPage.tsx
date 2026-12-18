import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <article className="container-x max-w-3xl py-16 sm:py-20">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
        <ol className="flex gap-2">
          <li><Link href="/" className="hover:text-brand-700">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-ink-800">{title}</li>
        </ol>
      </nav>
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-ink-500">Last updated: {updated}</p>
      <div className="prose-legal mt-8">{children}</div>
    </article>
  );
}
