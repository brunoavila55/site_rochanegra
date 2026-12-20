import Image from "next/image";
import type { Metadata } from "next";
import { Archive } from "@/components/blog/archive";
import { getPosts, summary } from "@/lib/wordpress";
import { loja } from "@/content/loja";
const title = "Blog da Loja";
const description =
  "Notícias, acontecimentos e memórias da Loja Simbólica Rocha Negra Nº 1 de São Gabriel.";
export const revalidate = 300;
export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/feed.xml" },
  },
  openGraph: {
    title: title + " | " + loja.nomeCurto,
    description,
    locale: "pt_BR",
    siteName: loja.nome,
    type: "website",
    url: "/blog",
    images: ["/images/instrumentos.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/instrumentos.webp"],
  },
};
export default async function Blog() {
  const posts = (await getPosts()).map(summary);
  return (
    <>
      <header className="journal-banner">
        <Image
          src="/images/instrumentos.webp"
          alt=""
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width:760px) 100vw, 70vw"
          quality={85}
        />
        <div className="wrap">
          <span className="kicker">{loja.nomeCurto}</span>
          <h1>{title}</h1>
          <p>Notícias, histórias e memórias da nossa fraternidade.</p>
        </div>
      </header>
      <Archive posts={posts} />
    </>
  );
}
