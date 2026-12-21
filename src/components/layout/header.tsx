"use client";
import { Fragment, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { LogIn, Menu } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { loja, mostrarGaleria, navegacao } from "@/content/loja";
import { distincoes } from "@/content/distincoes";
import { Brand } from "./brand";

// `blog` marca as páginas fora da inicial (blog e distinções).
export function Header({ blog = false }: { blog?: boolean }) {
  const pathname = usePathname();
  const [active, setActive] = useState(
    pathname.startsWith("/blog") ? "blog" : blog ? "" : "inicio",
  );
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (blog) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id]"),
    ).filter((el) => navegacao.some(([id]) => el.id === id));
    function update() {
      setScrolled(scrollY > 32);
      setActive(
        sections
          .filter((s) => s.getBoundingClientRect().top < innerHeight * 0.36)
          .pop()?.id ?? "inicio",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [blog]);
  const distinctionLinks = distincoes.map(({ slug, nome }) => {
    const href = "/distincao/" + slug;
    return (
      <a
        key={slug}
        href={href}
        aria-current={pathname === href ? "page" : undefined}
      >
        {nome}
      </a>
    );
  });
  const sectionLinks = navegacao.map(([id, name]) => (
    <a
      key={id}
      href={id === "blog" ? "/blog" : (blog ? "/#" : "#") + id}
      aria-current={active === id ? (blog ? "page" : "location") : undefined}
    >
      {name}
    </a>
  ));
  return (
    <header className={scrolled || blog ? "mast scrolled" : "mast"}>
      <Brand blog={blog} logoOnly />
      <nav className="desktop" aria-label="Distinções da Loja">
        {distinctionLinks.map((link, i) => (
          <Fragment key={link.key}>
            {i > 0 && (
              <span className="separator" aria-hidden="true">
                .:.
              </span>
            )}
            {link}
          </Fragment>
        ))}
      </nav>
      <div className="mast-actions">
        <a
          className="login"
          href={loja.cmsLogin}
          rel="nofollow"
          aria-label="Entrar no painel do site"
        >
          <LogIn size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Entrar</span>
        </a>
        <Dialog>
          <DialogTrigger className="mobile-open" aria-label="Abrir menu">
            <Menu size={27} strokeWidth={1.4} />
          </DialogTrigger>
          <DialogContent
            className="mobile-nav"
            onCloseAutoFocus={(e) => {
              if (location.hash) e.preventDefault();
            }}
          >
            <DialogTitle className="kicker">Navegação</DialogTitle>
            <nav aria-label="Menu móvel">
              {[
                ...sectionLinks,
                ...(mostrarGaleria
                  ? [
                      <a href={blog ? "/#galeria" : "#galeria"} key="galeria">
                        Galeria
                      </a>,
                    ]
                  : []),
              ].map((link) => (
                <DialogClose key={link.key} asChild>
                  {link}
                </DialogClose>
              ))}
            </nav>
            <span className="kicker mobile-group">Distinções</span>
            <nav
              aria-label="Distinções da Loja"
              className="mobile-distinctions"
            >
              {distinctionLinks.map((link) => (
                <DialogClose key={link.key} asChild>
                  {link}
                </DialogClose>
              ))}
            </nav>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
