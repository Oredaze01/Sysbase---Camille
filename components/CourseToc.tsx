"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Circle, Play } from "lucide-react";
import type { ChapterMeta } from "@/lib/courses";
import { getReadChapters } from "@/lib/courseProgress";

export interface CourseTocProps {
  courseSlug: string;
  chapters: ChapterMeta[];
}

/** Sommaire d'un cours avec suivi de lecture et bouton continuer. */
export function CourseToc({ courseSlug, chapters }: CourseTocProps) {
  const [read, setRead] = useState<Set<string>>(new Set());

  useEffect(() => {
    setRead(new Set(getReadChapters(courseSlug)));
  }, [courseSlug]);

  const readCount = chapters.filter((c) => read.has(c.slug)).length;
  const percent = chapters.length ? Math.round((readCount / chapters.length) * 100) : 0;
  const next = chapters.find((c) => !read.has(c.slug)) ?? chapters[0];

  return (
    <div>
      {/* Progression */}
      <div className="mb-4 rounded-xl border border-border bg-card p-4">
        <div className="mb-1.5 flex justify-between text-xs text-muted">
          <span>Progression</span>
          <span>
            {readCount} / {chapters.length} chapitres · {percent}%
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
        {next && (
          <Link
            href={`/cours/${courseSlug}/${next.slug}`}
            className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-primary/90"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            {readCount > 0 && readCount < chapters.length ? "Continuer" : "Commencer le cours"}
          </Link>
        )}
      </div>

      {/* Liste des chapitres */}
      <ol className="space-y-2">
        {chapters.map((c, i) => {
          const done = read.has(c.slug);
          return (
            <li key={c.slug}>
              <Link
                href={`/cours/${courseSlug}/${c.slug}`}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-3.5 transition hover:border-primary-mid/50"
              >
                {done ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" aria-label="lu" />
                ) : (
                  <Circle className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                )}
                <span className="text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 text-sm text-text">{c.title}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
