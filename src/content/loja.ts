// Seção "História" (linha do tempo de src/content/estudo.ts). Escondida por
// enquanto: com true ela volta à página, ao menu e ao link da introdução.
export const mostrarLinhaDoTempo = false;
// Seção "Galeria" (carrossel de fotos). Escondida por enquanto: com true ela
// volta à página, ao rodapé, ao menu do celular e ao link de "Nossa Loja".
export const mostrarGaleria = false;

export const loja = {
  logo: "/images/logo-rocha_negra-1x.webp",
  tratamento: "Fund.:.Sesq.:.Ben.:.Gr.:.Ben.:.Aug.:. e Resp.:.Loj.:.Simb.:.",
  nome: "Loja Simbólica Rocha Negra Nº 1",
  nomeCurto: "Rocha Negra Nº 1",
  cidade: "São Gabriel",
  estado: "RS",
  rua: "Praça Fernando Abbott, 30",
  cep: "97300-422",
  mapa: "https://goo.gl/maps/6muPaeZdiYJWC8BN6",
  email: "contato@rochanegra.com.br",
  // Login do WordPress (o endereço padrão /wp-admin está escondido no CMS).
  cmsLogin: "https://cms.rochanegra.com.br/login/",
  instagram: "https://www.instagram.com/rochanegran1",
  facebook: "https://www.facebook.com/rochranegran1",
  whatsapp: "",
  historia:
    "Em 29 de junho de 1873, onze cidadãos liderados por Jonathas Abbott fundaram a Rocha Negra em São Gabriel, na região da Campanha gaúcha. Entre os primeiros iniciados, em 20 de setembro daquele ano, estava o então coronel Deodoro da Fonseca, que viria a proclamar a República. Em 1928, a Loja se uniu a outras três para fundar a Grande Loja Maçônica do Estado do Rio Grande do Sul.",
  proposito:
    "A história da Loja traduz um compromisso com a liberdade, a educação e o respeito mútuo. Por isso ela ficou conhecida como a Libertária e a Educadora. Em 2023, celebrou o sesquicentenário com sessões públicas, uma revista comemorativa e um monumento em forma de pirâmide na entrada da cidade.",
  foto: "templo-retrato",
};
export const acoes = [
  {
    nome: "Liberdade",
    texto:
      "Os primeiros membros apresentavam cartas de alforria ao ingressar na Loja. Em 28 de setembro de 1884, a Rocha Negra celebrou em sessão magna a libertação de cerca de 900 pessoas escravizadas em São Gabriel, quatro anos antes da Lei Áurea.",
  },
  {
    nome: "Educação",
    texto:
      "Em 1907, os membros criaram o Curso Noturno Rocha Negra para adultos sem acesso à escola, que em 1918 se tornou a Escola Rocha Negra. Em 1948, o Irmão Longuinho Marques da Costa inaugurou o Curso Ginasial XV de Novembro, origem da atual Escola Estadual XV de Novembro.",
  },
  {
    nome: "Amparo e saúde",
    texto:
      "Os primeiros registros de apoio dos membros da Rocha Negra ao Asilo São João e à Santa Casa de Caridade datam de 1906. Em 1941, a Loja participou da inauguração do Asilo São João, em terreno doado por um Irmão.",
  },
  {
    nome: "Ações recentes",
    texto:
      "Nos últimos anos, a Loja doou 208 cobertores a famílias da cidade e ajudou a entregar 80 bolsas de cursos de qualificação a crianças e jovens pelo Projeto Libertas.",
  },
];
export const fotos = [
  [
    "irmaos",
    "Sessão de dezembro de 2026",
    "Membros e visitantes reunidos no templo da Rocha Negra",
  ],
  [
    "loja",
    "Templo da Rocha Negra",
    "Piso mosaico sob a abóbada azul do templo em São Gabriel",
  ],
  [
    "discurso",
    "Aniversário de 151 anos",
    "Discurso durante a celebração de aniversário",
  ],
  [
    "encontro",
    "Confraternização de 2024",
    "Convidados reunidos à mesa na festa da Loja",
  ],
  [
    "mesa",
    "Detalhes da celebração",
    "Flores e mesas preparadas para a noite de aniversário",
  ],
  [
    "salao",
    "Recepção em São Gabriel",
    "Convidados no salão durante a celebração dos 151 anos",
  ],
  [
    "revista",
    "Revista do Sesquicentenário · 2023",
    "Membros da Loja no templo segurando a revista dos 150 anos",
  ],
  ["natal", "Natal de 2020", "Fachada da Rocha Negra iluminada para o Natal"],
  [
    "busto",
    "Busto de Deodoro da Fonseca",
    "Busto do Marechal Deodoro da Fonseca na Sala dos Passos Perdidos",
  ],
  [
    "monumento",
    "Monumento dos 150 anos",
    "Membros da Loja junto ao monumento em forma de pirâmide na entrada de São Gabriel",
  ],
  [
    "oriente",
    "Venerável Mestre no Oriente · 2024",
    "Venerável Mestre sentado à mesa do Oriente, sob o delta luminoso",
  ],
  [
    "templo-2024",
    "Sessão de outubro de 2024",
    "Membros da Loja reunidos no templo sob a abóbada azul",
  ],
];
export const navegacao = [
  ["inicio", "Início"],
  ["maconaria", "A Rocha Negra"],
  ["historia", "História"],
  ["filosofia", "Educadora"],
  ["nossa-loja", "Nossa Loja"],
  ["filantropia", "Filantropia"],
  ["blog", "Blog"],
  ["contato", "Contato"],
].filter(([id]) => id !== "historia" || mostrarLinhaDoTempo);
