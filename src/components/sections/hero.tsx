"use client";
import Image from "next/image";
import { useRef } from "react";
import { useInView } from "motion/react";
import { ChevronsDown } from "lucide-react";
import { GradientText } from "@/components/animations/gradient-text";
import { Sound } from "@/components/animations/sound";
import { Ornament } from "@/components/ui/geometry";
import { loja } from "@/content/loja";

// Dourados do site, do marfim ao ouro envelhecido.
const gold = ["#fff2cd", "#f2d58b", "#d3a55a", "#f6d794"];
const dust = Array.from({ length: 70 }, (_, i) => ({
  left: ((i * 43.27) % 100) + "%",
  top: 10 + ((i * 17.37) % 84) + "%",
  animationDelay: -i * 0.8 + "s",
  animationDuration: 6 + (i % 11) + "s",
  scale: 0.5 + (i % 6) * 0.2,
}));
// Pontos de luz que orbitam o brasão.
const sparks = Array.from({ length: 12 }, (_, i) => ({
  transform: `rotate(${i * 30}deg)`,
  animationDelay: -i * 0.45 + "s",
}));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const active = useInView(ref, { initial: true });
  return (
    <section
      id="inicio"
      ref={ref}
      className={"hero" + (active ? "" : " paused")}
      aria-labelledby="titulo"
    >
      <div className="camera" aria-hidden="true">
        <picture className="scene">
          <source
            media="(max-aspect-ratio: 4/5)"
            srcSet="/images/fachada-noite-mobile.webp"
          />
          <Image
            src="/images/fachada-noite.webp"
            unoptimized
            fill
            alt=""
            loading="eager"
            fetchPriority="high"
          />
        </picture>
      </div>
      <div className="atmosphere" />
      <div className="dust" aria-hidden="true">
        {dust.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      <div className="hero-copy">
        <div className="crest" aria-hidden="true">
          <div className="crest-rays" />
          <div className="crest-halo" />
          <svg className="crest-ring" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="97" />
            <circle cx="100" cy="100" r="92" strokeDasharray="0.6 3.2" />
            <circle cx="100" cy="100" r="88" />
          </svg>
          <svg className="crest-ring outer" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="98" strokeDasharray="14 6 2 6" />
          </svg>
          <div className="crest-sparks">
            {sparks.map((style, i) => (
              <i key={i} style={style}>
                <b />
              </i>
            ))}
          </div>
          <div className="crest-logo">
            <Image
              src={loja.logo}
              alt=""
              width={400}
              height={400}
              loading="eager"
              fetchPriority="high"
              unoptimized
            />
            <span className="crest-shine" />
          </div>
        </div>
        <h1 id="titulo">
          <span className="inscription">
            <GradientText colors={gold} animationSpeed={9} angle={100}>
              {loja.tratamento}
            </GradientText>{" "}
            <strong>
              <GradientText colors={gold} animationSpeed={9} angle={100}>
                {loja.nomeCurto}
              </GradientText>
            </strong>
          </span>
        </h1>
        <Ornament />
      </div>
      <div className="hero-base">
        <Sound />
        <a
          aria-label="Role para explorar"
          className="scroll-hint"
          href="#maconaria"
        >
          <span>Role para explorar</span>
          <ChevronsDown strokeWidth={1.2} size={23} />
        </a>
        <span className="hero-place" aria-hidden="true">
          {loja.cidade} · {loja.estado} · 1873
        </span>
      </div>
    </section>
  );
}
