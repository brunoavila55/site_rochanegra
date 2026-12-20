import { getPosts } from "@/lib/wordpress";
import { siteUrl } from "@/lib/url";
import { loja } from "@/content/loja";
import { blogPath } from "@/types/blog";
import { escapeText } from "entities";
export const dynamic = "force-static";
export const revalidate = 300;
export async function GET() {
  const posts = await getPosts();
  const entries = posts.slice(0, 30).map((post) => {
    const url = escapeText(new URL(blogPath(post.slug), siteUrl).href);
    return (
      "<item><title>" +
      escapeText(post.title) +
      "</title><link>" +
      url +
      "</link><guid>" +
      url +
      "</guid><pubDate>" +
      new Date(post.published + "-03:00").toUTCString() +
      "</pubDate><category>" +
      escapeText(post.category) +
      "</category><description>" +
      escapeText(post.excerpt) +
      "</description></item>"
    );
  });
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog da ' +
    escapeText(loja.nome) +
    "</title><link>" +
    escapeText(new URL("/blog", siteUrl).href) +
    "</link><description>Últimas publicações da Rocha Negra</description><language>pt-BR</language>" +
    entries.join("") +
    "</channel></rss>";
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
