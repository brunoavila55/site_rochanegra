import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Meta } from "./meta";
import { StoryAccordion } from "./accordion";
import { blogPath, type Publication } from "@/types/blog";

export function Story({
  post,
  featured = false,
  heading = "h3",
}: {
  post: Publication;
  featured?: boolean;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <article className={featured ? "story featured" : "story"}>
      <Link href={blogPath(post.slug)} prefetch={false}>
        <div className="story-image">
          <Image
            src={post.cover}
            fill
            alt=""
            sizes={
              featured
                ? "(max-width:760px) 92vw, 49vw"
                : "(max-width:680px) 90vw, (max-width:970px) 44vw, 29vw"
            }
            quality={85}
          />
        </div>
        <div className="story-copy">
          <Meta post={post} />
          <Heading>{post.title}</Heading>
          {featured && <p>{post.excerpt}</p>}
          <span className="story-cta">
            Ler publicação <ArrowRight size={17} strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </article>
  );
}
export function Stories({
  posts,
  title = "Últimas publicações",
  home = false,
}: {
  posts: Publication[];
  title?: string;
  home?: boolean;
}) {
  if (!posts.length) return null;
  const rows = Array.from({ length: Math.ceil(posts.length / 3) }, (_, i) =>
    posts.slice(i * 3, i * 3 + 3),
  );
  return (
    <section className="stories" id={home ? "blog" : undefined}>
      <div className="wrap">
        <div className="stories-heading" data-reveal="">
          <div>
            <span className="kicker">Blog da Loja</span>
            <h2>{title}</h2>
          </div>
          <Link className="inline-link" href="/blog">
            Ver todas <ArrowRight size={18} />
          </Link>
        </div>
        <div className={"story-rows" + (rows.length > 1 ? " compact" : "")}>
          {rows.map((row, i) => (
            // O destaque alterna de lado a cada linha.
            <StoryAccordion
              key={row[0].slug}
              posts={row}
              initial={i % 2 ? row.length - 1 : 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
