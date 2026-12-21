import { loja } from "@/content/loja";

// Prévia de compartilhamento (WhatsApp, Facebook, LinkedIn, X) da home.
// A imagem é JPEG 1200x630: WebP e tamanhos fora do padrão falham no WhatsApp.
export const tituloSite = "Resp.:.Loj.:.Simb.:. " + loja.nomeCurto;
export const descricaoSite =
  "Maçonaria em São Gabriel, RS, desde 1873. Conheça a história da Rocha Negra Nº 1: a Libertária, a Fundadora, a Educadora e sua atuação na comunidade.";
const imagem = {
  url: "/images/compartilhar.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Fachada do templo da Rocha Negra Nº 1 em São Gabriel, à noite",
};
export const openGraphSite = {
  title: tituloSite,
  description: descricaoSite,
  locale: "pt_BR",
  siteName: loja.nome,
  type: "website" as const,
  images: [imagem],
};
export const twitterSite = {
  card: "summary_large_image" as const,
  title: tituloSite,
  description: descricaoSite,
  images: [imagem],
};
