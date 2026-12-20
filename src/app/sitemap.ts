import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/url";
import { getPosts } from "@/lib/wordpress";
import { blogPath } from "@/types/blog";
import { distincoes } from "@/content/distincoes";
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    ...[
      "/",
      "/privacidade",
      "/blog",
      ...distincoes.map((d) => "/distincao/" + d.slug),
    ].map((path) => ({
      url: new URL(path, siteUrl).href,
    })),
    ...posts.map((p) => ({
      url: new URL(blogPath(p.slug), siteUrl).href,
      lastModified: p.updated + "-03:00",
    })),
  ];
}
