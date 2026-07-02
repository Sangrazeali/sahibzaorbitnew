import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Post } from "@/types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function PostCard({ post, className }: { post: Post; className?: string }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      data-cursor
      data-cursor-label="Read"
      className={cn(
        "group flex flex-col rounded-card border border-line bg-surface p-6 shadow-card transition-[transform,box-shadow] duration-500 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0 sm:p-7",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center rounded-full bg-accent/10 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-accent-ink">
          {post.category}
        </span>
        <ArrowUpRight
          size={18}
          className="text-ink-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </div>
      <h3 className="mt-5 font-display text-h3 font-semibold tracking-tight text-ink">
        {post.title}
      </h3>
      <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">
        {post.excerpt}
      </p>
      <div className="mt-6 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted">
        <span>{formatDate(post.date)}</span>
        <span aria-hidden>·</span>
        <span>{post.readTime} min read</span>
      </div>
    </Link>
  );
}
