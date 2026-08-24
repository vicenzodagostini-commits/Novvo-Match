# Especificação das 3 telas principais — Novvo Match

Este documento prepara o conteúdo e a estrutura de cada tela **antes** de desenhá-las no Stitch/Replit Design. A ideia é chegar na ferramenta de desenho já sabendo o que cada tela precisa mostrar — só falta a forma visual. Depois que as telas existirem de verdade, o `design.md` deve ser reescrito a partir delas (cores, tipografia e componentes reais), não a partir deste rascunho.

## Tela 1 — Evento & Ingresso

**Função:** porta de entrada. É aqui que a pessoa decide comprar o ingresso (checkout Stripe). Sem ingresso confirmado, ela não acessa o feed social deste evento.

**Elementos da tela, em ordem de importância visual:**
1. Imagem de capa do evento
2. Nome do evento
3. Data, horário e local
4. Contador social: quantas pessoas já confirmaram presença
5. Descrição curta do evento (2-3 linhas)
6. Preço
7. Botão de ação principal: comprar ingresso

**Copy de referência:**
- Título: "Corrida do Sol — 6h, Praia do Leme"
- Contador social: "42 pessoas confirmadas. Você pode ser a próxima."
- Descrição: "5km ao nascer do sol, seguidos de café da manhã em grupo. Nível iniciante, todo mundo termina junto."
- Botão: "Garantir minha vaga"
- Microcópia abaixo do botão: "Depois da compra, você vê quem mais vai."

## Tela 2 — Feed de Participantes

**Função:** depois do ingresso confirmado, mostra outras pessoas que compraram para o mesmo evento. Ação principal: curtir ou pular, um perfil por vez (estilo cartão).

**Elementos da tela, em ordem de importância visual:**
1. Foto grande do participante (ocupa a maior parte do cartão)
2. Nome e idade
3. Uma linha de bio ou interesse em comum com o evento
4. Botão de pular (✕) e botão de curtir (❤), lado a lado
5. Indicador de progresso ("6 de 42")

**Copy de referência:**
- Cabeçalho da tela: "Quem também vai: Corrida do Sol"
- Linha de bio de exemplo: "Corre desde 2023. Sempre topa um café depois."
- Estado vazio (evento com poucos confirmados): "Ainda pouca gente por aqui. Volte mais perto da data."
- Estado vazio (acabaram os perfis): "Você viu todo mundo. Novos confirmados aparecem aqui."

## Tela 3 — Chat / Match

**Função:** existe só depois de curtida mútua. Duas partes: lista de matches e a conversa aberta com um match específico.

**Elementos da lista de matches:**
1. Foto + nome de cada match
2. Prévia da última mensagem (ou aviso de match novo sem mensagem ainda)
3. Nome do evento que conecta os dois (contexto sempre visível)

**Elementos da conversa aberta:**
1. Nome, foto e evento em comum no topo
2. Bolhas de mensagem (enviada vs. recebida visualmente distintas)
3. Campo de texto + botão de enviar

**Copy de referência:**
- Notificação de novo match: "Você e Marina curtiram um ao outro. Bora combinar de chegar junto?"
- Estado vazio da lista de matches: "Seus matches aparecem aqui assim que alguém curtir de volta."
- Sugestão de primeira mensagem (placeholder do campo de texto): "Já foi em outra corrida assim?"

## Checklist antes de desenhar

- [x] As três telas devem parecer do mesmo produto (mesma cor principal, mesma tipografia, mesmo raio de borda) — confirmado no design system do Replit.
- [x] A ação principal de cada tela precisa ser óbvia em 5 segundos: comprar (Tela 1), curtir/pular (Tela 2), responder (Tela 3).
- [x] Nenhuma tela deve mostrar o feed de participantes antes da compra confirmada do ingresso — a ordem importa: evento → ingresso → feed → match → chat.
