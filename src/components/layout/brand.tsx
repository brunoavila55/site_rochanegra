import Image from "next/image";
import { loja } from "@/content/loja";

export function Inscription() {
  return (
    <span className="inscription">
      {loja.tratamento} <strong>{loja.nomeCurto}</strong>
    </span>
  );
}

export function Brand({
  blog = false,
  logoOnly = false,
}: {
  blog?: boolean;
  logoOnly?: boolean;
}) {
  return (
    <a href={blog ? "/#inicio" : "#inicio"} className="brand">
      <Image
        src={loja.logo}
        alt={logoOnly ? loja.nomeCurto : ""}
        width={80}
        height={80}
        fetchPriority="high"
        loading="eager"
        unoptimized
      />
      {!logoOnly && <Inscription />}
      <span className="sr-only"> — Início</span>
    </a>
  );
}
