import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { distincoes, findDistincao } from "@/content/distincoes";
import { loja } from "@/content/loja";
import { blogPath } from "@/types/blog";
import { Ornament } from "@/components/ui/geometry";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return distincoes.map(({ slug }) => ({ slug }));
}

async function find(params: Props["params"]) {
  const { slug } = await params;
  const d = findDistincao(slug);
  if (!d) notFound();
  return d;
}

const imagePath = (arquivo: string) => `/images/distincoes/${arquivo}.webp`;
const hasImage = (arquivo: string) =>
  existsSync(join(process.cwd(), "public", imagePath(arquivo)));
async function withSize<T extends { arquivo: string }>(img: T) {
  const meta = await sharp(
    join(process.cwd(), "public", imagePath(img.arquivo)),
  ).metadata();
  return { ...img, width: meta.width ?? 1200, height: meta.height ?? 800 };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = await find(params);
  const title = d.nome;
  const url = `/distincao/${d.slug}`;
  const cover = d.imagens.find((i) => hasImage(i.arquivo));
  return {
    title,
    description: d.resumo,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description: d.resumo,
      siteName: loja.nome,
      locale: "pt_BR",
      images: cover ? [{ url: imagePath(cover.arquivo), alt: cover.alt }] : [],
    },
  };
}

export default async function Page({ params }: Props) {
  const d = await find(params);
  const i = distincoes.indexOf(d);
  const prev = distincoes[i - 1];
  const next = distincoes[i + 1];
  const imagens = await Promise.all(
    d.imagens.filter((img) => hasImage(img.arquivo)).map(withSize),
  );
  return (
    <article className="distinction wrap">
      <header>
        <span className="kicker">Rocha Negra, a</span>
        <h1>{d.nome}</h1>
        <Ornament />
        <p className="lead">{d.resumo}</p>
      </header>
      <div className="distinction-body">
        {d.paragrafos.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {d.lista && (
          <ul>
            {d.lista.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
        {d.fecho?.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      {imagens.map((img, n) => (
        <figure key={img.arquivo} className="distinction-figure">
          <div
            className="distinction-photo"
            // Folga para os filetes (24px) e a margem do passe-partout (40px).
            style={{
              maxWidth: img.width + 24 + (d.moldura === "passe" ? 40 : 0),
            }}
          >
            <div className={`frame moldura moldura-${d.moldura}`}>
              <Image
                src={imagePath(img.arquivo)}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width:900px) 92vw, 860px"
                quality={85}
                loading={n === 0 ? "eager" : undefined}
              />
            </div>
          </div>
          <figcaption>{img.legenda}</figcaption>
        </figure>
      ))}
      {d.leiaMais && (
        <aside className="distinction-more">
          <span className="kicker">Leia no blog</span>
          {d.leiaMais.map((l) => (
            <Link key={l.slug} href={blogPath(l.slug)} className="inline-link">
              {l.titulo} <ArrowUpRight size={16} />
            </Link>
          ))}
        </aside>
      )}
      <nav className="distinction-pager" aria-label="Distinções">
        {prev ? (
          <Link href={`/distincao/${prev.slug}`}>
            <ArrowLeft size={17} /> {prev.nome}
          </Link>
        ) : (
          <span />
        )}
        <Link href="/">Início</Link>
        {next ? (
          <Link href={`/distincao/${next.slug}`}>
            {next.nome} <ArrowRight size={17} />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
