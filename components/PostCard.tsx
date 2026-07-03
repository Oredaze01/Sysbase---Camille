import Link from "next/link";
import { CalendarDays, ArrowRight } from "lucide-react";
import { tagToSlug, type PostMeta } from "@/lib/blog";

/** Carte d'article réutilisée sur /blog et les pages d'archive par tag. */
export function PostCard({ post }: { post: PostMeta }) {
  const date = new Date(post.date).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="rounded-xl border border-border bg-card p-5 transition hover:border-primary-mid/50">
      <span className="inline-flex items-center gap-1.5 text-xs text-muted">
        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
        {date}
      </span>
      <h2 className="mt-1.5 text-lg font-medium text-text">
        <Link href={post.href} className="transition hover:text-primary">
          {post.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-muted">{post.description}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog/tag/${tagToSlug(tag)}`}
            className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-muted transition hover:bg-primary/15 hover:text-primary"
          >
            #{tag}
          </Link>
        ))}
        <Link
          href={post.href}
          className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          Lire
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
