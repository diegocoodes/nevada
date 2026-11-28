# Retém Estética Premium & Loja Distribuidora

Site da Retém Estética Premium, com foco em PPF e películas, e uma área própria da Retém Loja Distribuidora para Nevada Films e Origin Películas. Atendimento pelo WhatsApp **+55 27 98801-4117**. Construído com Next.js 16, React 19 e TypeScript. Funciona sem banco de dados, migrations ou credenciais de servidor.

A página `/` apresenta duas opções: **Entrar no site Retém**, que abre `/retem`, e **Entrar na Retém Loja**, que abre `/distribuidora`. A estética mantém o fundo escuro; a loja, o catálogo e o checkout usam fundo branco, com detalhes vermelhos e amarelos. Os links internos da estética levam diretamente a `/retem` e às suas seções.

Os heroes combinam fotografias de contexto com títulos em Barlow Condensed. A estética apresenta proteção, serviços interativos, orçamento, marcas, galeria, perguntas frequentes e localização. A distribuidora reúne benefícios, marcas, linhas, produtos e atendimento, incluindo uma apresentação das linhas Origin: 7090, Black Nano Cerâmica, Carbono, Max Protection, GTS, Reflect e Profissional. As duas landings possuem entradas animadas, revelações na rolagem, parallax discreto e interações nos cartões e botões, com respeito a movimento reduzido. Os SVGs Retém e RE em `public/images` são reconstruções vetoriais baseadas nas referências do briefing; substitua pelos arquivos oficiais quando disponíveis.

O catálogo, as categorias e as configurações ficam em [`src/data/store.ts`](src/data/store.ts). O carrinho permanece no navegador com Zustand/localStorage. Ao finalizar, o site prepara uma mensagem com produtos, variantes, atributos, SKU, quantidades, valores e dados informados pelo cliente, e abre a conversa no número configurado. O cliente confirma o envio no WhatsApp.

Os serviços da estética e as perguntas frequentes ficam em [`src/data/services.ts`](src/data/services.ts). A home apresenta PPF, películas automotivas e arquitetônicas, coat cerâmica Gyeon, polimento, cristalização e recuperação de faróis. Cada serviço abre o contato com o assunto preenchido. Os dados de atendimento usam o material fornecido: Instagram `@retem.es`, Rodovia do Sol, 1528, Praia de Itaparica, Vila Velha, ES. O CEP `29102-020` segue a informação mais recente do perfil enviada no briefing.

## Publicar na Hostinger

No hPanel, crie uma aplicação Node.js conectada a [diegocoodes/nevada](https://github.com/diegocoodes/nevada), branch `main`, com a raiz do repositório e estas configurações:

- Framework: **Next.js**.
- Node.js: **24.x**.
- Instalação: `npm ci` (incluindo as dependências de desenvolvimento para o build).
- Build: `npm run build`.
- Diretório de saída: `.next`.
- Inicialização: `npm start` (usa a variável `PORT` fornecida pela hospedagem).
- Variável de ambiente: `SITE_URL=https://seu-dominio.com.br`, para metadata e sitemap.

A configuração usa `next.config.mjs`, carregado diretamente pelo Node.js. O build usa Webpack para permitir o fallback SWC em WebAssembly quando o binário nativo exige uma versão de glibc indisponível no servidor. Nesse caso, o Next.js baixa automaticamente o SWC WebAssembly correspondente à sua versão; mantenha o acesso ao registro npm disponível durante o build.

Após selecionar o commit atualizado, execute um novo deploy. Não envie `node_modules` ou `.next` gerados no Windows; as dependências e o build devem ser produzidos na hospedagem. Referências: [aplicações Node.js na Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) e [suporte de plataformas e Webpack no Next.js](https://nextjs.org/docs/app/api-reference/turbopack#supported-platforms).

## Publicar na Vercel

Importe [diegocoodes/nevada](https://github.com/diegocoodes/nevada), selecione **Next.js** e mantenha a raiz do repositório. O `vercel.json` configura `npm ci` e `npm run build`; o projeto utiliza Node.js 24.x. Nenhuma variável de banco ou segredo é necessária.

`SITE_URL` é opcional, para definir um domínio customizado em Production. Sem essa variável, o site usa o endereço fornecido pela Vercel. Veja o [guia de publicação](docs/vercel.md).

## Desenvolvimento

Requer Node.js 24.x e npm:

```sh
npm ci
npm run dev
```

Abra `http://localhost:3000`. Não é necessário criar `.env`. Para compilar e executar em produção:

```sh
npm run build
npm start
```

## Atualizar o catálogo

Edite os objetos `settings`, `categories` e `products` em [`src/data/store.ts`](src/data/store.ts), faça commit e publique novamente. O site não possui painel administrativo.

Os cinco modelos Nevada com preços aprovados ficam em [`src/data/nevada.ts`](src/data/nevada.ts), com variantes de 1, 7,5, 15 e 30 metros. Os preços são independentes por comprimento: o Graphite de 7,5 m custa R$ 562,25, conforme a tabela fornecida. A disponibilidade é confirmada no atendimento. Os demais cadastros de demonstração continuam identificados como ilustrativos.

As linhas Origin ficam em [`src/data/origin.ts`](src/data/origin.ts), compartilhadas entre a apresentação da loja e o catálogo. As tonalidades e os comprimentos de 1, 7,5, 15 e 30 metros geram variantes com os preços e as garantias da tabela comercial fornecida pela loja. Os preços por comprimento são independentes: Black de 7,5 m custa R$ 562,25; Profissional de 7,5 e 15 m custa R$ 165 e R$ 330. Reflect permanece sob consulta. Os identificadores das tonalidades existentes foram preservados na opção de 1 metro; carrinhos com preços anteriores precisam ser revisados no checkout. A disponibilidade é confirmada no atendimento. Os dados técnicos e as imagens existentes seguem a [referência da Origin Films](https://originfilms.com.br/nossas-peliculas/); os créditos estão em `public/images/CREDITS.md`.

As fotos das películas no catálogo, no detalhe do produto e na apresentação Origin incluem uma faixa com rejeição de energia solar (TSER), retenção de infravermelho (IR), proteção ultravioleta (UV / UVR, UVA e UVB) e garantia. O componente compartilhado é `src/components/film-performance.tsx`; os valores ficam no campo `performance` do produto. UVR identifica a radiação ultravioleta, não um índice adicional. Os máximos da linha levam “até” e podem corresponder a tonalidades diferentes.

Cada uma das cinco linhas Nevada e das sete linhas Origin possui uma imagem própria, com carros e ângulos diferentes. Nevada usa preto e ciano; Origin, preto e cobre. O componente `src/components/film-artwork.tsx` combina as imagens com o logo de cada marca, o título e a edição definidos no campo `artwork` de `src/data/nevada.ts` e `src/data/origin.ts`. As imagens Nevada ficam em `public/images/nevada/<slug>.webp`; as Origin, em `public/images/origin/campaigns/<slug>.webp`. A ampliação mostra a composição com seus indicadores, e a segunda imagem da galeria preserva a foto anterior de apresentação ou aplicação. O logo Origin usado nos cards, na seção da marca e no catálogo foi obtido no [site oficial](https://originfilms.com.br/), sem redesenho, e está em `public/images/origin-logo-official.png`. Os prompts integrais e os caminhos das 12 imagens geradas com `imagegen` estão em `public/images/campaigns/PROMPTS.json`.

Nos cards, `compact` apresenta os quatro indicadores em uma grade curta de duas colunas, com rótulos resumidos e sem descrições extensas. Os detalhes e a ampliação mantêm as informações completas. `src/styles/product-cards.css` reduz os espaços do rodapé e alinha os preços. O rodapé apresenta nome, preço e ação de compra; categorias e opções de variação continuam disponíveis no catálogo e na página do produto.

Dados conferidos em 23/11/2026 nas páginas oficiais de [Origin](https://originfilms.com.br/nossas-peliculas/) e [Nevada](https://bynevada.com/pelicula-solar/):

| Linha | Rejeição solar | Retenção IR | Proteção UV | Garantia |
| --- | --- | --- | --- | --- |
| Origin 7090 | Até 47% | 94% | 99% | Vitalícia automotiva; 10 anos arquitetônica |
| Origin Black | Até 63% | 94% | 99% | Vitalícia automotiva; 10 anos arquitetônica |
| Origin Carbono | Até 46% | 55% | 99% | 10 anos |
| Origin Max Protection | Até 63% | 92% | 99% | Vitalícia automotiva; 10 anos arquitetônica |
| Origin GTS | Até 78% | 95% | 100% | Vitalícia automotiva; 10 anos arquitetônica |
| Origin Reflect | Até 91% | 99% | 100% | Vitalícia automotiva; 10 anos arquitetônica |
| Nevada Graphite / Ceramic Plus | Até 86% | Até 97% | 99% | 10 anos |
| Nevada Ceramic Standard | Até 65% | Até 72% | 99% | 8 anos |

A Origin anuncia bloqueio acima de 99% nas quatro primeiras linhas; a faixa apresenta 99%, como a referência do cliente. A página GTS contém a expressão inconsistente “acima de 100%”; o valor mostrado é 100%, conforme o percentual anunciado, sem reproduzir essa expressão. As condições comerciais de garantia enviadas pelo cliente foram preservadas. A garantia vitalícia da Nevada Cerâmica 70% e os 5 anos da Origin Profissional vêm da tabela comercial. A proteção UV de 99% da Nevada Cerâmica 70% segue a declaração geral do fabricante para as películas cerâmicas; ela não foi equiparada à Graphite 70, cuja garantia é diferente. As pesquisas não localizaram fichas públicas que confirmem IR/TSER dessa Cerâmica 70% ou índices das linhas Profissional; esses campos ficam “Sob consulta”. O PPF de pintura e os produtos de aplicação não recebem índices de películas para vidro.

Os quatro produtos de PPF usam o mesmo padrão de arte e faixa de quatro indicadores, com espessura, autorregeneração, acabamento e garantia. O componente `FilmPerformance` aceita os tipos `FilmPerformance` e `PpfPerformance`. Para Clear, Black e Satin, a [página oficial de PPF Nevada](https://bynevada.com/ppf/), consultada em 28/11/2026, confirma 7,5 mil, autorregeneração por calor e 10 anos de garantia, sujeitos às condições do fabricante. Gloss mantém o acabamento do cadastro e apresenta os demais campos como “Sob consulta”; não foi presumida equivalência com Clear. Os preços, identificadores e variantes existentes foram preservados. As novas composições de Satin, Black e Gloss ficam em `public/images/nevada/ppf-nevada-<acabamento>.webp`, com prompts em `public/images/campaigns/PROMPTS.json` e créditos em `public/images/CREDITS.md`.

- O WhatsApp em `settings.whatsapp` contém país, DDD e número, somente dígitos: `5527988014117`.
- Os preços estão em centavos; `priceCents: null` apresenta **Sob consulta**.
- Cada variante tem identificador, SKU, atributos e disponibilidade. Preserve os identificadores ao editar produtos existentes para manter os carrinhos dos visitantes.
- Use imagens locais em `public/images` com caminhos como `/images/lines/ppf-application.webp`.
- Novos domínios de imagens externas precisam ser permitidos em `next.config.mjs`.

Os valores e dados de catálogo preservados do desenvolvimento são ilustrativos. Atualize-os com suas condições comerciais antes de divulgar ofertas. `demoMode` mantém o catálogo de demonstração fora dos mecanismos de busca; desative em `settings` quando os dados estiverem prontos.

## Finalização

A mensagem é montada no navegador usando o catálogo do projeto. O checkout valida os dados do cliente, os itens, as quantidades, a disponibilidade e eventuais preços antigos do carrinho. Frete, disponibilidade final e pagamento são confirmados no atendimento.

Não existe registro de pedidos em servidor nem pagamento online. Abrir a conversa não envia automaticamente a mensagem. O carrinho é mantido até o visitante remover seus itens ou limpar o navegador. Dados do formulário não são persistidos pelo site.

## Verificação

```sh
npm run lint
npm run typecheck
npm run test:unit
npx playwright install chromium
npm test
```

Playwright compila a aplicação e abre um servidor de produção na porta 3100. Os testes cobrem catálogo, carrinho, persistência, checkout, destino e conteúdo do WhatsApp, navegação mobile, imagens, animações, movimento reduzido e acessibilidade com axe. A conversa externa é interceptada nos testes; nenhuma mensagem real é enviada. Não há dependência de PostgreSQL.

O workflow [Validate](.github/workflows/ci.yml) executa essas verificações no GitHub.

## Interface e arquivos

Os estilos atuais ficam em `src/styles/studio-design.css` e `src/styles/distributor-design.css`. Os títulos usam Barlow Condensed e os textos e controles usam Barlow, fontes locais com licenças em `public/fonts/barlow*`. O hook `src/hooks/use-landing-motion.ts` usa GSAP e ScrollTrigger nas duas landings, com cleanup ao navegar, suporte a conteúdo carregado durante a navegação e cancelamento quando o visitante prefere movimento reduzido. Os títulos se revelam palavra por palavra, mantendo o texto selecionável e a semântica dos headings. `src/styles/landing-motion.css` reúne interações de cartões, fotos, botões e seletores. `src/styles/site-effects.css` cuida das luzes vermelhas em CSS, da entrada breve da marca e do WhatsApp fixo com pulsação. A entrada dura cerca de 1,4 segundo, não intercepta cliques e desaparece também sem JavaScript. Movimento reduzido dispensa a entrada e as animações; as luzes e a pulsação pausam quando a aba está oculta. O conteúdo é renderizado no servidor e permanece legível sem JavaScript. Não há WebGL. `src/components/studio-services.tsx` abre o contato com o serviço preenchido. As fotografias vieram de Unsplash e Pexels; autores e páginas originais estão em [`public/images/CREDITS.md`](public/images/CREDITS.md). São imagens ilustrativas de contexto, com acesso ao perfil oficial para trabalhos reais. Os estilos anteriores permanecem como base para os componentes do catálogo.

```text
src/app           páginas, metadata e rotas Next.js
src/data          catálogo e configurações editáveis no projeto
src/components    hero, seções, navegação, carrinho e componentes visuais
src/features      filtros do catálogo, detalhe e checkout WhatsApp
src/stores        carrinho persistente no navegador
src/lib           validação, helpers e shader
src/styles        estilos da interface
public/images     imagens locais e créditos
public/fonts      fontes locais
tests             testes unitários, navegação e acessibilidade
```

As fontes das imagens estão documentadas em [`public/images/CREDITS.md`](public/images/CREDITS.md). A inclusão dos créditos não substitui as autorizações de uso dos respectivos titulares.
