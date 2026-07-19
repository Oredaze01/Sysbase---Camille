import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, List } from "lucide-react";
import { getAllCheatsheets, getCheatsheet } from "@/lib/cheatsheets";
import { renderMarkdownWithToc } from "@/lib/markdown";

interface CheatsheetPageProps {
  params: Promise<{ sheet: string }>;
}

/** Prégénère toutes les cheatsheets au build. */
export function generateStaticParams() {
  return getAllCheatsheets().map((sheet) => ({ sheet: sheet.slug }));
}

/** Métadonnées SEO propres à chaque cheatsheet. */
export async function generateMetadata({ params }: CheatsheetPageProps): Promise<Metadata> {
  const { sheet } = await params;
  const cheatsheet = getCheatsheet(sheet);
  if (!cheatsheet) return {};
  return {
    title: `${cheatsheet.title} — Cheatsheet`,
    description:
      cheatsheet.description ?? `Aide-mémoire : ${cheatsheet.title}.`,
  };
}

export default async function CheatsheetPage({ params }: CheatsheetPageProps) {
  const { sheet } = await params;
  const cheatsheet = getCheatsheet(sheet);
  if (!cheatsheet) notFound();

  const { html, toc } = await renderMarkdownWithToc(cheatsheet.content);
  const sections = toc.filter((item) => item.depth === 2);

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href="/cheatsheets"
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Cheatsheets
      </Link>

      <header className="mb-5 border-b border-border pb-5">
        <h1 className="text-2xl font-semibold text-text">{cheatsheet.title}</h1>
        {cheatsheet.description && (
          <p className="mt-1.5 text-sm text-muted">{cheatsheet.description}</p>
        )}
      </header>

      {/* Menu des sections */}
      {sections.length > 1 && (
        <nav
          aria-label="Sommaire"
          className="mb-8 rounded-xl border border-border bg-card p-4"
        >
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            Sommaire
          </p>
          <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2">
            {sections.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-sm text-primary underline-offset-2 hover:underline"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
