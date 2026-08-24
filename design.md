---
version: "1.0"
name: "Novvo Match"
description: "App que conecta, antes do evento, pessoas que compraram ingresso para o mesmo evento de bem-estar; web, mobile-first."
colors:
  primary: "#0D3E51"   # ação principal — nav ativo, botão, texto corrido
  surface: "#CFD3D5"   # fundo das telas
  text: "#0D3E51"      # texto corrido, reaproveita o primary
  muted: "#2A5465"     # texto secundário — rótulos e o link "Dizer oi"
  accent: "#FFC643"    # destaque raro — reservado, sem uso nas 3 telas hoje
  danger: "#A8241D"    # erro e ação destrutiva — sem uso nas 3 telas hoje
typography:
  headline: { fontFamily: "DM Sans", fontSize: 48, fontWeight: 700 }
  title:    { fontFamily: "DM Sans", fontSize: 20, fontWeight: 700 }
  body:     { fontFamily: "DM Sans", fontSize: 16, fontWeight: 400 }
  caption:  { fontFamily: "DM Sans", fontSize: 12, fontWeight: 400 }
spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 48 }
rounded: { sm: 12, md: 16, lg: 24, full: 999 }
components:
  button: { background: colors.primary, rounded: rounded.full, padding: spacing.md }
  card:   { background: colors.surface, rounded: rounded.md }
  input:  { rounded: rounded.sm }
---

## Overview

O produto se parece com chegar à Crissy Field, em San Francisco, às 7h20 do sábado 22 de junho, para a corrida The Sunrise Series, e já reconhecer duas pessoas do feed — Maya e Rhea — antes da largada. A pessoa está de pé, uma mão segurando o celular, poucos minutos antes do evento começar, com conexão de rua. A tela precisa responder em segundos: quem mais vai, e dá para mandar um oi antes de chegar.

## Colors

- `primary` (#0D3E51) — nav ativo, botão "Garantir Ingresso", texto corrido (7,63:1 sobre `surface`). Não entra como fundo de tela inteira.
- `surface` (#CFD3D5) — fundo das três telas. Nunca entra como cor de texto ou ícone.
- `muted` (#2A5465) — texto secundário: rótulos como "Pessoas no seu evento" e o link "Dizer oi" (5,45:1 sobre `surface`). Não entra em botão nem em nav ativo.
- `accent` (#FFC643) — token oficial da marca, reservado para destaque raro (preço). Hoje não entra em nenhuma das 3 telas: a versão anterior usava accent como cor do texto do preço sobre `surface` e o contraste dava 1,04:1; o preço passou a usar `text`. Fica pendente voltar como fundo de um selo atrás do valor, nunca como cor de fonte sobre fundo claro.
- `danger` (#A8241D) — proposto para erro e ação destrutiva (4,75:1 sobre `surface`). Nenhuma das 3 telas tem estado de erro ainda, então não entra em lugar nenhum por enquanto.
- `secondary` (#84B3BA, Azul-Céu-Claro da marca, fora das 6 cores do schema mas presente nas telas) — preenchimento do avatar, do card de evento e da bolha de mensagem enviada (5,01:1 com `text` em cima). Nunca entra como cor de texto sobre `surface` — cai para 1,52:1.

## Typography

- Uma família só, DM Sans, em dois pesos: 400 para texto corrido e legenda, 700 para título, nome, preço, botão e rótulo de navegação. Nenhuma serifada nas telas atuais.
- O peso 700 sempre marca o que decide a ação: nome do evento, preço, nome da pessoa no card de match.
- Texto corrido nunca em caixa alta; caixa alta só em rótulo curto de uma linha, como "PESSOAS NO SEU EVENTO".

## Layout

- Escala de espaçamento: 4 / 8 / 16 / 24 / 48. Nenhum valor fora dela.
- Uma coluna de conteúdo, navegação lateral fixa à esquerda (Evento, Feed, Matches); sem versão de desktop com colunas extras ainda.
- Alvo de toque: botão primário e avatar circular medem 44px ou mais, seguindo o piso do Android (48dp) e não só o piso legal da WCAG (24×24).
- Hierarquia da tela Evento: capa e nome do evento primeiro, contador de confirmados em seguida, preço e botão de compra por último, sempre visíveis sem rolar.

## Elevation & Depth

- Empilhado por camada de cor, não por sombra: fundo (`surface`) → cartão claro → cartão navy. Nenhum componente usa box-shadow hoje.
- Se algum dia precisar de sombra, uma só, sutil, sempre a mesma — nunca colorida.

## Shapes

- Raio padrão: `rounded.md` (16px) nos cartões principais; `rounded.sm` (12px) nos cartões aninhados dentro deles, como o bloco "Confirmados" dentro da tela Evento.
- Botão, avatar e contador de badge são sempre circulares ou totalmente arredondados (`rounded.full`); card e campo de texto são sempre retangulares.

## Components

- Botão primário — texto de ação direta ("Garantir Ingresso"), fundo `primary`, um por tela.
- Card de evento — capa com gradiente `secondary`→`primary`, selo "SEU EVENTO", nome, data e local, contador de confirmados, sempre nessa ordem.
- Card de match — avatar circular, nome e idade, hora de chegada e interesse em comum, link "Dizer oi".
- Campo de mensagem — rótulo dentro do campo (placeholder "Escreva um oi sem pressão…"); estado de erro ainda não implementado.
- Cartão de dica — ícone, título curto ("Deixe leve") e uma sugestão de frase entre aspas, fundo `primary`, texto `surface`.
- Estado vazio — ainda não implementado nas 3 telas; fica como próximo passo para quando o feed ou os matches estiverem zerados.

## Do's and Don'ts

**Faça**
- No card de evento, data e local vêm em pares curtos com ícone, nunca em frase corrida.
- No feed, cada card mostra uma pessoa por vez — decisão binária (curtir/pular), sem grade de várias pessoas.
- O nome do evento aparece em Evento, Feed e Matches, para a pessoa nunca perder de vista qual evento conecta aquele match.

**Não faça**
- Não use `accent` como cor de texto sobre `surface` — 1,04:1, ilegível (era o que o preço fazia antes desta versão).
- Não use `secondary` como cor de texto corrido sobre `surface` — só como preenchimento ou sobre fundo navy.
- Não misture DM Sans com outra família tipográfica — a versão anterior tinha uma serifada nos títulos e quebrava a regra de um tipo só.
