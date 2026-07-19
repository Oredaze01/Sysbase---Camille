import Link from "next/link";
import { SquareTerminal, ArrowRight } from "lucide-react";
import { getAllCheatsheets } from "@/lib/cheatsheets";

export const metadata = {
  title: "Cheatsheets",
  description:
    "Aide-mémoires complets et découpés en sections : commandes et syntaxes essentielles, prêtes à réviser.",
};

export default function CheatsheetsPage() {
  const sheets = getAllCheatsheets();

  return (
    <div className="mx-auto max-w-4xl">
      <header className="mb-6">
        <h1 className="text-base font-medium">Cheatsheets</h1>
        <p className="mt-1 text-sm text-muted">
          Aide-mémoires complets, découpés en sections avec un menu de navigation.
        </p>
      </header>

      {sheets.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted">
          Aucune cheatsheet pour l&apos;instant.
        </p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {sheets.map((sheet) => (
            <li key={sheet.slug}>
              <Link
                href={sheet.href}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-5 transition hover:border-primary-mid/50"
              >
                <div className="mb-2 flex items-center gap-2">
                  <SquareTerminal
                    className="h-[18px] w-[18px] text-primary"
                    aria-hidden="true"
                  />
                  <h2 className="text-base font-medium text-text">{sheet.title}</h2>
                </div>
                {sheet.description && (
                  <p className="text-sm text-muted">{sheet.description}</p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-muted/70">
                    {sheet.sections} section{sheet.sections > 1 ? "s" : ""}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Ouvrir
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
