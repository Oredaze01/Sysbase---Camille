import type { MetadataRoute } from "next";
import { MODULES } from "@/data/modules";
import { getAllFiches } from "@/lib/mdx";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { getQuiz } from "@/lib/quiz";
import { getAllCourses } from "@/lib/courses";
import { getAllMemos } from "@/lib/memos";
import { getAllCheatsheets } from "@/lib/cheatsheets";

const BASE = "https://sysbase.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Pages statiques principales.
  const staticPaths = [
    "",
    "/flashcards",
    "/fiches",
    "/recherche",
    "/quiz",
    "/exercices",
    "/exercices/subnetting",
    "/exercices/binaire",
    "/exercices/vlsm",
    "/exercices/routage",
    "/exercices/acl",
    "/exercices/meme-reseau",
    "/exercices/chmod",
    "/cours",
    "/memos",
    "/cheatsheets",
    "/blog",
    "/a-propos",
    "/camille",
  ];
  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));

  // Pages modules + quiz (quiz seulement si le module a des questions).
  const moduleEntries: MetadataRoute.Sitemap = MODULES.flatMap((module) => {
    const entries: MetadataRoute.Sitemap = [
      {
        url: `${BASE}/modules/${module.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      },
    ];
    if (getQuiz(module.slug).length > 0) {
      entries.push({
        url: `${BASE}/quiz/${module.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
    return entries;
  });

  // Fiches tuto (lastModified = date du frontmatter).
  const ficheEntries: MetadataRoute.Sitemap = getAllFiches().map((fiche) => ({
    url: `${BASE}${fiche.href}`,
    lastModified: new Date(fiche.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Articles de blog.
  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${BASE}${post.href}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // Pages d'archive par tag du blog.
  const tagEntries: MetadataRoute.Sitemap = getAllTags().map((tag) => ({
    url: `${BASE}/blog/tag/${tag.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  // Fiches Mémos.
  const memoEntries: MetadataRoute.Sitemap = getAllMemos().map((memo) => ({
    url: `${BASE}${memo.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Cheatsheets.
  const cheatsheetEntries: MetadataRoute.Sitemap = getAllCheatsheets().map((s) => ({
    url: `${BASE}${s.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Cours et chapitres.
  const courseEntries: MetadataRoute.Sitemap = getAllCourses().flatMap((c) => [
    { url: `${BASE}${c.href}`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...c.chapters.map((ch) => ({
      url: `${BASE}/cours/${c.slug}/${ch.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]);

  return [
    ...staticEntries,
    ...moduleEntries,
    ...ficheEntries,
    ...postEntries,
    ...tagEntries,
    ...memoEntries,
    ...cheatsheetEntries,
    ...courseEntries,
  ];
}
