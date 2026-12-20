import { createElement, Fragment, type ReactNode } from "react";
import Image from "next/image";
import { parseDocument } from "htmlparser2";
import { isTag, isText, type AnyNode } from "domhandler";
import { mediaUrl } from "@/lib/wordpress";

const allowed = new Set([
  "p",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "strong",
  "b",
  "em",
  "i",
  "mark",
  "del",
  "u",
  "sup",
  "sub",
  "ul",
  "ol",
  "li",
  "blockquote",
  "cite",
  "figure",
  "figcaption",
  "pre",
  "code",
  "table",
  "thead",
  "tbody",
  "th",
  "td",
  "tr",
  "details",
  "summary",
  "hr",
  "br",
]);
function safeHref(src: string) {
  try {
    const u = new URL(src, "https://www.rochanegra.com.br");
    if (!["http:", "https:", "mailto:", "tel:"].includes(u.protocol)) return;
    if (u.hostname === "rochanegra.lifedns.com.br") return;
    return u.href;
  } catch {
    return;
  }
}
// Only recreate known elements. Never spread attributes or inject HTML from the CMS.
export function ArticleBody({ html, cover }: { html: string; cover: string }) {
  function render(node: AnyNode, key: number): ReactNode {
    if (isText(node)) return node.data;
    if (
      !isTag(node) ||
      ["script", "style", "form", "object", "svg", "template"].includes(
        node.name,
      )
    )
      return null;
    const { name, attribs } = node;
    if (name === "img") {
      const src = mediaUrl(attribs.src);
      if (!src || src === cover || src.endsWith("/fachada-rocha-negra.gif"))
        return null;
      return (
        <a
          key={key}
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            "Ampliar imagem" + (attribs.alt ? " — " + attribs.alt : "")
          }
        >
          <Image
            src={src}
            alt={attribs.alt || ""}
            width={1200}
            height={800}
            sizes="(max-width:800px) 90vw, 760px"
          />
        </a>
      );
    }
    if (name === "iframe") {
      const id = attribs.src?.match(
        /^https:\/\/(?:www\.)?youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/,
      )?.[1];
      return id ? (
        <a key={key} href={"https://www.youtube.com/watch?v=" + id}>
          Assistir ao vídeo no YouTube
        </a>
      ) : null;
    }
    const children = node.children.map(render);
    if (
      name === "a" &&
      attribs.href &&
      !node.children.some((child) => isTag(child) && child.name === "img")
    ) {
      const href = safeHref(attribs.href);
      if (href)
        return (
          <a key={key} href={href} rel="noopener noreferrer">
            {children}
          </a>
        );
    }
    if (name === "br" || name === "hr") return createElement(name, { key });
    if (name === "h1" || allowed.has(name))
      return createElement(name === "h1" ? "h2" : name, { key }, children);
    return <Fragment key={key}>{children}</Fragment>;
  }
  return (
    <div className="article-body">
      {parseDocument(html).children.map(render)}
    </div>
  );
}
