"use client";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { marcos } from "@/content/estudo";
const ilustracoes = new Set(["arquivo", "londres", "instrumentos"]);
export function History() {
  const [current, set] = useState(0);
  const [ano, title, description, image, source] = marcos[current];
  return (
    <section id="historia" className="chapter history">
      <div className="wrap">
        <div className="heading" data-reveal="">
          <span className="kicker">1873 até hoje</span>
          <h2>Nossa história</h2>
        </div>
        <div className="dates" role="group" aria-label="Escolha um ano">
          {marcos.map(([date], i) => (
            <button
              key={date}
              onClick={() => set(i)}
              aria-pressed={i === current}
            >
              {date}
            </button>
          ))}
        </div>
        <div className="history-content" aria-live="polite" aria-atomic="true">
          <figure key={image} className="frame transition-image">
            <Image
              src={"/images/" + image + ".webp"}
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 46vw"
              quality={90}
            />
            <figcaption>
              {ilustracoes.has(image)
                ? "Representação artística"
                : "Acervo da Loja"}
            </figcaption>
          </figure>
          <div className="copy" key={ano}>
            <span className="year">{ano}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <a
              className="inline-link"
              href={source}
              target="_blank"
              rel="noopener noreferrer"
            >
              Consultar fonte <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
