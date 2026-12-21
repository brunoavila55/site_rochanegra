// Correções editoriais aplicadas aos posts do WordPress na hora de exibir.
// O texto original continua no WordPress. Se um trecho for corrigido lá,
// a troca correspondente simplesmente deixa de encontrar o texto e pode
// ser removida daqui.

// Títulos reescritos, pelo slug do post (texto já sem entidades HTML).
export const titulos: Record<string, string> = {
  "celebrando-a-historia-rocha-negra-no1-realiza-eventos-para-comemorar-seus-150-anos-em-sao-gabriel":
    "Rocha Negra Nº 1 realiza eventos para comemorar seus 150 anos em São Gabriel",
  "150-anos-loja-maconica-rocha-negra-no1-celebra-trajetoria-da-a-educadora-em-sao-gabriel":
    "Loja Maçônica Rocha Negra Nº 1 celebra a trajetória de “A Educadora” em São Gabriel",
  "historia-loja-maconica-rocha-negra-no1-celebra-150-anos-com-sessao-magna-e-palestra-sobre-a-libertaria":
    "Loja Maçônica Rocha Negra Nº 1 celebra 150 anos com Sessão Magna e palestra sobre “A Libertária”",
  "sesquicentenario-loja-maconica-rocha-negra-no1-completa-150-anos-de-historia-e-legado-em-sao-gabriel":
    "Loja Maçônica Rocha Negra Nº 1 completa 150 anos de história e legado em São Gabriel",
  "viva-a-maconaria-parabens-pelos-151-anos-da-rocha-negra-no-1":
    "Viva a Maçonaria! Parabéns pelos 151 anos da Rocha Negra Nº 1",
  "fundadora-rocha-negra-n-1-realiza-lancamento-da-revista-do-sesquicentenario":
    "Fundadora Rocha Negra Nº 1 lança a Revista do Sesquicentenário",
  "festa-de-149-anos-e-abertura-do-ano-sesquicentenario":
    "Festa de 149 anos e abertura do ano sesquicentenário",
  "acontecimentos-natal-iluminado-e-reformulacao":
    "Acontecimentos: Natal iluminado, reformulação e vídeo especial",
};

// Trocas no HTML do corpo e no resumo de todos os posts.
export const trocas: [RegExp | string, string][] = [
  // “Nº1”, “N°1”, “N.º1”, “Nª1”, “nº 1” → “Nº 1”
  [/\b[Nn]\.?[º°ª]\.?(?:\s|&nbsp;)?(\d)/g, "Nº $1"],
  ["Roca Negra", "Rocha Negra"],
  ["Rony Marcou", "Rony Marcon"],
  ["Rony Fábio Marcon", "Rony Fabio Marcon"],
  ["já<br>recebeu", "já recebeu"],
  ["e a<br>Loja da Perfeição", "e a Loja de Perfeição"],
  ["Deodordo", "Deodoro"],
  ["houveram cartas", "houve cartas"],
  ["houveram as primeiras", "houve as primeiras"],
  ["(IN MEMORIAN)", "(in memoriam)"],
  ["Rio Grande do Sul(GORGS)", "Rio Grande do Sul (GORGS)"],
  ["os princípios as Ordem", "os princípios da Ordem"],
  ["fraternal.Após", "fraternal. Após"],
  [
    "em 1884, seis anos antes da Lei Áurea",
    "em 1884, quatro anos antes da Lei Áurea",
  ],
  [
    "atual venerável mestre da Rocha Nº 1",
    "atual Venerável Mestre da Rocha Negra Nº 1",
  ],
  // Link do acervo digital aponta para um servidor desativado.
  [/\s*<a[^>]*>Acesse com seu login e senha clicando aqui<\/a>\./, ""],
];

export function ajustarTexto(texto: string) {
  return trocas.reduce(
    (t, [de, para]) =>
      typeof de === "string" ? t.replaceAll(de, para) : t.replace(de, para),
    texto,
  );
}
