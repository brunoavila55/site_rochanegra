import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { dateLabel, blogPath, type Publication } from "@/types/blog";

export function Meta({ post }: { post: Publication }) {
  return (
    <div className="post-meta">
      <span>{post.category}</span>
      <i aria-hidden="true" />
      <time dateTime={post.published}>{dateLabel(post.published)}</time>
    </div>
  );
}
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
        <div className="story-grid">
          {posts.map((p) => (
            <Story key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
