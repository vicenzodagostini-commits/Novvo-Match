# AGENTS.md - guia para agentes de IA neste repositorio

Este e um monorepo pnpm. O app principal (frontend) fica em
`artifacts/novvo-match` (Vite + React + TypeScript), com as 3 telas em
`src/pages`. Bibliotecas compartilhadas ficam em `lib/` (api-client-react,
api-spec, api-zod, db). Scripts utilitarios ficam em `scripts/`.

## Antes de mexer no codigo

- Leia `PRD.md` para entender o problema e o escopo - o que e e o que NAO
  e o Novvo Match (ver secao Non-Goals).
- Leia `design.md` para os tokens de cor, tipografia, espacamento e forma.
  Nao invente valor novo sem atualizar os dois arquivos juntos.
- Leia `docs/paleta-novvo.md` para a origem de cada cor: o que e oficial
  da marca Novvo e o que foi derivado para este projeto.

## Regras de marca (Novvo)

- Nunca afirme cura ou eliminacao de ressaca, nem qualquer promessa
  medica absoluta em texto do produto - a Novvo e wellness funcional,
  nao remedio.
- `accent` (#FFC643) nunca pode ser cor de texto sobre `surface` - falha
  contraste (1,04:1). `secondary` (#84B3BA) tambem nunca como texto sobre
  `surface` (1,52:1). Ver `design.md` para a tabela completa de contraste.

## Comandos

- `pnpm install` - instala dependencias do monorepo.
- `pnpm run typecheck` - checa tipos em todos os pacotes.
- `pnpm run build` - builda tudo.
- Dentro de `artifacts/novvo-match`: `pnpm dev` sobe o app em desenvolvimento.

## Antes de commitar

- Rode `pnpm run typecheck` e confirme que passa.
- Se mexeu em cor, fonte ou espacamento, confirme contraste WCAG AA
  (4,5:1) contra o fundo real renderizado, nao só visualmente.
- Trabalhe em branch, nunca direto em `main` (ver fluxo de PR da Aula 6).
