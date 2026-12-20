"use client";
import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Search, X, Rss } from "lucide-react";
import { Story } from "./cards";
import type { Publication } from "@/types/blog";
function normalize(s: string) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
}
const size = 7;
const empty = { term: "", category: "", page: 1 };
export function Archive({ posts }: { posts: Publication[] }) {
  const [filter, setFilter] = useState(empty);
  const list = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const categories = [...new Set(posts.map((p) => p.category))];
  useEffect(() => {
    function read() {
      const query = new URLSearchParams(location.search);
      setFilter({
        term: query.get("busca") || "",
        category: query.get("categoria") || "",
        page: Math.max(1, parseInt(query.get("pagina") || "", 10) || 1),
      });
    }
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  function update(next: typeof filter) {
    const params = new URLSearchParams();
    if (next.category) params.set("categoria", next.category);
    if (next.term) params.set("busca", next.term);
    if (next.page > 1) params.set("pagina", String(next.page));
    const url = "/blog" + (params.size ? "?" + params.toString() : "");
    window.history.replaceState(null, "", url);
    setFilter(next);
  }
  const term = normalize(filter.term.trim());
  const matches = posts.filter(
    (p) =>
      (!filter.category || p.category === filter.category) &&
      normalize(
        [
          p.title,
          p.excerpt,
          p.category,
          p.author,
          p.published.slice(0, 4),
        ].join(" "),
      ).includes(term),
  );
  const pages = Math.ceil(matches.length / size),
    page = Math.min(filter.page, pages || 1);
  const [first, ...rest] = matches.slice((page - 1) * size, page * size);
  function navigate(n: number) {
    update({ ...filter, page: n });
    list.current?.scrollIntoView({ block: "start" });
    list.current?.focus({ preventScroll: true });
  }
  return (
    <div className="archive wrap" ref={list} tabIndex={-1}>
      <div className="filter-bar">
        <div role="group" className="topics" aria-label="Filtrar por categoria">
          {["", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={filter.category === c}
              onClick={() => update({ ...filter, category: c, page: 1 })}
            >
              {c || "Todas"}
            </button>
          ))}
        </div>
        <div role="search" className="blog-search">
          <Search size={19} strokeWidth={1.5} aria-hidden />
          <input
            ref={input}
            aria-label="Buscar publicações"
            placeholder="Buscar publicações"
            value={filter.term}
            maxLength={160}
            onChange={(e) =>
              update({ ...filter, term: e.target.value, page: 1 })
            }
          />
          {filter.term && (
            <button
              aria-label="Limpar busca"
              onClick={() => {
                update({ ...filter, term: "", page: 1 });
                input.current?.focus();
              }}
            >
              <X size={17} />
            </button>
          )}
        </div>
      </div>
      <span role="status" className="sr-only">
        {matches.length} {matches.length === 1 ? "publicação" : "publicações"}.
        Página {page}.
      </span>
      {first ? (
        <div className="results" key={first.slug}>
          <Story post={first} featured heading="h2" />
          <div className="story-grid">
            {rest.map((post) => (
              <Story key={post.slug} post={post} heading="h2" />
            ))}
          </div>
        </div>
      ) : (
        <div className="no-posts">
          <h2>Nenhuma publicação encontrada</h2>
          {!!posts.length && (
            <button className="inline-link" onClick={() => update(empty)}>
              Limpar filtros <X size={16} />
            </button>
          )}
        </div>
      )}
      <div className="archive-end">
        {pages > 1 && (
          <nav aria-label="Páginas do blog" className="pages">
            <button
              disabled={page === 1}
              aria-label="Página anterior"
              onClick={() => navigate(page - 1)}
            >
              <ChevronLeft size={18} />
            </button>
            {Array.from(
              { length: Math.min(pages, 5) },
              (_, i) => Math.max(1, Math.min(page - 2, pages - 4)) + i,
            ).map((n) => (
              <button
                key={n}
                aria-label={"Página " + n}
                aria-current={page === n ? "page" : undefined}
                onClick={() => navigate(n)}
              >
                {n}
              </button>
            ))}
            <button
              disabled={page === pages}
              aria-label="Próxima página"
              onClick={() => navigate(page + 1)}
            >
              <ChevronRight size={18} />
            </button>
          </nav>
        )}
        <a href="/feed.xml" className="rss">
          <Rss size={15} /> Feed RSS
        </a>
      </div>
    </div>
  );
}
