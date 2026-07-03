"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { ChapterMeta } from "@/lib/courses";
import { markChapterRead } from "@/lib/courseProgress";

export interface ChapterNavProps {
  courseSlug: string;
  chapters: ChapterMeta[];
  currentSlug: string;
}

/** Navigation bas de chapitre + marquage « lu ». */
export function ChapterNav({ courseSlug, chapters, currentSlug }: ChapterNavProps) {
  const router = useRouter();
  const index = chapters.findIndex((c) => c.slug === currentSlug);
  const prev = index > 0 ? chapters[index - 1] : null;
  const next = index >= 0 && index < chapters.length - 1 ? chapters[index + 1] : null;

  function markAndGo() {
    markChapterRead(courseSlug, currentSlug);
    router.push(next ? `/cours/${courseSlug}/${next.slug}` : `/cours/${courseSlug}`);
  }

  return (
    <nav className="mt-10 flex items-center justify-between gap-3 border-t border-border pt-5">
      {prev ? (
        <Link
          href={`/cours/${courseSlug}/${prev.slug}`}
          className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs text-muted transition hover:border-primary-mid/50 hover:text-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="max-w-[9rem] truncate">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}

      <button
        type="button"
        onClick={markAndGo}
        className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary/90"
      >
        {next ? (
          <>
            Marquer lu &amp; suivant
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        ) : (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            Terminer le cours
          </>
        )}
      </button>
    </nav>
  );
}
