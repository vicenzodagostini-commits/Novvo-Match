# Novvo Match

App que conecta, antes do evento, pessoas que compraram ingresso para o
mesmo evento de bem-estar (yoga, corrida, aulao, festival). Projeto da
disciplina Tecnologia II (LINK School of Business), construido ao longo
do semestre; parte do ecossistema de marca da Novvo Bem-Estar (mesma
empresa do Novvo Pre Drink).

## Documentos

- [`PRD.md`](./PRD.md) - problema, objetivos, escopo e as 3 telas principais.
- [`design.md`](./design.md) - sistema de design (cor, tipografia, layout,
  componentes), no formato Google Labs design.md.
- [`docs/modelo-dados.md`](./docs/modelo-dados.md) - modelagem de dados
  (entidades, cardinalidades, DER em Mermaid).
- [`docs/telas-especificacao.md`](./docs/telas-especificacao.md) -
  especificacao de conteudo das 3 telas.
- [`docs/paleta-novvo.md`](./docs/paleta-novvo.md) - origem de cada cor
  (oficial da marca vs. derivada) e contraste WCAG.
- [`AGENTS.md`](./AGENTS.md) - guia para agentes de IA que forem mexer
  neste repositorio.

## Estrutura do repositorio

Monorepo gerenciado com pnpm:

- `artifacts/novvo-match/` - o app (Vite + React + TypeScript); as 3
  telas vivem em `src/pages`.
- `artifacts/api-server/` - a API do backend.
- `lib/` - pacotes compartilhados: `api-client-react`, `api-spec`,
  `api-zod`, `db`.
- `scripts/` - scripts utilitarios do monorepo.

## Rodando localmente

```
pnpm install
pnpm run typecheck
pnpm run build
```

Dentro de `artifacts/novvo-match`, `pnpm dev` sobe o app em modo
desenvolvimento.

## Status

Em construcao - ver Milestones em `PRD.md`. Hoje (Bloco B): PRD, design
system e as 3 telas prontos e publicados. Proximo (Bloco C): banco de
dados, login, IA e Stripe.

## Licenca

Ver [`LICENSE`](./LICENSE) - repositorio publico para fins de avaliacao
academica; nao e codigo aberto.
