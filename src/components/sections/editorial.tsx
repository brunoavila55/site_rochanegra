import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Users, Scale, Hammer, MapPin } from "lucide-react";
import { principios } from "@/content/estudo";
import {
  loja,
  acoes,
  mostrarGaleria,
  mostrarLinhaDoTempo,
} from "@/content/loja";
import { Ornament } from "@/components/ui/geometry";

export function Introduction() {
  return (
    <section id="maconaria" className="chapter">
      <div className="wrap split">
        <div className="copy" data-reveal="">
          <span className="kicker">A Rocha Negra</span>
          <h2>Pioneira da Maçonaria gaúcha</h2>
          <p className="lead">
            “A Maçonaria é uma filosofia dinâmica, que se adapta às necessidades
            do presente sem perder de vista suas raízes históricas e seus ideais
            fundamentais.”
          </p>
          <p>
            Com essas palavras, o Venerável Mestre Rony Fábio Marcon abriu o ano
            do sesquicentenário da Rocha Negra. Fundada em São Gabriel em 1873,
            a Loja é considerada a pioneira da Maçonaria no Rio Grande do Sul.
          </p>
          <p>
            Entre seus membros estiveram o Conde de Porto Alegre, o Barão de
            Candiota, Jonathas Abbott, o médico e presidente do Estado Fernando
            Abbott e Deodoro da Fonseca, que em 1889 proclamaria a República.
          </p>
          {mostrarLinhaDoTempo && (
            <a href="#historia" className="inline-link">
              Conheça a nossa história <ArrowDownRight size={17} />
            </a>
          )}
        </div>
        <figure className="frame arch moldura moldura-arco" data-mask="">
          <Image
            fill
            sizes="(max-width:760px) 90vw, 42vw"
            src="/images/loja.webp"
            alt="Piso mosaico sob a abóbada azul do templo da Rocha Negra"
            quality={85}
          />
        </figure>
      </div>
    </section>
  );
}
const icons = [Users, Scale, Hammer];
export function Principles() {
  return (
    <section className="chapter principles">
      <div className="wrap">
        <div className="heading" data-reveal="">
          <span className="kicker">Na voz dos Veneráveis Mestres</span>
          <h2>O que nos move</h2>
        </div>
        <div className="ideals" data-reveal="">
          {principios.map(([title, text, autor, literal], i) => {
            const Icon = icons[i];
            return (
              <figure key={title}>
                <Icon aria-hidden="true" strokeWidth={1} size={50} />
                <h3>{title}</h3>
                <blockquote>
                  <p>{literal ? "“" + text + "”" : text}</p>
                </blockquote>
                <figcaption>{autor}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function Philosophy() {
  return (
    <section className="library" id="filosofia">
      <Image
        fill
        sizes="100vw"
        quality={85}
        src="/images/templo-sessao.webp"
        alt=""
      />
      <div className="copy relative" data-reveal="">
        <span className="kicker">A Educadora</span>
        <h2>O conhecimento liberta</h2>
        <Ornament />
        <p className="lead">
          “O conhecimento liberta, permitindo buscar verdades que embasam a
          essência individual, formando uma identidade única.”
        </p>
        <p>
          Na Sessão Magna dos 150 anos, Rony Fábio Marcon lembrou que a
          transmissão do conhecimento é crucial para a evolução humana. A Rocha
          Negra sempre tratou a educação como base da liberdade individual e da
          consciência.
        </p>
        <p>
          Por isso, ajudou a criar escolas públicas que seguem ativas em São
          Gabriel. Em 2023, recebeu professores das redes municipal, estadual e
          particular para contar essa trajetória e agradecer o seu trabalho.
        </p>
        <Link href="/distincao/educadora" className="inline-link">
          Rocha Negra, a Educadora <ArrowDownRight size={17} />
        </Link>
      </div>
    </section>
  );
}
export function Lodge() {
  return (
    <section id="nossa-loja" className="chapter lodge">
      <div className="wrap split">
        <figure data-mask="" className="frame moldura moldura-passe">
          <Image
            fill
            src={"/images/" + loja.foto + ".webp"}
            alt="Membros da Loja reunidos no templo da Rocha Negra"
            sizes="(max-width:760px) 90vw, 44vw"
            quality={85}
          />
          <figcaption>Templo da Rocha Negra</figcaption>
        </figure>
        <div className="copy" data-reveal="">
          <span className="kicker">Nossa Loja</span>
          <h2>{loja.nomeCurto}</h2>
          <a className="location" href={loja.mapa}>
            <MapPin size={17} /> {loja.cidade}, {loja.estado}
          </a>
          <p>{loja.historia}</p>
          <p>{loja.proposito}</p>
          {mostrarGaleria && (
            <a href="#galeria" className="inline-link">
              Conheça a galeria <ArrowDownRight size={17} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
export function Philanthropy() {
  return (
    <section id="filantropia" className="chapter community">
      <div className="wrap split">
        <div className="copy" data-reveal="">
          <span className="kicker">Filantropia</span>
          <h2>Laços com a comunidade</h2>
          {acoes.map(({ nome, texto }) => (
            <div key={nome}>
              <h3>{nome}</h3>
              <p>{texto}</p>
            </div>
          ))}
        </div>
        <figure data-mask="" className="frame moldura moldura-cantos">
          <Image
            fill
            src="/images/distincoes/beneficente.webp"
            alt="Fachada do Lar São João em São Gabriel"
            sizes="(max-width:760px) 90vw, 44vw"
          />
          <figcaption>Lar São João · São Gabriel</figcaption>
        </figure>
      </div>
    </section>
  );
}
