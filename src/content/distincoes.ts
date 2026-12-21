// Textos das páginas /distincao/<slug>, a partir do site anterior da Loja
// (rochanegra.com.br/distincao/...) e das publicações do blog.
// Imagens: coloque os arquivos em public/images/distincoes/ com o nome
// indicado em `arquivo` (WebP). Enquanto o arquivo não existir, a figura
// não é exibida.
export type Moldura = "arco" | "oval" | "passe" | "cantos" | "fio" | "suave";
export type Distincao = {
  slug: string;
  nome: string;
  resumo: string;
  paragrafos: string[];
  lista?: string[];
  fecho?: string[];
  // Moldura das fotos da página (estilos em src/styles/molduras.css).
  moldura: Moldura;
  imagens: { arquivo: string; legenda: string; alt: string }[];
  leiaMais?: { titulo: string; slug: string }[];
};

export const distincoes: Distincao[] = [
  {
    slug: "libertaria",
    nome: "Libertária",
    moldura: "passe",
    resumo:
      "Em 1884, a Rocha Negra declarou livres todas as pessoas escravizadas de São Gabriel, completando 900 cartas de alforria.",
    paragrafos: [
      "Em 28 de setembro de 1884, a Rocha Negra, em sessão magna com a presença de 61 escravizados no templo, “declarou livres” todos os escravizados do município. Assim se completaram 900 cartas de alforria, conquistadas com a dedicação exclusiva dos Irmãos do quadro desde a fundação, em 29 de junho de 1873.",
      "A Rocha Negra nasceu grande, pelos homens que a formaram. Sofridos de guerras e de injustiças, eles trouxeram para seu interior os grandes desafios, entre eles o da liberdade. A presença de militares entre a maioria dos fundadores e iniciados foi uma garantia da solidez de suas colunas e do propósito de tornar feliz a humanidade.",
      "Por tradição, os primeiros membros apresentavam cartas de alforria ao ingressar na Loja. Em 17 de setembro de 1884, pouco antes da sessão magna, a Rocha Negra recebeu o título de Benemérita da Ordem por seu trabalho na libertação de escravizados. Tudo isso aconteceu quatro anos antes da Lei Áurea, de 13 de maio de 1888.",
    ],
    imagens: [
      {
        arquivo: "libertaria",
        legenda:
          "Uma das cartas de alforria expedidas pelos Irmãos da Rocha Negra",
        alt: "Carta de alforria manuscrita do século XIX",
      },
    ],
    leiaMais: [
      {
        titulo:
          "A importante participação da Rocha Negra Nº 1 na abolição da escravatura do Brasil",
        slug: "a-importante-participacao-da-rocha-negra-no-1-na-abolicao-da-escravatura-do-brasil",
      },
    ],
  },
  {
    slug: "fundadora",
    nome: "Fundadora",
    moldura: "fio",
    resumo:
      "Em 1928, a Rocha Negra e outras três Lojas fundaram a Grande Loja Maçônica do Estado do Rio Grande do Sul.",
    paragrafos: [
      "Fiel aos princípios da Maçonaria universal, a Rocha Negra buscou, por meio de seus dirigentes, a união e a paz entre os maçons brasileiros, para viverem segundo os ditames da honra, praticar a justiça e trabalhar pela felicidade do gênero humano.",
      "Com esse propósito uniram-se a Rocha Negra, de São Gabriel, a Loja Amizade, de Bagé, a Loja Caridade Santanense, de Santana do Livramento, e a Loja Fraternidade, de Pelotas. Em memorável assembleia na cidade de Bagé, seus representantes fundaram a Grande Loja Maçônica do Estado do Rio Grande do Sul (GLOJARS), em 1928.",
      "Desde então, a Grande Loja progrediu incessantemente e conta hoje com mais de duzentas Lojas sob sua jurisdição, erguida sobre uma rocha: a Rocha Negra, a Fundadora.",
    ],
    imagens: [
      {
        arquivo: "fundadora",
        legenda: "Fachada da GLOJARS em Porto Alegre",
        alt: "Fachada da sede da Grande Loja Maçônica do Estado do Rio Grande do Sul",
      },
    ],
    leiaMais: [
      {
        titulo:
          "Rocha Negra Nº 1 é a fundadora da Grande Loja Maçônica do Estado do Rio Grande do Sul",
        slug: "rocha-negra-no-1-e-a-fundadora-da-grande-loja-maconica-do-estado-do-rio-grande-do-sul",
      },
    ],
  },
  {
    slug: "semeadora-de-luz",
    nome: "Semeadora de Luz",
    moldura: "suave",
    resumo: "A Rocha Negra fundou e reergueu Lojas em cinco cidades da região.",
    paragrafos: [
      "A Rocha Negra disseminou a luz da sabedoria maçônica muito além do seu templo. Com seu espírito maçônico e a amizade fraternal entre as Lojas da região, fundou e reergueu Lojas coirmãs nos Orientes de Rosário do Sul, Cacequi, São Vicente do Sul, São Francisco de Assis e São Sepé.",
      "Visitas frequentes e trocas de experiências fazem crescer a união e a sabedoria.",
    ],
    imagens: [
      {
        arquivo: "semeadora-de-luz",
        legenda: "Registro antigo da Rocha Negra",
        alt: "Fotografia antiga da Rocha Negra",
      },
    ],
  },
  {
    slug: "educadora",
    nome: "Educadora",
    moldura: "arco",
    resumo:
      "Do curso noturno de 1907 ao Colégio Estadual XV de Novembro, os Irmãos alfabetizaram gerações em São Gabriel.",
    paragrafos: [
      "Sob a presidência do Venerável Mestre Bráulio Fernandes Pessoa, foi criado em 1907 o Curso Noturno Rocha Negra, destinado à mocidade e às pessoas desamparadas.",
      "Os obreiros alfabetizaram sem parar. Em 1918, o curso noturno se tornou a Escola Rocha Negra, que funcionava nas dependências da Loja. Em 1948, o Irmão Longuinho Marques da Costa inaugurou o Curso Ginasial XV de Novembro. Essa trajetória culminou na fundação do Colégio Estadual XV de Novembro, em 1973.",
      "Maçons da Rocha Negra também idealizaram a Biblioteca Pública Municipal e a Escola Técnica de Comércio, hoje Escola Municipal São Gabriel.",
    ],
    imagens: [
      {
        arquivo: "educadora",
        legenda:
          "Escola XV de Novembro, resultado dos esforços na alfabetização e educação da população",
        alt: "Fachada da Escola XV de Novembro em São Gabriel",
      },
    ],
    leiaMais: [
      {
        titulo:
          "150 anos: Loja Maçônica Rocha Negra Nº 1 celebra trajetória de “A Educadora” em São Gabriel",
        slug: "150-anos-loja-maconica-rocha-negra-no1-celebra-trajetoria-da-a-educadora-em-sao-gabriel",
      },
    ],
  },
  {
    slug: "beneficente",
    nome: "Beneficente",
    moldura: "cantos",
    resumo:
      "Desde 1906, os Irmãos estão ao lado do Asilo São João e da Santa Casa de Caridade.",
    paragrafos: [
      "O caráter humanitário dos obreiros da Rocha Negra sempre os colocou ao lado do Asilo São João e da Santa Casa de Caridade. Os primeiros registros datam de 1906 e valeram à Loja o título de Rocha Negra, a Beneficente.",
      "Em 1941, a Loja participou da inauguração do Asilo São João, cujo primeiro presidente foi o maçom José Sampaio Marques Luz, em terreno doado pelo Irmão Juvenal dos Santos.",
    ],
    imagens: [
      {
        arquivo: "beneficente",
        legenda: "Lar São João, uma das instituições apoiadas pela Loja",
        alt: "Fachada do Lar São João em São Gabriel",
      },
      {
        arquivo: "beneficente-2",
        legenda: "Santa Casa de Caridade em seus primórdios",
        alt: "Fotografia antiga da Santa Casa de Caridade de São Gabriel",
      },
    ],
  },
  {
    slug: "piedosa",
    nome: "Piedosa",
    moldura: "oval",
    resumo:
      "A Rocha Negra iniciou religiosos e reuniu fundos para concluir a Igreja Matriz de São Gabriel.",
    paragrafos: ["A Rocha Negra iniciou quatro religiosos:"],
    lista: [
      "Padre Joaquim Veríssimo dos Anjos",
      "Padre Leonardo Felipe Fortunato",
      "Cônego Domingos Antônio Hipólito e Jaimes",
      "Padre Tancredo Frederico Blotta",
    ],
    fecho: [
      "Com a influência do Irmão Padre Joaquim, a Loja lançou em 1878 uma campanha para reunir fundos destinados ao término da Igreja Matriz de São Gabriel. As doações em dinheiro e em material de construção permitiram concluir a obra.",
      "Tantas participações na comunidade religiosa deram à Loja a denominação de Rocha Negra, a Piedosa.",
    ],
    imagens: [
      {
        arquivo: "piedosa",
        legenda:
          "Igreja Matriz, na Praça Fernando Abbott, centro de São Gabriel",
        alt: "Igreja Matriz de São Gabriel",
      },
    ],
  },
];

export const findDistincao = (slug: string) =>
  distincoes.find((d) => d.slug === slug);
