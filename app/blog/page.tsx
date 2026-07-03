import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { PostCard } from "@/components/PostCard";

export const metadata = {
  title: "Blog",
  description:
    "Méthodes, astuces et fiches pratiques pour réviser les certifications IT (TSSR et plus).",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="mx-auto max-w-3xl">
      <header className="mb-6">
        <h1 className="text-base font-medium">Blog</h1>
        <p className="mt-1 text-sm text-muted">
          Méthodes, astuces et approfondissements pour tes révisions.
        </p>
      </header>

      {tags.length > 0 && (
        <nav aria-label="Explorer par thème" className="mb-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag.slug}
              href={`/blog/tag/${tag.slug}`}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted transition hover:border-primary-mid/50 hover:text-primary"
            >
              #{tag.tag}
              <span className="text-[10px] text-muted/70">{tag.count}</span>
            </Link>
          ))}
        </nav>
      )}

      {posts.length === 0 ? (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-muted">
          Aucun article pour l&apos;instant.
        </p>
      ) : (
        <ul className="space-y-3">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
