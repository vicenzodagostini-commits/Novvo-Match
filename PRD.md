---
product: "Novvo Match"
version: "0.1"
status: "rascunho — Aula 3/4, Tecnologia II"
owner: "Vicenzo"
---

# PRD — Novvo Match

## TL;DR

Novvo Match é um app que conecta, antes do evento, pessoas que já compraram ingresso para o mesmo evento de bem-estar (yoga, corrida, aulão, festival fitness). Quem compra sozinho passa a enxergar quem mais vai, pode puxar assunto e chegar ao evento já conhecendo gente — o que aumenta a conversão de ingresso solo para o organizador e transforma o evento em uma experiência social, não só numa atividade.

## Problem

Eventos de bem-estar e fitness vivem um problema recorrente: a pessoa quer ir, mas o grupo dela não anima ou não pode. Duas coisas acontecem a partir daí — ou ela desiste da compra (o organizador perde a venda), ou ela compra e vai sozinha, o que reduz a chance de aparecer de novo (a experiência sozinha é mais fria, menos memorável). Hoje não existe nenhuma camada social **antes** do evento: o ingresso é só um QR code, não uma porta de entrada para conhecer gente. O aplicativo mais próximo do conceito (apps de namoro) resolve outro problema — não é pensado para contexto de evento, nem para amizade, nem para o momento específico "vou sozinho, queria não chegar sozinho".

## Goals & Success Metrics

- Aumentar a conversão de ingresso solo — meta de referência para o MVP/piloto: X% de aumento na compra por pessoas sem grupo formado (a definir com o primeiro organizador-piloto).
- Gerar interação social mensurável antes do evento — meta: Y% dos compradores de um evento-piloto trocam ao menos 1 mensagem antes da data.
- Criar recorrência — meta: usuário compra ingresso para um segundo evento dentro de 60 dias.
- Validar disposição de pagar — meta: pelo menos 1 organizador-piloto aceitando comissão por ingresso via Stripe.

*(Métricas exatas dependem de dados do piloto; os números acima são placeholders a validar — não são compromissos.)*

## Non-Goals (fora do escopo do MVP)

- Não é um app de namoro genérico — o match só existe dentro do contexto de um evento comprado, não é busca livre por perfis.
- Não é uma ferramenta de split de pagamento (ideia anterior do projeto, descontinuada).
- Não constrói motor de ticketing próprio para todo tipo de evento — o piloto foca em eventos de bem-estar/fitness (yoga, corrida, aulas, festivais), não em shows, teatro ou eventos corporativos.
- Não é app nativo mobile no MVP — começa como web app responsivo (Next.js/React/Tailwind), instalável como PWA se necessário.
- Não inclui, nesta fase, chamada de vídeo/áudio dentro do app — só chat de texto.

## User Stories / Solution

**Como pessoa interessada em um evento:**
- Vejo a página do evento (data, local, descrição, preço) e compro o ingresso via Stripe.
- Depois de comprar, vejo um feed de outras pessoas que também compraram ingresso para o mesmo evento.
- Posso curtir alguém desse feed; se for mútuo, um chat é liberado.
- Tenho um perfil leve: foto, nome, idade, bio curta, interesses — pensado para ser preenchido em menos de 2 minutos.

**Como organizador de evento:**
- Publico meu evento com data, local, descrição, capacidade e preço.
- Vendo ingressos direto pelo app, via Stripe Checkout.
- Acompanho quantas pessoas compraram e quantas estão ativas no "feed social" do meu evento (proxy de engajamento pré-evento).

**As 3 telas principais (base para o design.md da Aula 4):**

1. **Evento & Ingresso** — página do evento com informações e botão de compra (checkout Stripe). É a porta de entrada: sem ingresso confirmado, a pessoa não acessa o feed social daquele evento.
2. **Feed de Participantes** — quem mais comprou ingresso para este evento aparece aqui; ação principal é curtir/pular (estilo cartão, um por vez).
3. **Chat / Match** — lista de matches e a conversa aberta com cada um; só existe depois de curtida mútua.

## Milestones (Now / Next / Later)

Alinhados ao cronograma do curso (Tecnologia II):

- **Now — Bloco B (Aulas 4-7):** PRD (este documento), design.md + telas + design system, app rodando no Replit, versionado no GitHub, backlog no Linear.
- **Next — Bloco C (Aulas 8-13):** modelagem e banco de dados (Neon), login (Clerk), integração de IA (ex.: sugestão de conversa/ice-breaker via OpenAI), cobrança real via Stripe (ticket + comissão).
- **Later — Bloco D e E (Aulas 14-19):** deploy em produção com domínio próprio (Vercel + Cloudflare), analytics/SEO, piloto com organizador real, Demo Day.

## Open Questions / Risks

- **Segurança e moderação:** como verificar identidade mínima, permitir denúncia/bloqueio e evitar perfis falsos — crítico por ser um app que gera encontro presencial. Precisa de política clara antes do piloto.
- **Vínculo ingresso ↔ perfil:** como garantir que só quem de fato comprou ingresso aparece no feed daquele evento (evitar gente sem ingresso "entrando" no feed social).
- **Massa crítica por evento:** o produto só gera valor se houver volume mínimo de compradores por evento — eventos pequenos podem não ter feed suficiente. Estratégia inicial: focar em eventos com volume médio/alto (aulões, corridas, festivais).
- **Modelo de monetização definitivo:** comissão por ingresso vs. mensalidade do organizador — decidir com base em conversa com organizador-piloto real.
- **Parceria-piloto:** ainda não há organizador de evento real confirmado para testar o produto — é o próximo passo crítico fora do código.
