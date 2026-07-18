import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import { getAllMemos, getMemo, MEMO_TYPES } from "@/lib/memos";
import { renderMarkdown } from "@/lib/markdown";

interface FichePageProps {
  params: Promise<{ fiche: string }>;
}

/** Prégénère toutes les fiches au build. */
export function generateStaticParams() {
  return getAllMemos().map((memo) => ({ fiche: memo.slug }));
}

/** Métadonnées SEO propres à chaque fiche. */
export async function generateMetadata({ params }: FichePageProps): Promise<Metadata> {
  const { fiche } = await params;
  const memo = getMemo(fiche);
  if (!memo) return {};
  return {
    title: `${memo.title} — Mémo ${memo.code}`,
    description: `Fiche de révision ${memo.code} (${memo.domain.name}) : ${memo.title}.`,
  };
}

export default async function FichePage({ params }: FichePageProps) {
  const { fiche } = await params;
  const memo = getMemo(fiche);
  if (!memo) notFound();

  const html = await renderMarkdown(memo.body);
  const type = MEMO_TYPES[memo.type];

  // Précédent / suivant dans le même domaine.
  const sameDomain = getAllMemos().filter((m) => m.prefix === memo.prefix);
  const idx = sameDomain.findIndex((m) => m.slug === memo.slug);
  const prev = idx > 0 ? sameDomain[idx - 1] : null;
  const next = idx < sameDomain.length - 1 ? sameDomain[idx + 1] : null;

  return (
    <article id="top" className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center gap-2 text-xs text-muted">
        <Link href="/memos" className="inline-flex items-center gap-1.5 transition hover:text-text">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Mémos
        </Link>
        <span aria-hidden="true">·</span>
        <Link href={`/memos#${memo.domain.slug}`} className="transition hover:text-text">
          {memo.domain.name}
        </Link>
      </div>

      <header className="mb-6 border-b border-border pb-5">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
          <span className={`rounded px-1.5 py-0.5 font-medium ${type.badge}`}>
            {type.label}
          </span>
          <span className="font-mono uppercase tracking-wide text-muted/70">
            {memo.code}
          </span>
        </div>
        <h1 className="text-2xl font-semibold text-text">{memo.title}</h1>
      </header>

      <div
        className="markdown"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {/* Pied : haut de page + navigation */}
      <nav className="mt-10 border-t border-border pt-5">
        <div className="flex justify-center">
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs text-muted transition hover:border-primary/60 hover:text-text"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Haut de page
          </a>
        </div>

        <div className="mt-4 flex items-stretch justify-between gap-3">
          {prev ? (
            <Link
              href={prev.href}
              className="group flex max-w-[48%] flex-col rounded-lg border border-border bg-card p-3 text-left transition hover:border-primary-mid/50"
            >
              <span className="inline-flex items-center gap-1 text-[11px] text-muted">
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                Précédent
              </span>
              <span className="mt-0.5 truncate text-sm text-text">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={next.href}
              className="group flex max-w-[48%] flex-col rounded-lg border border-border bg-card p-3 text-right transition hover:border-primary-mid/50"
            >
              <span className="inline-flex items-center justify-end gap-1 text-[11px] text-muted">
                Suivant
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="mt-0.5 truncate text-sm text-text">{next.title}</span>
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </article>
  );
}
