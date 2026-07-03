import Link from "next/link";
import { GraduationCap, ArrowRight } from "lucide-react";
import { getAllCourses } from "@/lib/courses";

export const metadata = {
  title: "Cours",
  description:
    "Des cours structurés chapitre par chapitre pour apprendre en profondeur (Bash, et plus).",
};

export default function CoursesPage() {
  const courses = getAllCourses();

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6">
        <h1 className="text-base font-medium">Cours</h1>
        <p className="mt-1 text-sm text-muted">
          Des parcours structurés, chapitre par chapitre, pour apprendre en
          profondeur.
        </p>
      </header>

      {courses.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted">
          Aucun cours pour l&apos;instant.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {courses.map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className="block rounded-xl border border-border bg-card p-5 transition hover:border-primary-mid/50"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
              </div>
              <h2 className="text-sm font-medium text-text">{c.title}</h2>
              <p className="mt-1 text-xs text-muted">{c.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted">
                <span className="rounded bg-white/5 px-1.5 py-0.5">{c.level}</span>
                <span>{c.chapters.length} chapitres</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
