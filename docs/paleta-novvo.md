# Paleta de cores — Novvo Match (extraída do Brandbook oficial)

Fonte: `BRANDBOOK_NOVVO_cores.pdf` (páginas "Paleta Novvo Bem-Estar", "Fundos" e "Diretriz de Submarca"). O Novvo Match é tratado como **submarca** da Novvo — mesma lógica visual da submarca "Bem-Estar" mostrada no brandbook (logo NOVVO + nome da submarca em Barlow Semibold, dentro da margem de segurança do logo).

## Cores oficiais da marca

| Nome oficial | Hex | CMYK | Pantone | Significado (brandbook) |
|---|---|---|---|---|
| Azul-Petróleo | `#0D3E51` | 95/67/48/38 | 3025 C | Confiança, credibilidade, estabilidade, tecnologia |
| Azul-Céu-Claro | `#84B3BA` | 49/16/24/0 | 2198 C | Equilíbrio, serenidade, calma, consistência |
| Branco Off-White | `#CFD3D5` | 18/12/12/0 | Cool Gray 1 C | Simplicidade, transparência, clareza, objetividade |
| Amarelo-Sol | `#FFC643` | 0/23/84/0 | 2003 C | Luz, energia, vitalidade, calor |

## Mapeamento para os tokens do design.md (com contraste verificado — WCAG 2.2 AA, mínimo 4,5:1 para texto normal)

| Token | Cor | Origem | Contraste verificado |
|---|---|---|---|
| `primary` | `#0D3E51` (Azul-Petróleo) | Oficial | Ação principal — usado como fundo de botão primário, com texto branco/off-white (11,51:1 e 7,63:1) |
| `surface` | `#CFD3D5` (Off-White) | Oficial | Fundo das telas |
| `text` | `#0D3E51` (Azul-Petróleo) | Oficial, reaproveitado | 7,63:1 sobre `surface` — passa AA com folga |
| `accent` | `#FFC643` (Amarelo-Sol) | Oficial | 7,35:1 sobre `primary` (texto/ícone escuro sobre fundo amarelo) — **nunca usar amarelo como texto sobre `surface`: 1,04:1, ilegível** |
| `muted` | `#2A5465` | **Derivado** — mistura de 85% Azul-Petróleo + 15% Off-White | 5,45:1 sobre `surface` — passa AA. Não é uma cor oficial do brandbook; é um tom mais claro do Azul-Petróleo, criado porque o Azul-Céu-Claro oficial falha como texto (1,52:1, ver abaixo) |
| `danger` | `#A8241D` | **Proposto** — o brandbook não define cor de erro | 4,75:1 sobre `surface` — passa AA. Tom de vermelho escolhido para não colidir com o Amarelo-Sol (que já sinaliza "energia/ação", não "erro") |

## Uso do Azul-Céu-Claro oficial (`#84B3BA`)

Este tom **falha** como texto sobre fundo claro (1,52:1 sobre off-white, 2,30:1 sobre branco puro — bem abaixo do mínimo de 4,5:1). Testado sobre o Azul-Petróleo escuro, passa bem (5,01:1). Uso recomendado: elementos decorativos, ícones secundários, tags ou fundos de card **sobre superfícies escuras** (ex.: dentro do header navy) — nunca como texto corrido sobre o fundo claro principal do app.

## Nota de transparência (o que é oficial vs. o que foi inferido)

- **Oficiais, direto do brandbook:** Azul-Petróleo, Azul-Céu-Claro, Off-White, Amarelo-Sol (hex, CMYK e Pantone exatos, sem alteração).
- **Inferido/derivado por mim:** o tom `muted` (#2A5465) é uma mistura calculada a partir do Azul-Petróleo — não está no brandbook. A cor `danger` (#A8241D) também não está no brandbook — é uma proposta compatível com a paleta, verificada para contraste. Ambos precisam de validação do time de marca antes de virarem padrão oficial fora deste projeto de faculdade.
- **Tipografia da submarca:** o brandbook especifica **Barlow Semibold** para o nome da submarca ao lado do logo (ex.: "Bem-Estar"). O app hoje usa DM Sans (ver `design.md`) — recomendo avaliar Barlow Semibold para o nome "Match" ao lado do logo, mantendo DM Sans como fonte de interface.
