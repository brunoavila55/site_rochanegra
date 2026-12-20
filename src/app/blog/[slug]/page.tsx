import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import { loja } from "@/content/loja";
import { siteUrl } from "@/lib/url";
import { getPosts, summary } from "@/lib/wordpress";
import { blogPath } from "@/types/blog";
import { Stories } from "@/components/blog/cards";
import { Meta } from "@/components/blog/meta";
import { ArticleBody } from "@/components/blog/body";
import { Share } from "@/components/blog/share";
export const revalidate = 300;
export const dynamicParams = true;
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}
async function findPost(params: Props["params"]) {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) notFound();
  return post;
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await findPost(params);
  const url = blogPath(p.slug);
  return {
    title: p.title,
    description: p.excerpt,
    authors: [{ name: p.author }],
    alternates: {
      canonical: url,
      types: { "application/rss+xml": "/feed.xml" },
    },
    openGraph: {
      url,
      type: "article",
      title: p.title,
      description: p.excerpt,
      siteName: loja.nome,
      locale: "pt_BR",
      publishedTime: p.published + "-03:00",
      modifiedTime: p.updated + "-03:00",
      section: p.category,
      images: [{ url: p.cover, alt: p.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.excerpt,
      images: [p.cover],
    },
  };
}
export default async function Post({ params }: Props) {
  const p = await findPost(params);
  const more = (await getPosts())
    .filter((item) => item.slug !== p.slug)
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 3)
    .map(summary);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.excerpt,
    image: new URL(p.cover, siteUrl).href,
    datePublished: p.published + "-03:00",
    dateModified: p.updated + "-03:00",
    mainEntityOfPage: new URL(blogPath(p.slug), siteUrl).href,
    author: {
      "@type": p.author === loja.nomeCurto ? "Organization" : "Person",
      name: p.author,
    },
    publisher: { "@type": "Organization", name: loja.nome, url: siteUrl.href },
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <article className="post wrap">
        <div className="post-actions">
          <Link href="/blog">
            <ArrowLeft size={17} />
            Voltar ao blog
          </Link>
          <Share />
        </div>
        <header>
          <Meta post={p} />
          <h1>{p.title}</h1>
          <div className="byline">
            <span>Por {p.author}</span>
            <span>
              <Clock3 size={15} /> {p.minutes} min de leitura
            </span>
          </div>
        </header>
        <div className="post-cover">
          <Image
            src={p.cover}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width:1200px) 90vw, 1080px"
            alt={p.alt}
            quality={90}
          />
        </div>
        <ArticleBody html={p.body} cover={p.cover} />
        <div className="post-actions">
          <Link href="/blog">
            <ArrowLeft size={17} />
            Ver todas as publicações
          </Link>
          <Share />
        </div>
      </article>
      <Stories posts={more} title="Leia também" />
    </>
  );
}
