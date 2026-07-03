import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Racine des cours (chaque cours = un dossier de chapitres MDX). */
const COURSES_DIR = path.join(process.cwd(), "content/cours");

/** Métadonnées d'un cours (fichier `course.json` du dossier). */
export interface CourseMeta {
  title: string;
  description: string;
  level: string;
  tags: string[];
}

/** Un chapitre (métadonnées seules). */
export interface ChapterMeta {
  slug: string;
  title: string;
}

/** Un cours complet avec la liste ordonnée de ses chapitres. */
export interface Course extends CourseMeta {
  slug: string;
  href: string;
  chapters: ChapterMeta[];
}

/** Un chapitre avec son contenu MDX. */
export interface Chapter extends ChapterMeta {
  content: string;
}

function listCourseDirs(): string[] {
  if (!fs.existsSync(COURSES_DIR)) return [];
  return fs
    .readdirSync(COURSES_DIR, { withFileTypes: true })
    .filter((e) => e.isDirectory())
    .map((e) => e.name);
}

function readMeta(slug: string): CourseMeta {
  const raw = fs.readFileSync(path.join(COURSES_DIR, slug, "course.json"), "utf8");
  return JSON.parse(raw) as CourseMeta;
}

/** Chapitres d'un cours, ordonnés par nom de fichier (01-, 02-, …). */
export function getCourseChapters(slug: string): ChapterMeta[] {
  const dir = path.join(COURSES_DIR, slug);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .sort()
    .map((file) => {
      const chapterSlug = file.replace(/\.mdx$/, "");
      const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      return { slug: chapterSlug, title: (data.title as string) ?? chapterSlug };
    });
}

/** Tous les cours disponibles. */
export function getAllCourses(): Course[] {
  return listCourseDirs()
    .filter((slug) => fs.existsSync(path.join(COURSES_DIR, slug, "course.json")))
    .map((slug) => ({
      ...readMeta(slug),
      slug,
      href: `/cours/${slug}`,
      chapters: getCourseChapters(slug),
    }));
}

/** Un cours par slug, ou `null`. */
export function getCourse(slug: string): Course | null {
  if (!fs.existsSync(path.join(COURSES_DIR, slug, "course.json"))) return null;
  return {
    ...readMeta(slug),
    slug,
    href: `/cours/${slug}`,
    chapters: getCourseChapters(slug),
  };
}

/** Un chapitre (avec son contenu MDX), ou `null`. */
export function getChapter(courseSlug: string, chapterSlug: string): Chapter | null {
  const file = path.join(COURSES_DIR, courseSlug, `${chapterSlug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { slug: chapterSlug, title: (data.title as string) ?? chapterSlug, content };
}
