export type Publication = {
  slug: string;
  title: string;
  excerpt: string;
  published: string;
  updated: string;
  author: string;
  category: string;
  cover: string;
  alt: string;
  minutes: number;
};
export type Article = Publication & { body: string };
export function dateLabel(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date.slice(0, 10) + "T12:00:00Z"));
}
export function blogPath(slug: string) {
  return "/blog/" + encodeURIComponent(slug);
}
