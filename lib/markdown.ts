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
