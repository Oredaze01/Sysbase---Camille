import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";

/**
 * Convertit du markdown (CommonMark + GFM) en HTML, avec coloration Shiki.
 *
 * Contrairement au pipeline MDX, le markdown est traité littéralement : les
 * caractères `<`, `{`, etc. dans le texte ne sont pas interprétés comme du JSX.
 * Idéal pour du contenu rédigé à la main (fiches Mémos, cheatsheets).
 *
 * Le contenu provient uniquement du dépôt (fiches de l'auteur), il est donc
 * fiable : pas de sanitisation nécessaire.
 */
export async function renderMarkdown(markdown: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeShiki, { theme: "github-dark" })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

/** Une entrée du sommaire : identifiant d'ancre, texte, profondeur (2 ou 3). */
export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

/** Concatène récursivement le texte d'un nœud hast. */
function hastText(node: any): string {
  if (node.type === "text") return node.value as string;
  if (Array.isArray(node.children)) return node.children.map(hastText).join("");
  return "";
}

/** Parcourt récursivement l'arbre hast en appelant `cb` sur chaque nœud. */
function walk(node: any, cb: (n: any) => void): void {
  if (!Array.isArray(node.children)) return;
  for (const child of node.children) {
    cb(child);
    walk(child, cb);
  }
}

/**
 * Comme `renderMarkdown`, mais renvoie aussi le sommaire des titres `##`/`###`
 * (avec leurs ancres), pour afficher un menu en haut d'une cheatsheet.
 */
export async function renderMarkdownWithToc(
  markdown: string,
): Promise<{ html: string; toc: TocItem[] }> {
  const toc: TocItem[] = [];

  const collectToc = () => (tree: any) => {
    walk(tree, (node) => {
      if (
        node.type === "element" &&
        (node.tagName === "h2" || node.tagName === "h3") &&
        node.properties?.id
      ) {
        toc.push({
          id: String(node.properties.id),
          text: hastText(node).trim(),
          depth: node.tagName === "h2" ? 2 : 3,
        });
      }
    });
  };

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(collectToc)
    .use(rehypeShiki, { theme: "github-dark" })
    .use(rehypeStringify)
    .process(markdown);

  return { html: String(file), toc };
}
