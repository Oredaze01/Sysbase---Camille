import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeShiki from "@shikijs/rehype";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { getAllCourses, getCourse, getChapter } from "@/lib/courses";
import { mdxComponents } from "@/components/MDXComponents";
import { ChapterNav } from "@/components/ChapterNav";

interface ChapterPageProps {
  params: Promise<{ cours: string; chapitre: string }>;
}

export function generateStaticParams() {
  return getAllCourses().flatMap((c) =>
    c.chapters.map((ch) => ({ cours: c.slug, chapitre: ch.slug })),
  );
}

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { cours, chapitre } = await params;
  const course = getCourse(cours);
  const chapter = getChapter(cours, chapitre);
  if (!course || !chapter) return {};
  return {
    title: `${chapter.title} — ${course.title}`,
    description: `${course.title} : ${chapter.title}.`,
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { cours, chapitre } = await params;
  const course = getCourse(cours);
  const chapter = getChapter(cours, chapitre);
  if (!course || !chapter) notFound();

  const index = course.chapters.findIndex((c) => c.slug === chapter.slug);

  return (
    <article className="mx-auto max-w-3xl">
      <Link
        href={`/cours/${course.slug}`}
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        {course.title}
      </Link>

      <header className="mb-6 border-b border-border pb-4">
        <p className="text-xs text-muted">
          Chapitre {index + 1} / {course.chapters.length}
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-text">{chapter.title}</h1>
      </header>

      <div>
        <MDXRemote
          source={chapter.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [[rehypeShiki, { theme: "github-dark" }]],
            },
          }}
        />
      </div>

      <ChapterNav
        courseSlug={course.slug}
        chapters={course.chapters}
        currentSlug={chapter.slug}
      />
    </article>
  );
}
