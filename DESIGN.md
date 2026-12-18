---
name: Henrique Batista — Portfólio
description: Portfólio de página única impresso em risografia de duas tintas, contado em faixas que se empilham na rolagem.
colors:
  tinta-1: "#ff6b3d"
  tinta-2: "#14553a"
  painel: "#f7cfbf"
  destaque: "#c7d2c7"
  papel: "#f4f1ea"
typography:
  display-hero:
    fontFamily: "Dela Gothic One, Asap, sans-serif"
    fontSize: "clamp(2.75rem, min(8.5vw, 17svh), 10rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  display:
    fontFamily: "Dela Gothic One, Asap, sans-serif"
    fontSize: "clamp(2.5rem, min(6.6vw, 12svh), 7.5rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Dela Gothic One, Asap, sans-serif"
    fontSize: "clamp(1.75rem, 3.6vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Dela Gothic One, Asap, sans-serif"
    fontSize: "clamp(1.375rem, 2vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Asap, sans-serif"
    fontSize: "clamp(1.375rem, min(2.5vw, 4.4svh), 2.75rem)"
    fontWeight: 700
    lineHeight: 1.14
  lead-mobile:
    fontFamily: "Asap, sans-serif"
    fontSize: "clamp(1.375rem, 4vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.14
  summary:
    fontFamily: "Asap, sans-serif"
    fontSize: "clamp(1.25rem, 1.75vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Asap, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 500
    lineHeight: 1.45
  body-list:
    fontFamily: "Asap, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.38
  label:
    fontFamily: "Asap, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.38
  nav:
    fontFamily: "Asap, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.45
  nav-compact:
    fontFamily: "Asap, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.45
spacing:
  gutter: "clamp(1.125rem, 4.3vw, 5rem)"
  masthead: "3.75rem"
  rule: "5px"
  band-block: "clamp(2.5rem, 7svh, 5rem)"
  actions: "1rem 1.25rem"
components:
  button:
    backgroundColor: "{colors.tinta-2}"
    textColor: "{colors.papel}"
    padding: "0.5rem 1.25rem"
    height: "3rem"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.tinta-2}"
    padding: "0.5rem 1.25rem"
    height: "3rem"
  masthead:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta-2}"
    height: "{spacing.masthead}"
    padding: "0 {spacing.gutter}"
  band:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta-2}"
    padding: "{spacing.band-block} {spacing.gutter}"
  band-destaque:
    backgroundColor: "{colors.destaque}"
    textColor: "{colors.tinta-2}"
  band-painel:
    backgroundColor: "{colors.painel}"
    textColor: "{colors.tinta-2}"
  band-tinta:
    backgroundColor: "{colors.tinta-2}"
    textColor: "{colors.papel}"
---

# Design System: Henrique Batista — Portfólio

## Overview
**Creative North Star: "O Impresso de Risografia"**

A página é um impresso de duas tintas sobre papel creme. A tinta verde (`--tinta-2`) faz todo o traço e todo o texto, e casa com a camisa verde do retrato; a tinta coral (`--tinta-1`) entra só como segunda passada: fora de registro atrás dos títulos, em chapas deslocadas atrás das telas, em retícula sobre o verde. As áreas sólidas carregam falhas de tinta (máscara `--falhas`) e o papel tem grão (`--papel-grao`), então nada fica chapado como tela de computador.

A rolagem é um letreiro: cada seção é uma faixa (`.band`) com no mínimo a altura da tela abaixo do cabeçalho, separada da anterior por uma borda verde grossa, e no desktop (a partir de 64rem) as faixas ficam presas no topo e a seguinte passa por cima. Quando uma faixa entra, a cópia coral do título e a chapa atrás das telas deslizam até o lugar: o encaixe das tintas, a única animação da página. Sem JavaScript ou com movimento reduzido, tudo vira rolagem comum e as tintas já chegam encaixadas.

O mundo recusa o portfólio escuro com grade de cartões: não há cartões, sombras difusas, cantos arredondados nem fundo escuro geral. A única faixa escura é a de Experiência, que é a tinta verde chapada, não um tema escuro.

**Key Characteristics:**
- Duas tintas (verde e coral) sobre papel creme, com falhas e grão.
- Faixas de altura de tela empilhadas, separadas por borda verde de 5px.
- Títulos gigantes em Dela Gothic One impressos em duas tintas fora de registro.
- Telas de produto montadas sobre chapas de cor deslocadas.
- Cantos retos em tudo; profundidade só por deslocamento de tinta.

## Colors
Paleta de impressão: duas tintas, um papel e dois tons claros das próprias tintas, sem cinzas intermediários.

### Primary
- **Tinta Verde** (`--tinta-2`, #14553a): a tinta de traço. Todo o texto, bordas das faixas, contorno das telas (4px), corpo dos botões, sublinhado do idioma atual, seleção de texto, barra de rolagem, chapa do celular no Dojo e, chapada, o fundo da faixa de Experiência.

### Secondary
- **Tinta Coral** (`--tinta-1`, #ff6b3d): a segunda passada. Cópia deslocada dos títulos (`.ink::before`), chapa padrão atrás das telas (`.plate`), camada de baixo do botão, sublinhado de hover no cabeçalho, retícula sobre o verde na Experiência e a chapa coral do retrato. Nunca é cor de texto legível nem marca de estado (2.5:1 sobre o papel).

### Tons das tintas
Os dois fundos de faixa não são cores novas: saem das tintas misturadas ao papel, em `global.css`.
- **Pêssego** (`--painel`, `color-mix(tinta-1 25%, papel)` ≈ #f7cfbf): painel dos retratos no Hero e no Contato, fundo da faixa do DSA Dojo.
- **Sálvia** (`--destaque`, `color-mix(tinta-2 20%, papel)` ≈ #c7d2c7): fundo da faixa do Finanças do Casal.

### Neutral
- **Papel** (`--papel`, #f4f1ea): creme quente. Fundo da página, do cabeçalho, do rodapé e das faixas sem fundo próprio; cor do texto sobre o verde.
- **Verde carregado** (`--tinta-2-escura`, `color-mix(tinta-2 85%, preto)`): o verde com mais tinta. Só aparece nas falhas escurecidas da faixa de Experiência e no botão pressionado. Preto e branco puros não são cores da página: o preto só entra nessa mistura, e o branco só como fundo atrás dos prints dentro de `.plate`.

### Named Rules
**The Duas Tintas Rule.** Só existem duas tintas: verde para ler, coral para imprimir por baixo. Texto legível sai sempre em `--tinta-2` (ou em `--papel` sobre o verde chapado); coral aparece apenas como camada decorativa, deslocada ou mascarada. Contrastes do texto: verde sobre papel 7.8:1, sobre pêssego 6.7:1, sobre sálvia ~5.6:1.

**The Multiplicação Rule.** Verde × coral multiplicado dá quase preto (#14240e), então as tintas só se multiplicam onde o resultado ainda lê como tinta: chapas sobre papel e pêssego (`multiply`, padrão do `.plate`) e o retrato. Sobre a sálvia, as chapas ficam em `mix-blend-mode: normal`; sobre o verde chapado, a retícula entra opaca (sem blend, opacidade 0.6).

## Typography
**Display Font:** Dela Gothic One (com fallback Asap, sans-serif), peso único 400, auto-hospedada. Grossa e compacta, faz o papel da letra de cartaz.
**Body Font:** Asap (fonte variável 100–900, sans-serif), usada em 500 no corpo e 700 em ênfase, navegação, botões e resumos. `font-synthesis: none`.

### Hierarchy
- **Display Hero** (400, clamp(2.75rem, min(8.5vw, 17svh), 10rem), 0.98, -0.035em): o nome no Hero, em duas linhas. No celular passa a clamp(2.75rem, 15vw, 8rem), e o painel do retrato a min(96vw, 42svh) com mínimo de 15rem, para os botões caberem na primeira tela mesmo com a barra do navegador.
- **Display** (400, clamp(2.5rem, min(6.6vw, 12svh), 7.5rem), 0.98, -0.035em): o título de cada faixa, sempre via `.ink`. Cada faixa pode ajustar o tamanho pela variável `--size` (Dojo, Experiência, Contato fazem isso), mantendo família, entrelinha e tracking.
- **Headline** (400, clamp(1.75rem, 3.6vw, 4rem), 1, -0.03em): nomes dos projetos na lista de Outros Projetos.
- **Title** (400, clamp(1.375rem, 2vw, 2rem), 1.1, -0.02em): subtítulos da faixa de Experiência (cargo, formação, estudando agora).
- **Lead** (Asap 700, clamp(1.375rem, min(2.5vw, 4.4svh), 2.75rem), 1.14): a frase de apresentação do Hero.
- **Summary** (Asap 700, clamp(1.25rem, 1.75vw, 1.75rem), 1.3): o resumo logo abaixo de cada título de faixa (`.summary`).
- **Body** (Asap 500, 1.125rem, 1.45): texto corrido, padrão do `body`.
- **Body List** (Asap 500, 1.0625rem, 1.38): listas de pontos dos projetos em destaque.
- **Label** (Asap 500, 1rem, 1.38): a linha de status ("o que falta") dos projetos, logo antes dos botões, para explicar o que existe antes de a pessoa procurar a ação.
- **Nav** (Asap 700, 1.125rem): links do cabeçalho e do rodapé; abaixo de 30rem, **Nav Compact** (0.9375rem) para caber a navegação e os idiomas numa linha.
- No celular (abaixo de 64rem), o **Lead** passa a clamp(1.375rem, 4vw, 2.25rem).

### Named Rules
**The Título em Duas Tintas Rule.** Todo título de faixa é `.ink` com `data-ink` igual ao texto: a cópia coral vive no pseudo-elemento (conteúdo alternativo vazio, fora da leitura), mascarada pelas falhas e deslocada (-0.055em, -0.05em). Títulos e parágrafos usam `text-wrap: balance` e `pretty`.

## Layout
- **Faixas:** cada seção é `.band` com `min-height: calc(100svh - var(--masthead))`, padding vertical clamp(2.5rem, 7svh, 5rem) e horizontal `--gutter` (clamp(1.125rem, 4.3vw, 5rem)), `overflow: clip` e borda superior de `--rule` (5px) em `--tinta-2`. O Hero e a 404 não têm borda superior.
- **Empilhamento:** a partir de 64rem, com JavaScript (classe `.stack` no `html`), as faixas ficam `position: sticky` sob o cabeçalho; uma faixa mais alta que a tela rola até o fim antes de parar (`--h` medido por ResizeObserver). Âncoras de navegação são `div.anchor` fora das faixas, e `scroll-padding-top` desconta o cabeçalho.
- **Cabeçalho:** faixa fina presa no topo, `--masthead` (3.75rem), fundo papel, navegação à esquerda e idiomas à direita.
- **Composição por faixa:** grades de duas colunas assimétricas em frações (37/54 no Finanças, 53/34 no Dojo, 6/3.6 na Experiência, 36/55 no Contato) com gaps em vw (5vw a 7vw). Painéis de retrato e telas sangram para a borda da faixa (posição absoluta no desktop, margem negativa de `--gutter` no celular).
- **Pontos de quebra observados:** 64rem (empilhamento e grades de duas colunas; o Hero também troca abaixo de 32rem de altura), 48rem (Outros Projetos e Experiência viram uma coluna), 30rem (cabeçalho compacto).
- **Ritmo:** grupos de ações com gap 1rem × 1.25rem; listas com gap 0.625rem; blocos de texto com gap clamp(0.5rem, 1.6svh, 1.25rem) nas faixas de projeto. Cada faixa deve caber em `--band-height` num notebook de 768px de altura; o título do Dojo usa clamp(2.75rem, min(8vw, 13svh), 10rem) por isso. Tamanhos de tela usam `svh` para respeitar a barra do navegador no celular.

## Elevation & Depth
Não há sombras (`box-shadow` não é usado em nenhum lugar). A profundidade é de impressão: camadas de tinta fora de registro, multiplicadas, sem desfoque.

**Shadow Vocabulary:** nenhum `box-shadow`. Os deslocamentos que existem são registro de tinta, não elevação:
- Chapa das telas (`.plate::before`): `translate: 14px -14px`, cor `--plate` (padrão `--tinta-1`), mascarada pelas falhas, multiplicada.
- Camada coral do botão (`.button::before`): `translate: -5px -5px`, volta a 0 no hover.
- Cópia coral do título (`.ink::before`): `translate: -0.055em -0.05em`. No celular a cópia entra de mais perto (`encaixe-titulo-curto`, -6vw -2.5vh) para não ler como um segundo título.
- Retrato: chapa coral deslocada (-1.2%, -0.7% do tamanho) sobre a chapa verde.

### Named Rules
**The Fora de Registro Rule.** Profundidade é tinta deslocada, nunca sombra com desfoque. Um deslocamento rígido só entra como uma das passadas de tinta (coral atrás de verde, chapa atrás de tela), com a cor de uma tinta ou de um tom dela, nunca preto ou cinza.

## Shapes
Cantos retos em tudo: não há `border-radius` no código. As bordas são grossas e verdes, em três espessuras: 5px entre faixas (`--rule`), 4px em volta das telas, 3px no botão de contorno e nas linhas da lista de Outros Projetos; 2px (papel misturado com verde) nas linhas da lista de áreas na Experiência. O retrato é recortado por máscaras de retícula (duas imagens, uma por tinta), e os sólidos recebem a máscara de falhas em ladrilho de 256px.

## Components

### Botões
Um bloco verde impresso sobre um bloco coral fora de registro.
- **`.button`:** altura mínima 3rem, padding 0.5rem 1.25rem, Asap 700, entrelinha 1.2, texto `--papel`, sem sublinhado. Duas camadas em pseudo-elementos: `::after` verde (`--tinta-2`) e `::before` coral deslocado -5px -5px. **Hover:** a camada coral desliza até o lugar (0.35s, `--ease`). **Active:** o verde escurece (`--tinta-2-escura`). **Focus:** contorno de 3px em `--tinta-2`, offset 4px (o `currentColor` do botão seria papel e sumiria no fundo).
- **`.button--line`:** mesmo tamanho, texto `--tinta-2`, borda de 3px verde, sem camada coral. **Hover:** fundo coral a 28%; **Active:** coral a 45%.
- Agrupados em `.actions` (flex com quebra, gap 1rem × 1.25rem). Links externos passam pelo componente `External`, que abre em nova aba e acrescenta um aviso só para leitores de tela.

### Navegação (cabeçalho)
Links Asap 700 com área mínima de 2.75rem, sublinhado transparente que aparece com 4px: coral no hover, verde no idioma atual e na seção que está na tela (`aria-current`, atualizado pela rolagem), porque o coral não tem contraste para marcar estado. Idiomas como siglas (PT, EN, ES) com o nome completo só para leitores de tela, com pelo menos 2.25rem de largura no cabeçalho compacto. Trocar de idioma preserva a seção atual.

### Rodapé
`Colophon`: tira de papel com o fio verde de 5px por cima, depois do Contato. Nome em Dela Gothic One, idiomas e "Voltar ao topo", com os mesmos sublinhados do cabeçalho. Fica fora do `main` (no layout), então a última faixa presa solta do topo antes de o rodapé chegar e nada é coberto.

### Contato
O e-mail é o canal principal: endereço grande, botão cheio "Enviar e-mail" (mailto) e, com JavaScript e acesso à área de transferência, um botão de contorno "Copiar" que confirma num `role="status"` ("Endereço copiado") ou avisa "Falha ao copiar o e-mail" quando a área de transferência recusa. O endereço tem área de toque de pelo menos 44px. Links externos sempre abrem em nova aba, para quem visita não perder o portfólio. LinkedIn, GitHub e o currículo são `.button--line`.

### Links de texto
Herdam a cor, sublinhado de 2px com offset 0.22em, engrossa para 4px no hover.

### Faixa (Signature)
`.band` com `--ground` como fundo e o grão do papel por cima. Variações observadas: papel (Hero, Outros Projetos, Contato), `--destaque` (Finanças), `--painel` (Dojo) e `--tinta-2` com texto papel (Experiência, que também ganha falhas escurecidas, um campo de retícula coral opaca (opacidade 0.6) no canto inferior direito, deslocado 22% para fora da faixa e esmaecido na borda de cima para que nenhum texto fique sobre os pontos densos e a cópia do título na mesma cor que a retícula mostra (`color-mix(tinta-1 60%, tinta-2)`), e inverte a cor de seleção e de foco).

### Título em duas tintas (Signature)
`.ink`: bloco com largura do conteúdo, quebra de linha preservada (`pre-line`), tipografia Display, cópia coral no `::before` (na Experiência, coral misturado ao verde, a cor da retícula). Em faixas que não são o Hero, a cópia entra pela rolagem (`encaixe-titulo`, de -8vw -3vh, view timeline `--faixa`, de `cover 0%` até `cover calc(100svh - var(--masthead) - 8svh)`, ou seja, termina pela distância rolada e já está encaixada quando o título chega à posição de leitura; no celular, `encaixe-titulo-curto`). O intervalo não usa `entry`: uma faixa presa no topo e mais alta que a tela nunca termina de entrar, e as tintas ficariam fora de registro sobre o texto. No Hero, entra no carregamento (1.1s, `--ease`).

### Chapa de tela (Signature)
`.plate`: imagem com borda de 4px verde e fundo branco, sobre uma chapa de cor deslocada 14px para a direita e para cima. A cor da chapa vem de `--plate` (coral por padrão; verde no celular do Dojo, para não se fundir à chapa coral da tela grande). No desktop o celular do Dojo fica ancorado na base da tela grande, para não ser cortado pela faixa. Entra pela rolagem com `encaixe-chapa`, no mesmo intervalo do título. Nas faixas com chapas (Finanças, Dojo), o bloco de texto fica com `z-index: 1`, então nenhuma chapa pinta sobre o texto, nem no meio do encaixe.

### Retrato em retícula
`Portrait`: duas camadas mascaradas por retículas (`.tinta-1` coral e `.tinta-2` verde), multiplicadas, dentro do painel pêssego (`--painel`) no Hero e no Contato, que abrem e fecham a página com a mesma moldura. Tamanho e posição vêm de quem usa (`--s`, `--at`). No Hero a chapa coral encaixa no carregamento.

### Lista de projetos
Outros Projetos: linhas separadas por bordas de 3px na cor do texto, duas colunas centradas na linha (nome em Headline, descrição) que viram uma coluna abaixo de 48rem. O nome é o único link do projeto (demo, ou código quando não há demo), com sublinhado coral só no hover e área de toque de pelo menos 44px. Todos os projetos seguem o mesmo padrão: nome e uma descrição, sem links extras.

## Do's and Don'ts

### Do:
- **Do** escrever todo texto legível em `--tinta-2` (#14553a), ou em `--papel` (#f4f1ea) sobre a faixa verde.
- **Do** fazer cada novo título de faixa com `.ink` e `data-ink`, ajustando só `--size`.
- **Do** separar seções com uma nova `.band`, com borda superior de 5px verde e fundo escolhido entre papel, `--destaque`, `--painel` ou `--tinta-2`.
- **Do** mostrar telas de produto dentro de `.plate`, com borda de 4px verde e chapa deslocada 14px.
- **Do** usar `.button` para a ação principal de um grupo e `.button--line` para as demais.
- **Do** manter o encaixe das tintas como a única animação, desligada com `prefers-reduced-motion: reduce`.
- **Do** usar `mix-blend-mode: normal` nas chapas coral quando o fundo for a sálvia `--destaque`, e nunca multiplicar coral sobre o verde chapado.
- **Do** derivar qualquer novo fundo claro das tintas com `color-mix` sobre o papel.

### Don't:
- **Don't** usar coral (`--tinta-1`) como cor de texto legível nem como único sinal de estado.
- **Don't** usar `box-shadow`, sombras com desfoque ou cantos arredondados.
- **Don't** introduzir cinzas, uma terceira tinta ou fundos claros que não saiam das tintas.
- **Don't** agrupar projetos em grade de cartões nem montar um tema escuro geral.
- **Don't** criar outra animação de entrada além do encaixe das tintas.
- **Don't** colocar um título fora de registro sem o pseudo-elemento: a cópia coral nunca é texto duplicado na página.
