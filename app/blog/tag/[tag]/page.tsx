import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllTags, getPostsByTag, getTagLabel } from "@/lib/blog";
import { PostCard } from "@/components/PostCard";

interface TagPageProps {
  params: Promise<{ tag: string }>;
}

/** Prégénère une page par tag au build. */
export function generateStaticParams() {
  return getAllTags().map((t) => ({ tag: t.slug }));
}

/** Métadonnées SEO propres à chaque thème. */
export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const label = getTagLabel(tag);
  if (!label) return {};
  return {
    title: `Articles « ${label} »`,
    description: `Tous les articles du blog sur le thème « ${label} ».`,
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const label = getTagLabel(tag);
  if (!label) notFound();

  const posts = getPostsByTag(tag);

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/blog"
        className="mb-4 inline-flex items-center gap-1.5 text-xs text-muted transition hover:text-text"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Blog
      </Link>

      <header className="mb-6">
        <h1 className="text-base font-medium">
          Articles <span className="text-primary">#{label}</span>
        </h1>
        <p className="mt-1 text-sm text-muted">
          {posts.length} article{posts.length > 1 ? "s" : ""} sur ce thème.
        </p>
      </header>

      <ul className="space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}
