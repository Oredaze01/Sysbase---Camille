import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllCourses, getCourse } from "@/lib/courses";
import { CourseToc } from "@/components/CourseToc";

interface CoursePageProps {
  params: Promise<{ cours: string }>;
}

export function generateStaticParams() {
  return getAllCourses().map((c) => ({ cours: c.slug }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { cours } = await params;
  const course = getCourse(cours);
  if (!course) return {};
  return {
    title: course.title,
    description: course.description,
    openGraph: { title: course.title, description: course.description },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { cours } = await params;
  const course = getCourse(cours);
  if (!course) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/cours"
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Cours
      </Link>

      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-text">{course.title}</h1>
        <p className="mt-2 text-sm text-muted">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted">
          <span className="rounded bg-white/5 px-1.5 py-0.5">{course.level}</span>
          {course.tags.map((t) => (
            <span key={t} className="rounded bg-white/5 px-1.5 py-0.5">
              #{t}
            </span>
          ))}
        </div>
      </header>

      <CourseToc courseSlug={course.slug} chapters={course.chapters} />
    </div>
  );
}
