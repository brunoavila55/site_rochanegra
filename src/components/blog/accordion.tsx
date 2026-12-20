// Inspirado em React Bits (AccordionGallery), https://reactbits.dev
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Meta } from "./meta";
import { blogPath, type Publication } from "@/types/blog";

// Todos os títulos ficam visíveis; o painel em destaque também mostra o resumo.
export function StoryAccordion({
  posts,
  initial = 0,
}: {
  posts: Publication[];
  initial?: number;
}) {
  const [active, setActive] = useState(initial);
  const others = posts.length - 1;
  // Fração da largura ocupada pelo painel aberto.
  const open = others === 0 ? 1 : others === 1 ? 0.62 : 0.5;
  return (
    <div className="story-accordion">
      <div
        className="story-panels"
        style={
          {
            "--open": open,
            "--closed": others ? (1 - open) / others : 0.5,
            "--grow": others ? (open * others) / (1 - open) : 1,
          } as CSSProperties
        }
      >
        {posts.map((post, i) => (
          <article
            key={post.slug}
            className={"story story-panel" + (i === active ? " open" : "")}
            style={
              {
                "--drift": Math.max(-1.5, Math.min(1.5, active - i)),
              } as CSSProperties
            }
            onPointerEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <Link href={blogPath(post.slug)} prefetch={false}>
              <span className="panel-media">
                <Image
                  src={post.cover}
                  fill
                  alt=""
                  sizes="(max-width:1100px) 92vw, 60vw"
                  quality={85}
                />
              </span>
              <div className="panel-copy">
                <div>
                  <Meta post={post} />
                  <h3>{post.title}</h3>
                </div>
                <div className="panel-more">
                  <p>{post.excerpt}</p>
                  <span className="story-cta">
                    Ler publicação <ArrowRight size={17} strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
