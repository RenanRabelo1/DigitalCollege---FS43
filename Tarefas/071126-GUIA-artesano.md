# Guia passo a passo — Landing page Artesano (tarefa 071126)

Repositório da tarefa: https://github.com/dc-fullstack/landingpage-artesano
Pasta de trabalho: `C:\Users\renpo\Downloads\Estudos\Digital\Tarefas\071126`

> Deixe este guia **fora** da pasta `071126` até clonar: o `git clone` só
> funciona numa pasta vazia.

A ideia é você **digitar** cada bloco, não copiar e colar. Depois de cada
bloco vem a explicação do que cada linha faz. Ao fim de cada etapa tem um
commit.

> Todo o código deste guia foi testado no Chrome em 1280px, 600px, 375px e
> 320px antes de ir para cá.

---

## Sumário

- [Etapa 0 — Ferramentas](#etapa-0--ferramentas)
- [Etapa 1 — Fork e clone](#etapa-1--fork-e-clone)
- [Etapa 2 — Ler o material (e as pegadinhas)](#etapa-2--ler-o-material-e-as-pegadinhas)
- [Etapa 3 — Esqueleto do HTML](#etapa-3--esqueleto-do-html)
- [Etapa 4 — Variáveis, reset e base do CSS](#etapa-4--variáveis-reset-e-base-do-css)
- [Etapa 5 — Abertura (hero)](#etapa-5--abertura-hero)
- [Etapa 6 — Menu](#etapa-6--menu)
- [Etapa 7 — Peças reutilizáveis](#etapa-7--peças-reutilizáveis)
- [Etapa 8 — Estúdio](#etapa-8--estúdio)
- [Etapa 9 — Coleções (tabela)](#etapa-9--coleções-tabela)
- [Etapa 10 — Depoimento](#etapa-10--depoimento)
- [Etapa 11 — Galeria](#etapa-11--galeria)
- [Etapa 12 — Contato (formulário)](#etapa-12--contato-formulário)
- [Etapa 13 — Rodapé](#etapa-13--rodapé)
- [Etapa 14 — Responsivo](#etapa-14--responsivo)
- [Etapa 15 — Testar tudo](#etapa-15--testar-tudo)
- [Etapa 16 — Enviar e entregar](#etapa-16--enviar-e-entregar)

---

## Etapa 0 — Ferramentas

Você já tem o Git (2.45) e o GitHub CLI logado como `RenanRabelo1`. Falta só
conferir:

1. **VS Code** com a extensão **Live Server** (Ritwick Dey). Ela abre a
   página no navegador e recarrega sozinha a cada vez que você salva.
2. **Chrome** para testar. O DevTools (`F12`) tem o modo de celular
   (`Ctrl+Shift+M`), que você vai usar muito na Etapa 14.

---

## Etapa 1 — Fork e clone

### 1.1 Fazer o fork (cópia do repositório na sua conta)

**Pelo site:** abra https://github.com/dc-fullstack/landingpage-artesano,
clique em **Fork** (canto superior direito), deixe o dono como
`RenanRabelo1`, mantenha o nome `landingpage-artesano` e clique em
**Create fork**.

**Ou pelo terminal** (faz a mesma coisa):

```bash
gh repo fork dc-fullstack/landingpage-artesano --clone=false
```

- `gh repo fork` cria a cópia na sua conta do GitHub.
- `--clone=false` diz para **não** baixar ainda. Vamos baixar no lugar certo
  no próximo passo.

### 1.2 Clonar o seu fork dentro da pasta 071126

Abra o terminal (PowerShell ou Git Bash) e rode:

```bash
cd "C:\Users\renpo\Downloads\Estudos\Digital\Tarefas\071126"
```

```bash
git clone https://github.com/RenanRabelo1/landingpage-artesano.git .
```

- `cd` entra na pasta. As aspas protegem o caminho.
- `git clone <url> .` baixa o repositório. O **ponto no final** quer dizer
  "aqui dentro, nesta pasta", em vez de criar uma subpasta
  `landingpage-artesano`. Por isso a pasta precisa estar vazia (e hoje ela
  está).

Confira que deu certo:

```bash
git remote -v
```

Tem que aparecer `origin https://github.com/RenanRabelo1/landingpage-artesano.git`
(o **seu** fork, não o do `dc-fullstack`).

### 1.3 (Opcional) Ligar o repositório original como `upstream`

Se o professor atualizar o enunciado, você consegue puxar as mudanças:

```bash
git remote add upstream https://github.com/dc-fullstack/landingpage-artesano.git
```

### 1.4 Cuidado: repositório dentro de repositório

A pasta `Digital` também é um repositório Git. Então `071126` vira um
repositório **dentro** de outro. Isso funciona, mas **não rode `git add .` na
pasta `Digital`** depois disso, senão o Git de fora tenta registrar o de
dentro como "embedded repository". Trabalhe sempre com o terminal dentro de
`071126`. Se quiser blindar, adicione esta linha no `.gitignore` da pasta
`Digital`:

```
Tarefas/071126/
```

### 1.5 Abrir no VS Code

```bash
code .
```

---

## Etapa 2 — Ler o material (e as pegadinhas)

Antes de escrever código, leia nesta ordem, com a imagem de referência
aberta ao lado:

1. `README.md` — o que entregar e a ordem das seções.
2. `docs/02-briefing-do-cliente.md` — **todos os textos** e os dados da
   tabela. Copie os textos exatamente como estão.
3. `guia-de-estilo.md` e `docs/01-guia-de-estilo.md` — cores, fontes,
   medidas. O de `docs/` tem mais detalhes técnicos (link das fontes,
   valores de `filter`, `gap` dos campos).
4. `comportamento-interativo.md` — hover, foco, rolagem, celular.
5. `referencia-desktop.png` — como deve ficar.

**Pegadinhas que encontrei no repositório:**

- O README fala em `docs/03-briefing-do-cliente.md`, mas o arquivo se chama
  **`docs/02-briefing-do-cliente.md`**.
- Existe um arquivo `estudio-e-menu.txt` com um rascunho de HTML/CSS. **Não
  copie.** Ele tem vários problemas que o guia de estilo proíbe: `lang="en"`,
  cores escritas direto na regra (`#6a6a6a`), `height: 75vh`, imagens
  carregadas de URL do GitHub em vez da pasta `img/`, `href="#"` nos links,
  imagens sem `alt` e o erro de digitação "Ínicio".
- No menu da referência a ordem é *Início, Estúdio, Coleções, [A], Galeria,
  Depoimento, Contato*, mas na página o Depoimento vem **antes** da Galeria.
  Segui as duas coisas como estão.
- A seção Depoimento não mostra título na imagem, mas o README exige "um
  `h2` por seção". A solução é um `h2` escondido visualmente (Etapa 10).
- Alguns tamanhos não estão na tabela do guia (as três palavras da
  abertura, a linha da edição, o ano, a letra "A" do menu, a marca do
  rodapé). Para esses eu medi pela imagem de referência.

---

## Etapa 3 — Esqueleto do HTML

Na raiz do projeto (ao lado da pasta `img/`), crie dois arquivos vazios:
`index.html` e `style.css`.

### 3.1 O `<head>`

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Artesano · Estúdio de objetos</title>
  <meta name="description" content="Estúdio de objetos em barro, madeira e vidro. Edições curtas, vendidas por catálogo impresso.">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Jost:wght@300;400;500&display=swap">
  <link rel="stylesheet" href="style.css">
</head>
<body>

</body>
</html>
```

Linha por linha:

- `<!DOCTYPE html>` — avisa o navegador que é HTML5. Sem isso ele entra em
  "modo de compatibilidade" e o CSS se comporta diferente.
- `<html lang="pt-BR">` — o idioma da página. Leitores de tela usam isso para
  pronunciar certo, e o navegador para hifenizar e traduzir.
- `<meta charset="UTF-8">` — a codificação dos caracteres. Sem ela "ç", "ã"
  e "é" viram símbolos estranhos.
- `<meta name="viewport" ...>` — **essencial para o celular**. Sem ela o
  celular finge ter 980px de largura, encolhe a página, e as suas media
  queries nunca são ativadas.
- `<title>` — o texto da aba do navegador e do resultado no Google.
- `<meta name="description">` — o resumo que aparece embaixo do título no
  Google.
- Os dois `preconnect` — pedem para o navegador já abrir conexão com os
  servidores de fonte do Google antes de precisar deles. Deixa o
  carregamento mais rápido.
- O `link` das fontes — é o link exato do `docs/01-guia-de-estilo.md`.
  Carrega a **Cormorant Garamond** (serifada: pesos 300 e 400, e itálico 300)
  e a **Jost** (sem serifa: 300, 400, 500). O `display=swap` mostra o texto
  com uma fonte do sistema enquanto a do Google não chega, em vez de deixar
  a tela em branco.
- `<link rel="stylesheet" href="style.css">` — liga o seu CSS. Vem **depois**
  das fontes para poder usá-las.

### 3.2 Comentários marcando as 8 partes

Dentro do `<body>`, escreva só os comentários, para enxergar a estrutura:

```html
<body>

  <!-- 1. ABERTURA -->

  <!-- 2. MENU -->

  <main>
    <!-- 3. ESTÚDIO -->
    <!-- 4. COLEÇÕES -->
    <!-- 5. DEPOIMENTO -->
    <!-- 6. GALERIA -->
    <!-- 7. CONTATO -->
  </main>

  <!-- 8. RODAPÉ -->

</body>
```

Por que assim:

- A **abertura** vira um `<header>`: é o cabeçalho da página.
- O **menu** é um `<nav>` e fica **solto direto dentro do `<body>`**, não
  dentro do header. Isso é obrigatório para o `position: sticky` funcionar:
  um elemento sticky só gruda enquanto o pai dele está na tela. Se o pai
  fosse o header, o menu sumiria junto com ele.
- O conteúdo principal fica dentro de `<main>` (só pode existir um por
  página).
- O **rodapé** é um `<footer>`.

### Como vou nomear as classes (BEM simplificado)

- `.bloco` → o componente (ex.: `.hero`, `.menu`, `.peca`)
- `.bloco__parte` → uma parte dele (ex.: `.hero__titulo`, `.peca__foto`)
- `.bloco--variacao` → uma versão diferente (ex.: `.botao--contorno`)

Assim, olhando só o nome da classe, você sabe a que pedaço ela pertence.

**Commit:**

```bash
git add index.html style.css
```

```bash
git commit -m "Cria esqueleto do index.html e style.css"
```

---

## Etapa 4 — Variáveis, reset e base do CSS

Tudo nesta etapa vai no `style.css`.

### 4.1 Variáveis no `:root`

O guia exige: **toda cor vira variável, e nenhum hex aparece direto nas
regras**. `:root` é o elemento `<html>`; o que você declara nele vale para a
página toda.

```css
/* =========================================================
   1. VARIÁVEIS
   ========================================================= */
:root {
  /* Fundos */
  --branco: #ffffff;
  --cinza-claro: #f4f4f5;
  --grafite: #1f2124;
  --breu: #16181a;

  /* Texto */
  --tinta: #1c1c1c;
  --cinza-medio: #6a6a6a;
  --cinza-tenue: #9a9a9a;
  --neve: #ededed;
  --tinta-suave: #3a3a3a;
  --cinza-hover: #8a8a8a;

  /* Linhas e traços */
  --cinza-linha: #ededed;
  --cinza-campo: #dcdcdc;
  --cinza-traco: #c4c4c4;
  --bronze: #9d938c;
  --grafite-claro: #2c2f33;
  --grafite-mais-claro: #3a3d41;
  --cinza-risco: #6f7276;
  --cinza-barra: #85888c;

  /* Acento */
  --salvia-claro: #e7ebdf;
  --salvia-medio: #68764f;
  --salvia-escuro: #2f3524;

  /* Fontes */
  --fonte-serifa: "Cormorant Garamond", Georgia, serif;
  --fonte-sans: "Jost", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  /* Espaçamento entre letras */
  --letra-titulo: 0.14em;
  --letra: 0.26em;
  --letra-larga: 0.40em;

  /* Cantos */
  --raio-campo: 2px;
  --raio-botao: 999px;

  /* Medidas */
  --largura-max: 1080px;
  --altura-menu: 68px;
  --lateral: 64px;
  --secao-hero: 120px;
  --secao-estudio: 128px;
  --secao: 104px;
  --secao-rodape: 54px;
  --gap-galeria: 26px;
  --gap-form: 34px;

  --transicao: 0.2s ease;
}
```

O que entender aqui:

- `--nome: valor;` cria uma variável (o nome oficial é *custom property*).
  Para usar: `color: var(--tinta);`.
- **Cores:** uma variável para cada linha das tabelas do guia. `--neve` e
  `--cinza-linha` têm o mesmo valor (`#ededed`), mas são papéis diferentes
  (texto × borda). Se um dia a borda mudar, você muda só uma.
- **Fontes:** cada variável tem a fonte do Google e depois as "de reserva".
  Sem internet, a serifada vira Georgia e a sem serifa vira a fonte do
  sistema (`system-ui` = Segoe UI no Windows, San Francisco no Mac).
- **Espaçamento entre letras:** só três valores para a página inteira, como
  o guia pede. Em `em` porque `em` é relativo ao tamanho da fonte do próprio
  elemento: `0.26em` numa letra de 10px dá 2,6px, numa de 11px dá 2,86px.
  Um valor serve para todos os tamanhos.
- **Medidas que mudam com a tela** (`--lateral`, `--secao`...) também são
  variáveis. Na Etapa 14 você vai ver o truque: nas media queries basta
  **trocar o valor da variável**, e todas as regras que a usam se ajustam
  sozinhas.
- `--altura-menu` aparece em dois lugares (altura do menu e
  `scroll-margin-top`). Por isso é variável: muda num lugar só.
- `--raio-botao: 999px` — um raio enorme faz qualquer botão virar pílula,
  seja qual for a altura dele.

### 4.2 Reset

```css
/* =========================================================
   2. RESET E BASE
   ========================================================= */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
```

- `*` pega **todos** os elementos; `*::before` e `*::after` pegam também os
  pseudo-elementos (vamos usar vários).
- `box-sizing: border-box` — faz a `width` incluir o `padding` e a `border`.
  Sem isso, um campo com `width: 100%` + `padding: 14px` + `border: 1px`
  ficaria com 100% + 30px e vazaria da tela.
- `margin: 0; padding: 0;` — zera os espaços que o navegador coloca sozinho
  em `h1`, `p`, `ul`, `figure`... Você passa a controlar todo o espaço.

### 4.3 Rolagem suave

```css
html {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

- `scroll-behavior: smooth` — ao clicar num link `#estudio`, a página
  desliza até lá em vez de pular (pedido no documento de comportamento).
- `prefers-reduced-motion: reduce` — algumas pessoas ativam no sistema
  "reduzir movimento" (enjoo, labirintite). Para elas, desligamos o
  deslizar.

### 4.4 Base do texto

```css
body {
  font-family: var(--fonte-sans);
  font-weight: 300;
  font-size: 16px;
  line-height: 1.85;
  color: var(--tinta);
  background-color: var(--branco);
}
```

- O `body` define o padrão que **todos herdam**: Jost, peso 300 (leve, a "voz
  da marca"), 16px, altura de linha 1.85 (parágrafo bem arejado, como o
  guia pede) e cor tinta.
- `line-height` sem unidade (`1.85`, não `1.85em`) é multiplicado pelo
  tamanho da fonte de **cada** elemento. É a forma recomendada.

### 4.5 Imagens, listas, links, campos

```css
img {
  display: block;
  max-width: 100%;
}

ul {
  list-style: none;
}

a {
  color: inherit;
  text-decoration: none;
  transition: color var(--transicao);
}

a:hover {
  color: var(--cinza-hover);
}

button,
input,
textarea {
  font: inherit;
  color: inherit;
}
```

- `img { display: block }` — imagens são `inline` por padrão e deixam um
  vãozinho de ~4px embaixo (espaço reservado para letras como "g" e "p").
  `block` remove.
- `max-width: 100%` — a imagem nunca fica mais larga que a caixa dela.
- `list-style: none` — tira as bolinhas das listas (menu, etapas, galeria).
- `a { color: inherit }` — o link pega a cor do texto em volta, em vez do
  azul/roxo padrão. O guia pede links "na cor do texto comum".
- `transition: color .2s` — a troca de cor no hover acontece suave.
- `a:hover` — **qualquer** link com o mouse em cima fica cinza de hover.
- `font: inherit` em botões e campos — por padrão eles **não** herdam a
  fonte da página (usam Arial 13px). Isso corrige.

### 4.6 Foco e seleção

```css
:focus-visible {
  outline: 1px solid var(--tinta);
  outline-offset: 3px;
}

::selection {
  background-color: var(--tinta);
  color: var(--branco);
}
```

- `:focus-visible` — aparece quando você navega com **Tab** (teclado), mas
  não quando clica com o mouse. Trocamos o contorno azul do navegador por
  uma linha fina de 1px na cor tinta, afastada 3px. **Nunca remova o foco
  sem colocar outro no lugar**: quem usa só teclado se perde.
- `::selection` — a cor do texto quando você seleciona com o mouse.

**Commit:**

```bash
git add style.css
```

```bash
git commit -m "Adiciona variáveis, reset e estilos base"
```

---

## Etapa 5 — Abertura (hero)

### 5.1 HTML

No lugar do comentário `<!-- 1. ABERTURA -->`:

```html
  <!-- 1. ABERTURA -->
  <header class="hero" id="inicio">
    <img class="hero__foto" src="img/hero-atelie.jpg" alt="Artesão moldando uma peça de barro no torno, dentro do ateliê">
    <div class="hero__veu" aria-hidden="true"></div>

    <div class="hero__conteudo">
      <h1 class="hero__titulo">Artesano</h1>
      <p class="hero__palavras">
        <span>Matéria</span>
        <span class="hero__barra" aria-hidden="true">|</span>
        <span>Luz</span>
        <span class="hero__barra" aria-hidden="true">|</span>
        <span>Espaço</span>
      </p>
      <p class="hero__edicao">Estúdio de objetos | Edição de inverno</p>
      <p class="hero__ano">— 2026 —</p>
    </div>
  </header>
```

- `id="inicio"` — o alvo dos links "Início" e "Voltar ao topo".
- A foto entra como `<img>` (não como `background-image`) porque ela é
  conteúdo e precisa de `alt`. O `alt` descreve **o que se vê**, não "foto
  do hero".
- `hero__veu` — uma `div` vazia que vai ser a camada escura por cima da
  foto. `aria-hidden="true"` esconde ela de leitores de tela (é só
  decoração).
- `<h1>` — **um só por página**, e aqui é o nome do estúdio. Escrevo
  "Artesano" normal; quem deixa em CAIXA ALTA é o CSS (`text-transform`).
  Assim o leitor de tela não soletra "A-R-T-E-S-A-N-O".
- As barras `|` estão em `span` próprio para receber outra cor, e também
  com `aria-hidden` para o leitor não dizer "barra vertical".

### 5.2 CSS

```css
/* =========================================================
   4. ABERTURA (HERO)
   ========================================================= */
.hero {
  position: relative;
  min-height: 640px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--secao-hero) var(--lateral);
  background-color: var(--breu);
  color: var(--neve);
  text-align: center;
  overflow: hidden;
}
```

- `position: relative` — vira a **referência** para os filhos com
  `position: absolute` (foto e véu). Sem isso eles se posicionariam em
  relação à página inteira.
- `min-height: 640px` — altura mínima fixa (o guia explica: não usar `vh`
  para o menu não sumir num notebook de tela baixa). É `min-` para poder
  crescer se o texto precisar.
- `display: flex` + `align-items: center` + `justify-content: center` —
  centraliza o conteúdo na vertical e na horizontal.
- `padding: var(--secao-hero) var(--lateral)` — 120px em cima/embaixo e 64px
  nas laterais (dois valores no `padding` = "vertical horizontal").
- `background-color: var(--breu)` — a cor que aparece enquanto a foto
  carrega.
- `overflow: hidden` — corta qualquer coisa que passe da caixa.

```css
.hero__foto {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: contrast(1.06) brightness(0.82);
}
```

- `position: absolute` + `inset: 0` — a foto sai do fluxo e gruda nas 4
  bordas do `.hero` (`inset: 0` é o atalho de `top:0; right:0; bottom:0;
  left:0`).
- `z-index: 0` — camada de baixo.
- `object-fit: cover` — preenche a caixa inteira **sem esticar**: corta o
  que sobra, como o "recortar" de um editor de foto.
- `filter` — os valores exatos do guia: um pouco mais de contraste e 18%
  mais escura.

```css
.hero__veu {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(to bottom,
      color-mix(in srgb, var(--breu) 55%, transparent),
      color-mix(in srgb, var(--breu) 20%, transparent) 45%,
      color-mix(in srgb, var(--breu) 70%, transparent)),
    radial-gradient(ellipse at center,
      transparent 40%,
      color-mix(in srgb, var(--breu) 60%, transparent));
}
```

- Fica na camada 1, acima da foto.
- `background` aceita **várias camadas separadas por vírgula**; a primeira
  fica por cima. Aqui são as "duas camadas de escurecimento" do guia:
  - `linear-gradient(to bottom, ...)` — escuro em cima, mais claro no meio
    (45%) e bem escuro embaixo.
  - `radial-gradient(ellipse at center, ...)` — transparente no centro e
    escurecendo nas bordas (efeito "vinheta").
- `color-mix(in srgb, var(--breu) 55%, transparent)` — mistura a cor Breu
  com transparente: dá o Breu com 55% de opacidade. É a forma de usar **a
  variável** com transparência sem escrever um hex novo na regra.

```css
.hero__conteudo {
  position: relative;
  z-index: 2;
}
```

- `z-index` só funciona em elemento posicionado, por isso o
  `position: relative`. Camada 2 = texto por cima de tudo.

```css
.hero__titulo {
  font-weight: 400;
  font-size: 84px;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: var(--letra-titulo);
}
```

- O nome do estúdio é **sem serifa, peso 400** (guia). A fonte já vem do
  `body`, então não preciso repetir.
- `text-transform: uppercase` — mostra em maiúsculas sem mudar o HTML.
- `letter-spacing: 0.14em` — o espaço menor, porque texto grande precisa de
  menos respiro.

```css
.hero__palavras {
  display: inline-flex;
  align-items: center;
  gap: 28px;
  margin-top: 28px;
  padding: 2px 10px;
  background-color: color-mix(in srgb, var(--branco) 6%, transparent);
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
}

.hero__palavras::before,
.hero__palavras::after {
  content: "";
  width: 48px;
  height: 1px;
  background-color: var(--cinza-risco);
}

.hero__barra {
  color: var(--cinza-barra);
}
```

- `inline-flex` — vira flex (itens lado a lado com `gap`), mas a caixa só
  ocupa a largura do conteúdo, então a faixa translúcida fica do tamanho
  das palavras.
- `gap: 28px` — espaço igual entre cada item (palavras, barras e riscos).
- `background-color: color-mix(... branco 6% ...)` — a "faixa branca bem
  translúcida, quase imperceptível".
- **Pseudo-elementos** `::before` e `::after` — criam dois elementos "de
  mentira", um antes e um depois do conteúdo, sem tocar no HTML.
  - `content: ""` é **obrigatório**; sem ele o pseudo-elemento não existe.
  - Como o pai é flex, eles viram itens flex: um risco de 48×1px de cada
    lado das palavras.

```css
.hero__edicao {
  margin-top: 36px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
}

.hero__ano {
  margin-top: 20px;
  font-size: 12px;
  letter-spacing: var(--letra-larga);
}
```

- O ano usa o espaçamento largo `0.40em` (um dos "dois acentos largos" do
  guia).

**Teste:** salve e abra com o Live Server (botão direito no `index.html` →
*Open with Live Server*). A foto deve aparecer escurecida, com o texto
centralizado.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Cria a abertura com foto, véu e textos"
```

---

## Etapa 6 — Menu

### 6.1 HTML

No lugar de `<!-- 2. MENU -->`:

```html
  <!-- 2. MENU -->
  <nav class="menu" aria-label="Navegação principal">
    <ul class="menu__lista">
      <li><a class="menu__link" href="#inicio">Início</a></li>
      <li><a class="menu__link" href="#estudio">Estúdio</a></li>
      <li><a class="menu__link" href="#colecoes">Coleções</a></li>
      <li class="menu__item-marca">
        <a class="menu__marca" href="#inicio" aria-label="Artesano, voltar ao topo">A</a>
      </li>
      <li><a class="menu__link" href="#galeria">Galeria</a></li>
      <li><a class="menu__link" href="#depoimento">Depoimento</a></li>
      <li><a class="menu__link" href="#contato">Contato</a></li>
    </ul>
  </nav>
```

- `<nav>` com `aria-label` — leitores de tela anunciam "Navegação
  principal".
- Menu é uma **lista** (`ul > li > a`): são vários itens do mesmo tipo.
- `href="#estudio"` — o `#` seguido de um `id` faz o link rolar até o
  elemento com aquele `id` na mesma página. Cada seção vai ter o `id`
  correspondente.
- O "A" é um link para o topo. Como o texto dele é só "A", o `aria-label`
  diz o que ele faz de verdade.
- `menu__item-marca` no `li` — vamos precisar dele no celular para mudar o
  quadrado de lugar.

### 6.2 CSS

```css
/* =========================================================
   5. MENU
   ========================================================= */
.menu {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--branco);
  border-bottom: 1px solid var(--cinza-linha);
}
```

- `position: sticky` + `top: 0` — o menu fica no lugar normal (abaixo da
  abertura) até a rolagem chegar nele; daí **gruda no topo** da tela.
- `z-index: 100` — fica por cima de todo o resto ao rolar.
- `background-color` — **obrigatório**: sem fundo, o conteúdo apareceria
  por trás do menu transparente.

```css
.menu__lista {
  max-width: var(--largura-max);
  min-height: var(--altura-menu);
  margin: 0 auto;
  padding: 0 var(--lateral);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px 32px;
}
```

- `max-width: 1080px` + `margin: 0 auto` — limita a largura e centraliza
  (`auto` nas laterais divide a sobra igualmente).
- `min-height: 68px` — a altura da barra.
- `display: flex` — os `li` ficam lado a lado.
- `flex-wrap: wrap` — se não couberem, quebram para a linha de baixo
  (pedido para o tablet).
- `justify-content: center` — centraliza na horizontal;
  `align-items: center` — na vertical.
- `gap: 4px 32px` — 4px entre linhas, 32px entre colunas.

```css
.menu__link {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
}

.menu__marca {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid currentColor;
  font-size: 16px;
  letter-spacing: 0.04em;
}
```

- `.menu__marca` precisa de `display: flex` porque `<a>` é `inline`, e
  `inline` ignora `width` e `height`. O flex também centraliza a letra.
- `border: 1px solid currentColor` — **o truque do guia**: `currentColor`
  é "a cor do texto deste elemento". No hover, a regra `a:hover` muda a cor
  do texto para cinza, e a borda acompanha sozinha. Borda e letra clareiam
  juntas, sem escrever regra de hover extra.
- `letter-spacing: 0.04em` — a exceção do guia, para a letra sozinha ficar
  no centro do quadro.

**Teste:** role a página. O menu deve grudar no topo quando chegar lá.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona menu que gruda no topo com quadro da inicial"
```

---

## Etapa 7 — Peças reutilizáveis

Antes das seções, crie as classes que se repetem. No CSS, logo **depois** do
bloco "2. RESET E BASE" e **antes** do bloco do hero:

```css
/* =========================================================
   3. PEÇAS REUTILIZÁVEIS
   ========================================================= */
.visualmente-oculto {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
```

- Esconde da **tela**, mas mantém para o **leitor de tela**. `display: none`
  não serve, porque esconde de todo mundo. Vamos usar no `h2` do
  depoimento.

```css
.secao {
  padding: var(--secao) var(--lateral);
  scroll-margin-top: var(--altura-menu);
}
```

- Toda seção do `main` vai ter a classe `secao`: 104px em cima/embaixo,
  64px nas laterais.
- `scroll-margin-top: 68px` — quando um link `#algo` rola até a seção, ela
  para **68px abaixo** do topo, ou seja, logo abaixo do menu. Sem isso o
  título fica escondido atrás do menu grudado.

```css
.titulo-secao {
  font-family: var(--fonte-serifa);
  font-weight: 300;
  font-size: 44px;
  line-height: 1.2;
  text-align: center;
}

.titulo-secao::after {
  content: "";
  display: block;
  width: 48px;
  height: 1px;
  margin: 28px auto 0;
  background-color: var(--cinza-traco);
}
```

- Todos os `h2` usam a mesma classe, então mudam juntos nas media queries.
- `::after` cria o **tracinho** de 48×1px embaixo do título, sem HTML extra.
  `display: block` faz ele ir para a linha de baixo; `margin: 28px auto 0`
  dá 28px de distância e centraliza.

```css
.texto {
  max-width: 52ch;
  margin: 32px auto 0;
  text-align: center;
  color: var(--cinza-medio);
}
```

- `ch` é a largura do caractere "0" da fonte. `52ch` ≈ 52 caracteres por
  linha: o guia pede no máximo ~60, porque linha muito longa cansa a leitura.

```css
.rotulo {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  color: var(--cinza-tenue);
}
```

- Os rótulos do formulário (Nome, E-mail...).

```css
.botao {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 46px;
  border: 1px solid transparent;
  border-radius: var(--raio-botao);
  font-size: 10px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  cursor: pointer;
  transition: background-color var(--transicao), color var(--transicao), border-color var(--transicao);
}
```

- A base dos dois botões. `min-height: 48px` é o tamanho mínimo para o dedo
  acertar no celular.
- `border: 1px solid transparent` — já reserva o espaço da borda. Assim,
  quando a borda aparecer no hover, o botão não "pula" 1px.
- `border-radius: 999px` — pílula.
- `transition` lista as três propriedades que mudam no hover, todas em .2s.

```css
.botao--principal {
  background-color: var(--tinta);
  border-color: var(--tinta);
  color: var(--branco);
}

.botao--principal:hover {
  background-color: var(--branco);
  color: var(--tinta);
}

.botao--contorno {
  border-color: var(--salvia-claro);
  color: var(--salvia-claro);
}

.botao--contorno:hover {
  background-color: var(--branco);
  border-color: var(--branco);
  color: var(--grafite);
}
```

- Principal: escuro → no hover inverte para branco com texto escuro; a
  borda continua tinta (fica "visível", como o comportamento pede).
- Contorno: só borda sálvia → no hover fundo branco e texto grafite.
- **Por que o hover do botão ganha do `a:hover` geral?** Especificidade:
  `.botao--contorno:hover` tem classe + pseudo-classe (0,2,0) e `a:hover`
  tem elemento + pseudo-classe (0,1,1). Classe pesa mais que elemento.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Cria classes reutilizáveis de seção, título, texto e botões"
```

---

## Etapa 8 — Estúdio

### 8.1 HTML

No lugar de `<!-- 3. ESTÚDIO -->`:

```html
    <!-- 3. ESTÚDIO -->
    <section class="secao estudio" id="estudio">
      <div class="estudio__manifesto">
        <h2 class="titulo-secao">Fazemos objetos que duram mais que nós.</h2>
        <p class="texto">Um estúdio pequeno em uma rua sem saída: barro, madeira e vidro trabalhados devagar, em edições curtas. Cada peça sai numerada, assinada e com o nome de quem a fez no verso.</p>
      </div>

      <ul class="etapas">
        <li class="etapa">
          <img class="etapa__icone" src="img/icone-materia.svg" alt="">
          <span class="etapa__nome">Matéria</span>
        </li>
        <li class="etapa">
          <img class="etapa__icone" src="img/icone-desenho.svg" alt="">
          <span class="etapa__nome">Desenho</span>
        </li>
        <li class="etapa">
          <img class="etapa__icone" src="img/icone-forma.svg" alt="">
          <span class="etapa__nome">Fôrma</span>
        </li>
        <li class="etapa">
          <img class="etapa__icone" src="img/icone-entrega.svg" alt="">
          <span class="etapa__nome">Entrega</span>
        </li>
      </ul>
    </section>
```

- `class="secao estudio"` — duas classes: a genérica (padding,
  scroll-margin) e a específica (fundo cinza).
- `alt=""` (vazio, mas **presente**) — o guia diz que os ícones são
  decorativos, porque o nome escrito embaixo já diz o que é. `alt` vazio
  avisa o leitor de tela para pular. **Não** é o mesmo que não ter `alt`
  (sem `alt` o leitor lê o nome do arquivo).
- As 4 etapas são uma lista: 4 itens iguais.

### 8.2 CSS

```css
/* =========================================================
   6. ESTÚDIO
   ========================================================= */
.estudio {
  padding-top: var(--secao-estudio);
  padding-bottom: var(--secao-estudio);
  background-color: var(--cinza-claro);
}

.estudio__manifesto {
  max-width: 780px;
  margin: 0 auto;
}
```

- O Estúdio tem padding vertical próprio (128px), maior que as outras
  seções. Como esta regra vem depois de `.secao` no CSS, sobrescreve só o
  vertical.
- `780px` — a largura de leitura do manifesto (guia).

```css
.etapas {
  max-width: var(--largura-max);
  margin: 88px auto 0;
  display: flex;
  flex-wrap: wrap;
  row-gap: 56px;
}

.etapa {
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}
```

- `.etapas` com flex: as 4 etapas lado a lado.
- `flex: 1 1 0` — atalho de `flex-grow: 1; flex-shrink: 1; flex-basis: 0`.
  Quer dizer: "comece com largura 0 e divida o espaço **igualmente**". As
  4 ficam com exatamente 25% cada.
- `row-gap: 56px` — só é usado no tablet, quando elas quebram em 2 linhas.
- Dentro de cada `.etapa`, outro flex, agora em **coluna**: ícone em cima,
  nome embaixo, tudo centralizado.

```css
.etapa__icone {
  width: 34px;
  height: 34px;
}

.etapa__nome {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  color: var(--cinza-medio);
}

.etapa__nome::before {
  content: "";
  display: block;
  width: 26px;
  height: 1px;
  margin: 18px auto 16px;
  background-color: var(--bronze);
}
```

- O tracinho menor (26px, bronze) entre o ícone e o nome é um `::before` do
  nome: aparece **antes** do texto, como bloco, com 18px acima e 16px
  abaixo.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona seção Estúdio com manifesto e quatro etapas"
```

---

## Etapa 9 — Coleções (tabela)

### 9.1 HTML

```html
    <!-- 4. COLEÇÕES -->
    <section class="secao colecoes" id="colecoes">
      <div class="colecoes__conteudo">
        <h2 class="titulo-secao">Quatro coleções, uma por estação</h2>

        <div class="tabela-rolagem" role="region" aria-label="Edições abertas" tabindex="0">
          <table class="tabela">
            <caption>Edições abertas</caption>
            <thead>
              <tr>
                <th scope="col">Coleção</th>
                <th scope="col">Peça</th>
                <th scope="col">Edição</th>
                <th scope="col">Prazo</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Névoa</td><td>Vaso baixo</td><td>40 un.</td><td>3 semanas</td></tr>
              <tr><td>Névoa</td><td>Prato fundo</td><td>60 un.</td><td>3 semanas</td></tr>
              <tr><td>Sal</td><td>Luminária de mesa</td><td>25 un.</td><td>5 semanas</td></tr>
              <tr><td>Sal</td><td>Espelho oval</td><td>18 un.</td><td>6 semanas</td></tr>
              <tr><td>Ferro</td><td>Banco de canto</td><td>12 un.</td><td>8 semanas</td></tr>
              <tr><td>Ferro</td><td>Cabideiro alto</td><td>20 un.</td><td>7 semanas</td></tr>
              <tr><td>Vento</td><td>Móbile de vidro</td><td>30 un.</td><td>4 semanas</td></tr>
            </tbody>
          </table>
        </div>

        <div class="colecoes__notas">
          <p>Abrimos as encomendas quatro vezes por ano e fechamos quando a edição acaba. Nada é refeito depois: o molde é quebrado e a coleção seguinte começa do papel em branco.</p>
          <p>Os prazos acima contam a partir da confirmação. O frete é combinado peça a peça, porque nenhuma delas viaja igual.</p>
        </div>

        <a class="botao botao--contorno" href="#contato">Pedir o catálogo</a>
      </div>
    </section>
```

- `.tabela-rolagem` — uma caixa em volta da tabela que vai rolar **de lado**
  no celular. Os três atributos:
  - `role="region"` + `aria-label` — o leitor de tela anuncia a área.
  - `tabindex="0"` — deixa a caixa focável com Tab, para quem usa teclado
    conseguir rolar com as setas.
- `<caption>` — o título da tabela ("EDIÇÕES ABERTAS" na referência). É o
  jeito semântico: fica ligado à tabela.
- `<thead>` (cabeçalho) e `<tbody>` (corpo) — exigidos no README.
- `<th scope="col">` — célula de cabeçalho; `scope="col"` diz que ela é o
  título **da coluna** abaixo dela.
- `<tr>` = linha (*table row*), `<td>` = célula de dado (*table data*).
- O botão é um `<a>`, não `<button>`: ele **leva** para outro lugar (o
  formulário). `button` é para **fazer** algo (enviar).

### 9.2 CSS

```css
/* =========================================================
   7. COLEÇÕES
   ========================================================= */
.colecoes {
  background-color: var(--grafite);
  color: var(--salvia-claro);
}

.colecoes__conteudo {
  max-width: 880px;
  margin: 0 auto;
  text-align: center;
}

.colecoes .titulo-secao {
  color: var(--neve);
}

.colecoes .titulo-secao::after {
  display: none;
}

.colecoes :focus-visible {
  outline-color: var(--neve);
}
```

- `.colecoes .titulo-secao` (com espaço) = "um `.titulo-secao` **dentro**
  de `.colecoes`". Muda só este título para claro, sem afetar os outros.
- Na referência este título não tem tracinho, então escondo o `::after`.
- O contorno de foco é cor tinta, que sumiria no fundo escuro. Aqui ele
  vira claro.

```css
.tabela-rolagem {
  margin-top: 40px;
  overflow-x: auto;
}

.tabela {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  text-align: left;
  font-size: 14px;
}
```

- **O par que faz a rolagem lateral:**
  - `.tabela { min-width: 560px }` — a tabela se recusa a ficar mais
    estreita que 560px (em vez de espremer as colunas).
  - `.tabela-rolagem { overflow-x: auto }` — se a tabela passar da largura
    da caixa, aparece a barra de rolagem **só nela**. A página continua
    sem rolar de lado.
- `border-collapse: collapse` — junta as bordas das células numa linha só
  (o padrão é cada célula ter a sua, com espaço entre elas).
- `text-align: left` — a seção está centralizada; a tabela volta para a
  esquerda.

```css
.tabela caption {
  margin-bottom: 20px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  color: var(--cinza-tenue);
}

.tabela th {
  padding: 0 16px 14px 0;
  border-bottom: 1px solid var(--grafite-mais-claro);
  font-size: 10px;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: var(--letra);
}

.tabela td {
  padding: 16px 16px 16px 0;
}
```

- `th { font-weight: 400 }` — **importante**: o navegador deixa `th` em
  negrito (700). O guia proíbe peso acima de 400.
- O cabeçalho tem a divisória "grafite mais claro".
- `padding` com 4 valores segue o relógio: cima, direita, baixo, esquerda.

```css
.tabela tbody tr:not(:last-child) td {
  border-bottom: 1px solid var(--grafite-claro);
}

.tabela th:nth-child(n + 3),
.tabela td:nth-child(n + 3) {
  white-space: nowrap;
}
```

- `tr:not(:last-child)` — "toda linha que **não** é a última". Assim todas
  ganham divisória, menos a última (pedido no guia).
- `:nth-child(n + 3)` — "do 3º filho em diante" (n = 0 → 3, n = 1 → 4...).
  São as colunas Edição e Prazo.
- `white-space: nowrap` — proíbe quebrar linha: "3 semanas" nunca vira
  "3" em cima e "semanas" embaixo.

```css
.colecoes__notas {
  max-width: 54ch;
  margin: 32px auto 0;
  font-size: 14px;
}

.colecoes .botao--contorno {
  margin-top: 48px;
}
```

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona seção Coleções com tabela e botão de contorno"
```

---

## Etapa 10 — Depoimento

### 10.1 HTML

```html
    <!-- 5. DEPOIMENTO -->
    <section class="secao depoimento" id="depoimento">
      <h2 class="visualmente-oculto">Depoimento</h2>
      <figure class="depoimento__figura">
        <blockquote class="depoimento__citacao">
          <p>“Comprei uma peça pensando em decorar uma prateleira. Ela virou a coisa que eu pego todos os dias, e é a única da casa que eu saberia descrever de olhos fechados.”</p>
        </blockquote>
        <figcaption class="depoimento__assinatura">— Marina Álvares, coleção Névoa</figcaption>
      </figure>
    </section>
```

- O `h2` existe (o README pede um por seção, e quem usa leitor de tela
  navega pelos títulos), mas fica invisível com `.visualmente-oculto`.
- `<blockquote>` — o elemento certo para citação.
- `<figure>` + `<figcaption>` — o padrão do HTML para "citação + quem
  disse".
- Use as aspas curvas `“ ”` (do briefing), não as retas `" "`.

### 10.2 CSS

```css
/* =========================================================
   8. DEPOIMENTO
   ========================================================= */
.depoimento__figura {
  max-width: 720px;
  margin: 0 auto;
}

.depoimento__citacao {
  font-family: var(--fonte-serifa);
  font-style: italic;
  font-weight: 300;
  font-size: 23px;
  line-height: 1.7;
  color: var(--tinta-suave);
}

.depoimento__assinatura {
  margin-top: 24px;
  text-align: center;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  color: var(--salvia-medio);
}
```

- Serifada, itálica, peso 300 — por isso o link das fontes pede `1,300`
  (itálico 300). Sem ele o navegador "inclina" a fonte normal, e fica feio.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona depoimento"
```

---

## Etapa 11 — Galeria

### 11.1 HTML

```html
    <!-- 6. GALERIA -->
    <section class="secao galeria" id="galeria">
      <h2 class="titulo-secao">Peças recentes</h2>

      <ul class="galeria__lista">
        <li class="peca">
          <figure>
            <img class="peca__foto" src="img/peca-tigela.jpg" alt="Tigela funda de grês claro, vista de lado sobre um pano branco">
            <figcaption class="peca__legenda">
              <span class="peca__nome">Tigela funda</span>
              <span class="peca__material">Névoa · grês</span>
            </figcaption>
          </figure>
        </li>
        <li class="peca">
          <figure>
            <img class="peca__foto" src="img/peca-assento.jpg" alt="Assentos de madeira de três pés expostos lado a lado sobre um tablado branco">
            <figcaption class="peca__legenda">
              <span class="peca__nome">Assento de três pés</span>
              <span class="peca__material">Ferro · madeira</span>
            </figcaption>
          </figure>
        </li>
        <li class="peca">
          <figure>
            <img class="peca__foto" src="img/peca-secagem.jpg" alt="Tigelas de barro cru secando em prateleiras de madeira no ateliê">
            <figcaption class="peca__legenda">
              <span class="peca__nome">Tigelas em secagem</span>
              <span class="peca__material">Névoa · ateliê</span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </section>
```

- Cada peça é `figure` (foto) + `figcaption` (legenda), como o README pede.
- O ponto do meio `·` vem do briefing (no Windows: `Alt+0183`, ou copie do
  briefing).
- Os `alt` descrevem a foto. Abra cada imagem e reescreva com o que você
  vê, se quiser.

### 11.2 CSS

```css
/* =========================================================
   9. GALERIA
   ========================================================= */
.galeria {
  background-color: var(--cinza-claro);
}

.galeria__lista {
  max-width: var(--largura-max);
  margin: 48px auto 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: var(--gap-galeria);
}
```

- Aqui uso **Grid**, porque o comportamento pede que a galeria "vá
  reduzindo o número de colunas sozinha". Lendo a linha de dentro para
  fora:
  - `minmax(260px, 1fr)` — cada coluna tem **no mínimo 260px** e no máximo
    uma fração igual do espaço que sobra.
  - `repeat(auto-fit, ...)` — "coloque quantas colunas couberem". Em
    1080px cabem 3; em ~600px cabe 1. Sem media query.
  - `min(260px, 100%)` — proteção: numa tela de 320px, uma coluna de 260px
    mais o padding poderia não caber. `min()` escolhe o menor dos dois.
- Com flexbox daria quase igual, mas a última peça, sozinha numa linha,
  esticaria até a largura toda.

```css
.peca {
  background-color: var(--branco);
}

.peca__foto {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  filter: contrast(1.04);
}
```

- `aspect-ratio: 4 / 3` — a foto sempre tem proporção 4×3 (largura ×
  altura).
- `object-fit: cover` — como as três fotos originais têm proporções
  diferentes, ela corta o excesso em vez de esticar. As três ficam iguais.

```css
.peca__legenda {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 24px 16px 28px;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  line-height: 1.4;
  color: var(--salvia-escuro);
}

.peca__nome {
  font-size: 13px;
}

.peca__material {
  font-size: 12px;
}
```

- Flex em coluna põe nome e material um embaixo do outro.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona galeria com três peças"
```

---

## Etapa 12 — Contato (formulário)

### 12.1 HTML

```html
    <!-- 7. CONTATO -->
    <section class="secao contato" id="contato">
      <div class="contato__conteudo">
        <h2 class="titulo-secao">Peça o catálogo</h2>
        <p class="texto">A edição de inverno abre em 14 de setembro. Deixe seu contato e enviamos o catálogo impresso, com as medidas e os preços de cada peça.</p>

        <form class="formulario" action="#" method="post">
          <div class="formulario__linha">
            <div class="campo">
              <label class="rotulo" for="nome">Nome</label>
              <input class="campo__entrada" type="text" id="nome" name="nome" placeholder="Seu nome completo" autocomplete="name" required>
            </div>
            <div class="campo">
              <label class="rotulo" for="email">E-mail</label>
              <input class="campo__entrada" type="email" id="email" name="email" placeholder="voce@exemplo.com" autocomplete="email" required>
            </div>
          </div>

          <fieldset class="opcoes">
            <legend class="rotulo">O que te interessa</legend>
            <div class="opcoes__lista">
              <label class="opcao">
                <input type="radio" name="interesse" value="catalogo" checked>
                Só o catálogo
              </label>
              <label class="opcao">
                <input type="radio" name="interesse" value="peca">
                Uma peça específica
              </label>
              <label class="opcao">
                <input type="radio" name="interesse" value="encomenda">
                Encomenda sob medida
              </label>
            </div>
          </fieldset>

          <div class="campo">
            <label class="rotulo" for="recado">Recado (opcional)</label>
            <textarea class="campo__entrada" id="recado" name="recado" rows="4" placeholder="Uma frase basta"></textarea>
          </div>

          <div class="formulario__envio">
            <button class="botao botao--principal" type="submit">Enviar pedido</button>
            <p class="formulario__aviso">Escrevemos de volta em até dois dias úteis.</p>
          </div>
        </form>
      </div>
    </section>
```

Esta é a parte com mais detalhes de acessibilidade. Linha por linha:

- `<form action="#" method="post">` — `action` é para onde os dados iriam
  (não temos servidor, então `#`); `method="post"` manda os dados no corpo
  da requisição, não na URL.
- `<label for="nome">` + `<input id="nome">` — **o `for` do label tem que
  ser igual ao `id` do campo**. Isso liga os dois: clicar no texto "Nome"
  coloca o cursor no campo, e o leitor de tela lê "Nome" ao focar o campo.
- `type="email"` — o navegador valida se tem `@` e, no celular, abre o
  teclado com `@`.
- `name="..."` — o nome do dado quando o formulário é enviado. Sem `name`,
  o campo não é enviado.
- `placeholder` — o texto de exemplo, mais claro, que some ao digitar. Ele
  **não** substitui o label.
- `autocomplete="name"` / `"email"` — o navegador oferece preencher sozinho.
- `required` — o campo é obrigatório; o navegador bloqueia o envio e mostra
  o aviso dele (validação nativa, como o comportamento pede).
- `<fieldset>` + `<legend>` — agrupam as opções com um título. O leitor de
  tela diz "O que te interessa, grupo" antes de ler as opções.
- `type="radio"` com **o mesmo `name="interesse"`** nos três — é isso que
  faz eles serem "escolha única": marcar um desmarca os outros.
- `value` — o que é enviado se aquela opção estiver marcada.
- `checked` — já vem marcado (como na referência).
- Aqui o `<label>` **envolve** o `input`. É a outra forma válida de ligar
  label e campo (não precisa de `for`/`id`). Escolhi assim porque o label
  inteiro vira a área clicável, e no celular ela precisa ter 48px de altura.
- `<textarea rows="4">` — campo de várias linhas, começa com 4 de altura.
  Sem `required`: o recado é opcional.
- `<button type="submit">` — envia o formulário.

### 12.2 CSS

```css
/* =========================================================
   10. CONTATO
   ========================================================= */
.contato {
  background-color: var(--cinza-claro);
}

.contato__conteudo {
  max-width: 620px;
  margin: 0 auto;
}

.formulario {
  margin-top: 56px;
  display: flex;
  flex-direction: column;
  gap: var(--gap-form);
}
```

- O formulário é um flex em coluna, e o `gap` faz o espaço de 34px entre
  cada bloco (o "espaço entre campos" do guia).

```css
.formulario__linha {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-form);
}

.formulario__linha .campo {
  flex: 1 1 240px;
}
```

- Nome e e-mail lado a lado **"quando cabem"**:
  `flex: 1 1 240px` = "comece com 240px, cresça para dividir o espaço, e
  encolha se precisar". Com `flex-wrap: wrap`, se não couberem dois de
  240px na linha, o segundo desce. Sem media query.

```css
.campo {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.campo__entrada {
  width: 100%;
  padding: 12px 14px;
  font-size: 15px;
  background-color: var(--branco);
  border: 1px solid var(--cinza-campo);
  border-radius: var(--raio-campo);
  transition: border-color var(--transicao);
}

.campo__entrada::placeholder {
  color: var(--cinza-tenue);
}

.campo__entrada:focus {
  outline: none;
  border-color: var(--tinta);
}

textarea.campo__entrada {
  min-height: 100px;
  resize: vertical;
}
```

- `.campo` — rótulo em cima, campo embaixo, 9px entre eles (valor do guia).
- `::placeholder` — pseudo-elemento do texto de exemplo.
- `:focus` — ao clicar, a borda escurece. Aqui o `outline: none` é
  permitido **porque a borda escura entra no lugar** como indicador de foco.
- `resize: vertical` — o usuário pode esticar o recado, mas só na altura
  (esticar na largura quebraria o layout).

```css
.opcoes {
  border: 0;
}

.opcoes legend {
  margin-bottom: 12px;
}

.opcoes__lista {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 36px;
}

.opcao {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  cursor: pointer;
}

.opcao input {
  width: 16px;
  height: 16px;
  accent-color: var(--tinta);
  cursor: pointer;
}
```

- `fieldset` vem com borda do navegador; `border: 0` tira.
- O flex fica numa `div` **dentro** do fieldset (e não no próprio fieldset)
  porque `fieldset` tem um jeito especial de ser desenhado e alguns
  navegadores não aplicam flex nele direito.
- `accent-color: var(--tinta)` — muda a cor do círculo marcado do azul
  padrão para a cor do projeto. Uma linha só.

```css
.formulario__envio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-top: 6px;
}

.formulario__aviso {
  font-size: 12px;
  color: var(--cinza-tenue);
}
```

**Teste:** clique em "Enviar pedido" com tudo vazio. O navegador deve
reclamar do Nome. Clique no texto "Uma peça específica": deve marcar o
círculo.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona formulário de contato"
```

---

## Etapa 13 — Rodapé

### 13.1 HTML

No lugar de `<!-- 8. RODAPÉ -->` (depois do `</main>`):

```html
  <!-- 8. RODAPÉ -->
  <footer class="rodape">
    <p class="rodape__marca">Artesano</p>
    <p>Estúdio de objetos · desde 2019</p>
    <a class="rodape__topo" href="#inicio">Voltar ao topo</a>
  </footer>
```

### 13.2 CSS

```css
/* =========================================================
   11. RODAPÉ
   ========================================================= */
.rodape {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: var(--secao-rodape) var(--lateral);
  background-color: var(--grafite);
  color: var(--cinza-tenue);
  text-align: center;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: var(--letra);
  line-height: 1.4;
}

.rodape__marca {
  font-size: 12px;
  letter-spacing: var(--letra-larga);
  color: var(--neve);
}

.rodape__topo {
  margin-top: 6px;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.rodape :focus-visible {
  outline-color: var(--neve);
}
```

- Tudo em coluna e centralizado.
- A marca usa o espaçamento largo (`0.40em`), o segundo "acento largo".
- `text-decoration: underline` volta a sublinhar (o reset de `a` tirou).
- `text-underline-offset: 4px` — "sublinhado afastado do texto", como o
  comportamento pede.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona rodapé"
```

Neste ponto a página no computador deve estar igual à
`referencia-desktop.png`.

---

## Etapa 14 — Responsivo

Coloque tudo isto **no final** do `style.css`. A ordem importa: entre regras
de mesma especificidade, a que vem depois ganha.

### Como funciona `@media (max-width: X)`

"Aplique estas regras **só se** a tela tiver **no máximo** X de largura."
Como as três são `max-width`, uma tela de 400px ativa as três (1024, 768 e
480), em ordem. Cada uma só precisa escrever **o que muda** em relação à
anterior.

### 14.1 Notebook (até 1024px)

```css
/* =========================================================
   12. RESPONSIVO
   ========================================================= */

/* Notebook: até 1024px */
@media (max-width: 1024px) {
  :root {
    --lateral: 48px;
    --secao-hero: 112px;
    --secao-estudio: 104px;
    --secao: 88px;
    --secao-rodape: 48px;
    --gap-galeria: 22px;
    --gap-form: 32px;
  }

  body {
    font-size: 15px;
  }

  .hero__titulo {
    font-size: 68px;
  }

  .titulo-secao {
    font-size: 38px;
  }

  .depoimento__citacao {
    font-size: 21px;
  }

  .menu__lista {
    column-gap: 24px;
  }
}
```

- **Olhe o `:root`**: em vez de reescrever o `padding` de cada seção, só
  troquei o valor das variáveis. Toda regra que usa `var(--secao)` passa a
  usar 88px. É por isso que valeu a pena criar as variáveis.
- As fontes mudam direto na regra, com os números da tabela do guia.

### 14.2 Tablet (até 768px)

```css
/* Tablet: até 768px */
@media (max-width: 768px) {
  :root {
    --lateral: 32px;
    --secao-hero: 96px;
    --secao-estudio: 68px;
    --secao: 62px;
    --secao-rodape: 40px;
    --gap-galeria: 18px;
    --gap-form: 26px;
  }

  .hero__titulo {
    font-size: 50px;
  }

  .titulo-secao {
    font-size: 32px;
  }

  .depoimento__citacao {
    font-size: 19px;
  }

  .menu__lista {
    column-gap: 18px;
    padding-top: 10px;
    padding-bottom: 10px;
  }

  .etapa {
    flex-basis: 50%;
  }

  /* aqui o menu pode quebrar em duas linhas e ficar com ~94px */
  .secao {
    scroll-margin-top: calc(var(--altura-menu) + 28px);
  }
}
```

- `.etapa { flex-basis: 50% }` — cada etapa passa a querer metade da
  largura. Como `.etapas` tem `flex-wrap: wrap`, ficam 2 em cima e 2
  embaixo.
- O menu ganha `padding` em cima e embaixo para respirar quando quebrar em
  duas linhas.
- **O `scroll-margin-top` maior:** entre ~480px e ~640px os links do menu
  não cabem numa linha e o menu fica com ~94px. Com só 68px de margem, o
  título da seção ficaria escondido atrás dele. `calc()` soma a variável
  com 28px. (Testei esse caso no navegador: com 68px o título ficava
  coberto.)

### 14.3 Celular (até 480px)

Primeira parte:

```css
/* Celular: até 480px */
@media (max-width: 480px) {
  :root {
    --lateral: 24px;
    --secao-estudio: 64px;
    --secao: 60px;
    --altura-menu: 70px;
    --gap-form: 24px;
  }

  .hero {
    min-height: 560px;
  }

  .hero__titulo {
    font-size: 40px;
  }

  .hero__palavras {
    gap: 14px;
  }

  .hero__palavras::before,
  .hero__palavras::after {
    display: none;
  }

  .titulo-secao {
    font-size: 30px;
  }

  .secao {
    scroll-margin-top: var(--altura-menu);
  }
```

- `--altura-menu: 70px` — no celular a barra é mais alta (guia).
- Os riscos ao lado das três palavras somem e o `gap` diminui: com eles, a
  faixa passava de 400px e não cabia num celular de 320px.
- O `scroll-margin-top` volta a ser só a altura do menu (70px), porque
  aqui o menu tem altura fixa.

Continuando **dentro da mesma media query**, o menu vira grade e fica fixo:

```css
  /* Menu vira grade e fica fixo */
  .menu {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
  }

  .menu__lista {
    display: grid;
    grid-template-columns: auto repeat(3, auto);
    justify-content: space-between;
    align-content: center;
    gap: 2px 8px;
    padding-top: 0;
    padding-bottom: 0;
  }

  .menu__item-marca {
    grid-column: 1;
    grid-row: 1 / 3;
  }

  .menu__marca {
    width: 36px;
    height: 36px;
  }

  .menu__link {
    font-size: 10px;
  }
```

- `position: fixed` — diferente do sticky: o menu fica preso no topo
  **desde o começo**, por cima da foto, e nunca sai (pedido para o celular).
  `left: 0; right: 0` faz ele ocupar a largura toda (um elemento fixed
  perde a largura automática).
- `display: grid` com `grid-template-columns: auto repeat(3, auto)` — 4
  colunas: a primeira para o quadro "A", e mais 3 para os links. `auto` =
  cada coluna do tamanho do maior texto dela.
- `justify-content: space-between` — empurra as colunas para as pontas e
  distribui o que sobra entre elas. Testei em 320px: cabe sem rolar de lado.
- `.menu__item-marca { grid-column: 1; grid-row: 1 / 3 }` — **o pulo do
  gato**. No HTML o "A" é o 4º item, no meio. Aqui eu digo: "fique na
  coluna 1, da linha 1 até a linha 3" (ou seja, ocupando as linhas 1 e 2,
  a altura toda). Itens com posição definida são colocados primeiro; os 6
  links, sem posição, preenchem sozinhos as vagas livres: 3 na linha 1 e 3
  na linha 2. O HTML não muda nada.

Ainda **dentro da mesma media query**, o resto:

```css
  .etapa__icone {
    width: 30px;
    height: 30px;
  }

  .tabela {
    font-size: 13px;
  }

  /* Formulário: tudo com pelo menos 48px de altura */
  .campo__entrada {
    min-height: 48px;
    font-size: 16px;
  }

  .opcoes__lista {
    flex-direction: column;
    gap: 0;
  }

  .opcao {
    min-height: 48px;
    border-bottom: 1px solid var(--cinza-campo);
  }

  .opcao:first-child {
    border-top: 1px solid var(--cinza-campo);
  }

  .botao {
    width: 100%;
  }
}
```

- **Feche a chave `}` da media query no final!** Esquecer essa chave é o
  erro mais comum.
- `font-size: 16px` nos campos — no iPhone, campo com fonte menor que 16px
  faz o Safari dar zoom sozinho ao tocar.
- As opções empilham (`flex-direction: column`), cada uma com 48px de
  altura e linha fina entre elas.
- `.opcao:first-child` — a primeira também ganha linha **em cima**, para
  o bloco ficar fechado.
- `.botao { width: 100% }` — os botões ocupam a largura toda.

**Commit:**

```bash
git add .
```

```bash
git commit -m "Adiciona responsividade para notebook, tablet e celular"
```

---

## Etapa 15 — Testar tudo

Abra o DevTools (`F12`) → modo dispositivo (`Ctrl+Shift+M`) → em
*Dimensions* escolha *Responsive* e digite a largura.

| Largura | O que conferir |
| --- | --- |
| 1440 e 1280 | Igual à referência. Menu numa linha, gruda no topo ao rolar. 4 etapas e 3 peças lado a lado. |
| 1024 e 1000 | Fontes um pouco menores (68px no nome). |
| 768 e 600 | Etapas em 2 colunas. Galeria com menos colunas. A tabela rola de lado **dentro da caixa**. Menu quebra em 2 linhas centralizadas. |
| 480 e 375 | Menu fixo desde o topo, "A" à esquerda, 3 + 3 links. Formulário em uma coluna, opções empilhadas, botão com largura total. |
| 320 | **Nenhuma rolagem lateral** na página (só na tabela). |

Testes de comportamento:

- [ ] Clicar em cada link do menu: rola **suave** e o título aparece abaixo
      do menu, não atrás dele (em todas as larguras).
- [ ] Passar o mouse no "A": letra e borda clareiam juntas.
- [ ] Hover nos dois botões: invertem em .2s.
- [ ] Navegar só com **Tab**: todo link, campo e botão mostra a linha de
      foco (clara nas seções escuras).
- [ ] Clicar no rótulo "Nome" foca o campo. Clicar no texto de uma opção
      marca a opção.
- [ ] Enviar com Nome vazio: o navegador bloqueia.
- [ ] O recado estica só na vertical.
- [ ] Nada acontece ao passar o mouse nas fotos, cartões e tabela.

Validação automática:

1. **HTML:** https://validator.w3.org/#validate_by_input — cole o seu
   `index.html` e corrija os erros.
2. **Lighthouse:** DevTools → aba *Lighthouse* → marque *Accessibility* →
   *Analyze page load*.

Lista do "O que não fazer" do guia:

- [ ] Nenhum hex fora do `:root` (pesquise `#` no `style.css` com `Ctrl+F`).
- [ ] Nenhum `font-weight` acima de 400 (cuidado com `th` e `button`).
- [ ] Nenhuma `box-shadow`.
- [ ] Nenhum `border-radius` fora de campos e botões.
- [ ] Todo texto pequeno em caixa alta tem `letter-spacing`.

---

## Etapa 16 — Enviar e entregar

### 16.1 Mandar para o GitHub

```bash
git status
```

(confira que não ficou nada sem commit)

```bash
git push origin master
```

- `origin` é o seu fork; `master` é o nome do ramo deste repositório.

### 16.2 (Opcional, recomendado) Publicar no GitHub Pages

No seu fork no GitHub: **Settings → Pages → Build and deployment →
Source: Deploy from a branch → Branch: `master` / `(root)` → Save**. Em
1 ou 2 minutos aparece o link
`https://renanrabelo1.github.io/landingpage-artesano/`. Abra no celular
para testar de verdade.

### 16.3 Entrega

Confirme com o professor o formato. Os mais comuns:

- **Link do fork:** `https://github.com/RenanRabelo1/landingpage-artesano`
  (e o link do Pages).
- **Pull Request para o repositório original**, se for pedido:

```bash
gh pr create --repo dc-fullstack/landingpage-artesano --title "Entrega: Renan Rabelo" --body "Landing page Artesano: index.html e style.css."
```

---

## Estrutura final

```
071126/
├── img/                  (veio pronta)
├── docs/                 (veio pronta)
├── index.html            ← você criou
├── style.css             ← você criou
├── README.md
├── guia-de-estilo.md
├── comportamento-interativo.md
├── estudio-e-menu.txt
└── referencia-desktop.png
```

## Se travar

- **Fonte não muda:** confira se o `<link>` das fontes está **antes** do
  `style.css` e se você tem internet.
- **Menu não gruda:** o `<nav>` precisa ser filho direto do `<body>`, e
  nenhum pai dele pode ter `overflow: hidden`.
- **Âncora para atrás do menu:** falta a classe `secao` na seção (é ela que
  tem o `scroll-margin-top`).
- **Página rola de lado no celular:** no Console do DevTools, rode
  `[...document.querySelectorAll('*')].filter(e => e.getBoundingClientRect().right > innerWidth)`
  — ele lista quem está passando da tela.
- **Media query não funciona:** falta a `<meta name="viewport">`, ou faltou
  fechar uma `}`.
