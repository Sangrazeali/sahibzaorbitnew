import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, posts } from "@/content/insights";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { BlueprintGrid } from "@/components/motion/BlueprintGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { PostCard } from "@/components/cards/PostCard";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/insights/${slug}`,
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <JsonLd data={articleJsonLd(post)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: post.title, path: `/insights/${slug}` },
        ])}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line pb-12 pt-32 sm:pt-44">
        <BlueprintGrid />
        <Container size="narrow" className="relative">
          <Reveal>
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
            >
              <ArrowLeft size={16} /> All insights
            </Link>
          </Reveal>
          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
            <span className="rounded-full bg-accent/10 px-3 py-1 text-accent-ink">
              {post.category}
            </span>
            <span>{formatDate(post.date)}</span>
            <span aria-hidden>·</span>
            <span>{post.readTime} min read</span>
          </div>
          <RevealText
            as="h1"
            className="mt-5 font-display text-display font-semibold tracking-tight text-ink"
          >
            {post.title}
          </RevealText>
        </Container>
      </section>

      {/* Body */}
      <Section spacing="lg">
        <Container size="narrow">
          <article className="space-y-6">
            <p className="text-lead font-medium leading-relaxed text-ink">
              {post.excerpt}
            </p>
            {post.content.map((para, i) => (
              <Reveal key={i}>
                <p className="text-lg leading-relaxed text-ink-muted">{para}</p>
              </Reveal>
            ))}
            <p className="border-t border-line pt-6 font-mono text-sm text-ink-muted">
              — {post.author}
            </p>
          </article>
        </Container>
      </Section>

      {/* Related */}
      <Section spacing="lg" tone="deep">
        <Container>
          <SectionHeading eyebrow="// Keep reading" title="More from the studio." />
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                <PostCard post={p} className="h-full" />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CTABand />
    </>
  );
}
