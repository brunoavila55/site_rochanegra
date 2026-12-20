import { cache } from "react";
import { parseDocument } from "htmlparser2";
import { textContent } from "domutils";
import { decodeHTML } from "entities";
import { z } from "zod";
import { loja } from "@/content/loja";
import { temas } from "@/content/blog/categorias";
import { titulos, ajustarTexto } from "@/content/blog/ajustes";
import media from "@/content/blog/imagens.json" with { type: "json" };
import archive from "@/content/blog/acervo.json" with { type: "json" };
import type { Article, Publication } from "@/types/blog";

const origin = "https://cms.rochanegra.com.br";
const mediaMap: Record<string, string> = media;
const rendered = z.object({
  rendered: z.string(),
  protected: z.boolean().optional(),
});
const apiPost = z.object({
  id: z.number(),
  slug: z.string().min(1),
  date: z.string(),
  modified: z.string(),
  status: z.string().optional(),
  title: rendered,
  excerpt: rendered,
  content: rendered,
  _embedded: z
    .object({
      author: z.array(z.object({ name: z.string().optional() })).optional(),
      "wp:featuredmedia": z
        .array(
          z.object({
            source_url: z.string().optional(),
            alt_text: z.string().optional(),
          }),
        )
        .optional(),
      "wp:term": z
        .array(
          z.array(
            z.object({
              taxonomy: z.string().optional(),
              name: z.string().optional(),
              slug: z.string().optional(),
            }),
          ),
        )
        .optional(),
    })
    .optional(),
});
function plain(value: string) {
  return textContent(parseDocument(value)).replace(/\s+/g, " ").trim();
}
export function mediaUrl(value: string | undefined) {
  if (!value) return;
  try {
    const url = new URL(value, origin);
    if (url.protocol === "http:") url.protocol = "https:";
    if (
      url.origin !== origin ||
      url.username ||
      url.password ||
      !url.pathname.startsWith("/wp-content/uploads/") ||
      !/\.(jpe?g|png|avif|webp|gif)$/i.test(url.pathname)
    )
      return;
    const src = origin + url.pathname;
    return mediaMap[src.replace(/-\d+x\d+(\.\w+)$/, "$1")] ?? src;
  } catch {
    return;
  }
}
export function parsePosts(data: unknown): Article[] {
  return z
    .array(apiPost)
    .parse(data)
    .filter(
      (p) =>
        (!p.status || p.status === "publish") &&
        !p.content.protected &&
        !p.excerpt.protected,
    )
    .map((p) => {
      const embedded = p._embedded,
        author = embedded?.author?.[0]?.name;
      const term = embedded?.["wp:term"]
        ?.flat()
        .find(
          (t) =>
            t.taxonomy === "category" &&
            t.name &&
            !["sem-categoria", "uncategorized"].includes(t.slug ?? ""),
        );
      const category = term?.name
        ? decodeHTML(term.name)
        : (Object.keys(temas).find((t) => temas[t].includes(p.id)) ??
          "Notícias");
      const featured = embedded?.["wp:featuredmedia"]?.[0];
      const slug = decodeURIComponent(p.slug);
      const title =
        titulos[slug] ??
        (ajustarTexto(plain(p.title.rendered)) || "Publicação da Rocha Negra");
      const body = ajustarTexto(p.content.rendered),
        text = plain(body);
      const firstImage = body.match(/<img\b[^>]*?\ssrc=["']([^"']+)["']/i)?.[1];
      const featuredUrl = mediaUrl(featured?.source_url);
      const cover = featuredUrl?.endsWith("/fachada-rocha-negra.gif")
        ? "/images/encontro.webp"
        : featuredUrl || mediaUrl(firstImage) || "/images/arquivo.webp";
      return {
        slug,
        category,
        title,
        author:
          !author || author === "Admin" ? loja.nomeCurto : decodeHTML(author),
        published: p.date,
        updated: p.modified,
        body,
        excerpt:
          ajustarTexto(plain(p.excerpt.rendered)).replace(/\s*\[…\]$/, "…") ||
          text.split(" ").slice(0, 28).join(" "),
        minutes: Math.max(1, Math.ceil(text.split(/\s+/).length / 200)),
        cover,
        alt: featured?.alt_text || title,
      };
    });
}
export function summary(post: Article): Publication {
  const {
    slug,
    title,
    excerpt,
    author,
    category,
    published,
    updated,
    cover,
    alt,
    minutes,
  } = post;
  return {
    slug,
    title,
    excerpt,
    author,
    category,
    published,
    updated,
    cover,
    alt,
    minutes,
  };
}

export async function readWordPress(): Promise<Article[]> {
  const posts = new Map<string, Article>();
  let pages = 1;
  for (let page = 1; page <= pages; page++) {
    const url = new URL("/wp-json/wp/v2/posts", origin);
    url.search = new URLSearchParams({
      status: "publish",
      per_page: "100",
      page: String(page),
      _embed: "wp:featuredmedia,wp:term,author",
      _fields:
        "id,title,date,slug,modified,status,excerpt,content,_links,_embedded",
    }).toString();
    const res = await fetch(url, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) throw new Error("WordPress HTTP " + res.status);
    if (page === 1) pages = Number(res.headers.get("X-WP-TotalPages")) || 1;
    for (const post of parsePosts(await res.json())) posts.set(post.slug, post);
  }
  return [...posts.values()].sort((a, b) =>
    b.published.localeCompare(a.published),
  );
}
export const getPosts = cache(async () => {
  try {
    return await readWordPress();
  } catch (e) {
    console.warn(
      "Falha na leitura do WordPress",
      e instanceof Error ? e.message : "resposta inválida",
    );
    if (process.env.BLOG_FALLBACK === "false") throw e;
    return parsePosts(archive);
  }
});
