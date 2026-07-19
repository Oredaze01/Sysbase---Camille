import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Racine des cheatsheets. */
const CHEATSHEETS_DIR = path.join(process.cwd(), "content/cheatsheets");

/** Frontmatter attendu en tête de chaque cheatsheet. */
export interface CheatsheetFrontmatter {
  title: string;
  description?: string;
  /** Regroupe les cheatsheets dans le sommaire (ex. « Linux », « Réseau »). */
  category?: string;
}

/** Métadonnées d'une cheatsheet (frontmatter + localisation + nb de sections). */
export interface CheatsheetMeta extends CheatsheetFrontmatter {
  slug: string;
  href: string;
  sections: number;
}

/** Cheatsheet complète : métadonnées + contenu markdown. */
export interface Cheatsheet extends CheatsheetMeta {
  content: string;
}

function listFiles(): string[] {
  if (!fs.existsSync(CHEATSHEETS_DIR)) return [];
  return fs
    .readdirSync(CHEATSHEETS_DIR)
    .filter((file) => file.endsWith(".md") && file !== "README.md");
}

/** Déduit le titre (frontmatter ou premier « # H1 ») et le nombre de sections. */
function parse(file: string): Cheatsheet {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(CHEATSHEETS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const fm = data as CheatsheetFrontmatter;

  const h1 = content.match(/^#\s+(.+)$/m);
  const title = fm.title ?? (h1 ? h1[1]!.trim() : slug);
  const sections = (content.match(/^##\s+/gm) ?? []).length;

  return {
    title,
    description: fm.description,
    category: fm.category,
    slug,
    href: `/cheatsheets/${slug}`,
    sections,
    content,
  };
}

/** Toutes les cheatsheets, triées par titre. */
export function getAllCheatsheets(): CheatsheetMeta[] {
  return listFiles()
    .map((file) => {
      const { content: _content, ...meta } = parse(file);
      return meta;
    })
    .sort((a, b) => a.title.localeCompare(b.title, "fr"));
}

/** Une cheatsheet par slug, ou `null`. */
export function getCheatsheet(slug: string): Cheatsheet | null {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(CHEATSHEETS_DIR, file))) return null;
  return parse(file);
}
