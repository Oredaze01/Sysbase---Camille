import Link from "next/link";
import { getMemosByDomain, getAllMemos, MEMO_TYPES } from "@/lib/memos";

export const metadata = {
  title: "Mémos",
  description:
    "Fiches de révision TSSR : concepts, syntaxes, procédures et diagnostics, classés par domaine.",
};

export default function MemosPage() {
  const groups = getMemosByDomain();
  const total = getAllMemos().length;

  return (
    <div id="top" className="mx-auto max-w-4xl">
      <header className="mb-6">
        <h1 className="text-base font-medium">Mémos</h1>
        <p className="mt-1 text-sm text-muted">
          {total} fiches de révision, classées par domaine — concept, syntaxe,
          procédure et diagnostic.
        </p>
      </header>

      {/* Navigation de saut vers un domaine */}
      <nav aria-label="Domaines" className="mb-8 flex flex-wrap gap-2">
        {groups.map(({ domain, memos }) => (
          <a
            key={domain.slug}
            href={`#${domain.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted transition hover:border-primary-mid/50 hover:text-primary"
          >
            {domain.name}
            <span className="text-[10px] text-muted/70">{memos.length}</span>
          </a>
        ))}
      </nav>

      <div className="space-y-10">
        {groups.map(({ domain, memos }) => (
          <section key={domain.slug} id={domain.slug} className="scroll-mt-6">
            <div className="mb-3 flex items-baseline justify-between border-b border-border pb-1.5">
              <h2 className="text-lg font-semibold text-text">{domain.name}</h2>
              <span className="text-xs text-muted">{memos.length} fiches</span>
            </div>

            <ul className="grid gap-2 sm:grid-cols-2">
              {memos.map((memo) => (
                <li key={memo.slug}>
                  <Link
                    href={memo.href}
                    className="flex h-full items-start gap-3 rounded-lg border border-border bg-card p-3 transition hover:border-primary-mid/50"
                  >
                    <span
                      className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${MEMO_TYPES[memo.type].badge}`}
                      title={MEMO_TYPES[memo.type].label}
                    >
                      {memo.type}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-wide text-muted/70">
                        {memo.code}
                      </span>
                      <span className="block text-sm text-text">{memo.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
