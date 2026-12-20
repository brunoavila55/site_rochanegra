# Loja Simbólica Rocha Negra Nº 1

Site institucional público com blog integrado ao WordPress existente da Rocha Negra. O Next.js pré-renderiza as páginas e atualiza o conteúdo do blog por revalidação incremental. A edição continua no WordPress da Loja. Este projeto não mantém contas, painel administrativo ou banco de dados.

## Execução local

Use Node.js 24 LTS ou um ambiente compatível e o pnpm indicado em `package.json`. A validação local foi feita com Node 26 e Chrome.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Abra [localhost:3000](http://localhost:3000). O site funciona sem variáveis de ambiente. Para configurar o envio, copie `.env.example` para `.env.local`, preencha os campos e reinicie o servidor.

## Como publicar no blog

1. Entre no [WordPress da Loja](https://cms.rochanegra.com.br/wp-admin/) com o acesso que você já utiliza e escolha **Posts → Adicionar novo**.
2. Preencha título, texto, resumo e categoria. Defina uma imagem destacada na biblioteca de mídia e informe um texto alternativo. Uma foto horizontal facilita o enquadramento nas chamadas.
3. Use **Salvar rascunho** enquanto o texto estiver em revisão. Ao escolher **Publicar**, deixe a visibilidade pública para que o site possa ler a postagem.
4. Confira em [Blog da Loja](http://localhost:3000/blog) durante a revisão local ou em `/blog` no domínio publicado. Os três textos mais recentes aparecem na página inicial. Editar um texto segue o mesmo fluxo e dispensa novo build.

O servidor lê a [API pública de posts](https://cms.rochanegra.com.br/wp-json/wp/v2/posts) em lotes de 100, sem credenciais e sem gravar no WordPress. Posts privados, rascunhos e conteúdos protegidos por senha ficam fora da leitura pública. Em produção, o primeiro acesso após cinco minutos solicita a atualização em segundo plano e pode receber a versão anterior. Não há publicação instantânea nem tarefa agendada. As páginas de novos artigos podem ser geradas no primeiro acesso.

- O endereço de cada texto é `/blog/<slug>`. Os links antigos em `/artigo/<slug>` redirecionam permanentemente. Preserve o slug ao editar um texto compartilhado.
- A busca considera título, resumo, autor, ano e categoria. Os filtros e a página ficam na URL. O feed RSS está em `/feed.xml`.
- A categoria definida no WordPress tem prioridade. Para os 23 posts iniciais marcados como “Sem categoria”, o arquivo `src/content/blog/categorias.ts` sugere temas pelo ID. O padrão para novos posts sem categoria é “Notícias”.
- Parágrafos, subtítulos, citações, listas, links, tabelas, figuras e legendas são renderizados com elementos permitidos. Vídeos incorporados do YouTube viram links. Recursos específicos de plugins e scripts externos não são executados. Use mídias hospedadas em `cms.rochanegra.com.br/wp-content/uploads/`.
- `src/content/blog/acervo.json` é uma cópia de contingência das 23 publicações públicas iniciais. `imagens.json` associa mídias antigas às cópias WebP locais. Uma resposta vazia válida do WordPress não aciona o acervo. Em uma falha de leitura, a cópia pode ficar desatualizada e voltar a exibir textos históricos removidos desde a importação. Ao retirar uma publicação do acervo, remova também sua cópia ou defina `BLOG_FALLBACK=false` e refaça o deploy. Para remoção imediata, limpe os caches de produção. As cópias em `public/images` são públicas.

**Ao trocar o domínio principal, mantenha o subdomínio `cms.rochanegra.com.br` apontando para o WordPress atual**, com HTTPS e API pública disponíveis. O servidor Next.js precisa de acesso a esse endereço para receber novidades.

## Conteúdo e acervo

| Arquivo                                                       | Conteúdo                                                                                                  |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `src/content/loja.ts`                                         | Identificação, história, propósito, endereço, contato, redes, ações sociais, navegação e galeria          |
| `src/content/estudo.ts`                                       | Linha do tempo com referências, princípios e oito símbolos                                                |
| `src/components/sections/editorial.tsx`                       | Textos introdutórios e reflexão filosófica                                                                |
| `src/app/page.tsx` e `src/app/layout.tsx`                     | Composição, Schema.org, metadados e fontes locais                                                         |
| `src/app/privacidade/page.tsx`                                | Informações sobre o tratamento das mensagens                                                              |
| `public/images`                                               | Imagens WebP e AVIF. Na galeria, use o nome do arquivo WebP sem extensão, a legenda e o texto alternativo |
| `public/images/logo-rocha_negra-1x.webp` e `src/app/icon.png` | Brasão oficial enviado pela Loja e sua versão PNG para a aba do navegador                                 |

Os textos sobre propósito e valores sintetizam a história pública da Loja. Não são uma transcrição de estatuto ou de uma missão oficial. O campo `whatsapp` fica vazio até que a Loja forneça o link público completo. Os perfis sociais e o mapa seguem os links divulgados pela instituição.

### Referências

- A identificação, o endereço e os canais vieram da [página de contato da Loja](https://www.rochanegra.com.br/contato). Os dados sobre a fundação e a atuação no estado seguem o [sesquicentenário](https://rochanegra.com.br/artigo/sesquicentenario-loja-maconica-rocha-negra-no1-completa-150-anos-de-historia-e-legado-em-sao-gabriel) e o [relato de fundação da Grande Loja](https://www.rochanegra.com.br/distincao/fundadora/).
- As iniciativas históricas são descritas nas páginas sobre [beneficência](https://www.rochanegra.com.br/distincao/beneficiente/) e [educação](https://www.rochanegra.com.br/distincao/educadora/).
- As fotos `loja` e `irmaos` vêm da [sessão de dezembro de 2026](https://www.rochanegra.com.br/artigo/sessao-magna-de-renovacao-de-juramento-e-posse-dos-cargos-eletivos). As fotos `discurso`, `encontro`, `mesa` e `salao` foram publicadas na [celebração dos 151 anos](https://www.rochanegra.com.br/artigo/viva-a-maconaria-parabens-pelos-151-anos-da-rocha-negra-no-1). Há cópias locais em WebP para a galeria.
- Para a linha do tempo, consulte a [Grande Loja Unida da Inglaterra](https://www.ugle.org.uk/discover-freemasonry/history-freemasonry) e o [Grande Oriente do Brasil](https://www.gob.org.br/historia-do-gob/). O explorador oferece leituras educativas que podem variar entre tradições. Consulte também a Grande Loja de Ohio sobre [esquadro e compasso](https://www.freemason.com/masonic-symbols-square-compasses/) e [colunas](https://www.freemason.com/behind-the-symbol-the-twin-masonic-pillars/).

As cenas do templo da abertura, observatório, biblioteca, instrumentos, Londres, documentos e voluntariado são ilustrações originais geradas por IA. A galeria e a seção Nossa Loja usam fotografias institucionais. Antes da publicação, confirme os direitos de republicação das fotografias, as legendas e os canais da Loja. Ao substituir o site anterior, preserve os arquivos históricos ou configure redirecionamentos para manter os links de referência válidos.

## Formulário e Resend

| Variável         | Uso                                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| `SITE_URL`       | Origem pública HTTPS, usada nas URLs canônicas e no sitemap. O padrão é `https://www.rochanegra.com.br` |
| `RESEND_API_KEY` | Chave secreta de envio do Resend, apenas no servidor                                                    |
| `CONTACT_FROM`   | Remetente de um domínio verificado no Resend, no formato `Nome <endereço>`                              |
| `CONTACT_TO`     | Destinatário do formulário. Se omitido, usa o e-mail da Loja                                            |

Sem chave ou remetente, o formulário valida os campos e abre um rascunho por `mailto`. O visitante conclui o envio no aplicativo de e-mail. O endereço fica visível para quem não tem aplicativo configurado. Com chave e remetente, a página usa `POST /api/contato`. O endereço do visitante é usado para resposta. O botão muda conforme as variáveis disponíveis **durante o build**. Faça novo deploy após alterá-las.

O servidor verifica a origem, o tipo e o tamanho da requisição (16 KiB), um campo-armadilha, um tempo mínimo informado pelo cliente e o esquema Zod. A mensagem segue em texto simples. O limite de cinco tentativas a cada dez minutos usa memória local da instância e o [cabeçalho de IP da Vercel](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for). Fora da Vercel, as requisições compartilham um contador. Instâncias distintas ou reiniciadas não compartilham limites. Para um limite global em produção, configure uma regra de taxa na borda para a rota de contato. Nunca use o prefixo `NEXT_PUBLIC_` para chaves.

## Verificação

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm test
pnpm start
```

O Playwright abre o Chrome instalado, inicia o build de produção na porta 3111 ou reutiliza um servidor local nessa porta. Encerre versões antigas antes de validar uma nova compilação. A suíte inclui navegação, leitura e filtros do blog, simulação de novo post no WordPress, redirecionamento, RSS, teclado, formulário, controle de abuso, simulação da API do Resend, avaliação com axe e larguras de 320 a 1920 px. A simulação não envia mensagens. Use `pnpm format` para aplicar o Prettier.

O movimento respeita a preferência de redução de animações. A versão para telas pequenas usa uma cena vertical e o emblema vetorial. Em desktops compatíveis, o medalhão tridimensional com o brasão oficial é carregado sob demanda. O som é sintetizado localmente e começa desligado.

## Publicação na Vercel

1. Importe a raiz do projeto com o preset Next.js, mantendo o lockfile do pnpm e o build `pnpm build`. Use o runtime padrão com suporte a funções.
2. Configure o domínio público e os segredos nos ambientes desejados. Para o envio direto, siga o [guia do Resend para Next.js](https://resend.com/docs/send-with-nextjs).
3. Use uma URL de prévia para revisar o conteúdo e o formulário. Para testar entregas, defina um destinatário de teste sob seu controle no ambiente de prévia.
4. Antes de trocar o domínio em produção, valide redirecionamentos das páginas antigas, acesso às fontes históricas, perfis sociais, privacidade, autorização de uso das fotos e entrega de e-mails. A publicação e as mudanças de DNS são independentes do build local.
