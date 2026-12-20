import { dateLabel, type Publication } from "@/types/blog";

export function Meta({ post }: { post: Publication }) {
  return (
    <div className="post-meta">
      <span>{post.category}</span>
      <i aria-hidden="true" />
      <time dateTime={post.published}>{dateLabel(post.published)}</time>
    </div>
  );
}
