# Modelagem de Dados — Novvo Match

Aplicação do método ensinado na Aula de Modelagem de Dados I (case VittaMais) ao Novvo Match: extrair substantivos → identificar verbos → definir cardinalidades → definir chaves → revisão semântica.

## 1. Regras de negócio (texto, antes de modelar)

O Novvo Match possui vários usuários. Cada usuário pode comprar vários ingressos, e cada ingresso pertence a um único usuário. Cada evento é publicado por um único organizador, e um organizador pode publicar vários eventos. Um evento pode ter vários ingressos vendidos; cada ingresso se refere a um único evento. Para cada ingresso, deve ser registrado o preço pago no momento da compra — não o preço atual do evento. Um usuário pode curtir vários outros usuários dentro do contexto de um mesmo evento, e um usuário pode ser curtido por vários outros. Duas curtidas mútuas (A curte B e B curte A, no mesmo evento) geram um match. Cada match está associado a exatamente uma conversa, e cada conversa pertence a exatamente um match. Uma conversa pode conter várias mensagens; cada mensagem pertence a uma única conversa e tem um único usuário remetente.

## 2. Substantivos → entidades candidatas

USUARIO, ORGANIZADOR, EVENTO, INGRESSO, CURTIDA, MATCH, CONVERSA, MENSAGEM

## 3. Verbos → relacionamentos

- Organizador **publica** Evento
- Usuário **compra** Ingresso
- Evento **é vendido como** Ingresso
- Usuário **envia** Curtida (papel: origem)
- Usuário **recebe** Curtida (papel: destino)
- Evento **contextualiza** Curtida
- Curtidas mútuas **geram** Match
- Match **possui** Conversa
- Conversa **contém** Mensagem
- Usuário **envia** Mensagem

## 4. Cardinalidades

| Relacionamento | Cardinalidade | Leitura |
|---|---|---|
| ORGANIZADOR — Evento | 1:N | um organizador publica de zero a muitos eventos; cada evento pertence a um único organizador |
| USUARIO — INGRESSO | 1:N | um usuário compra de zero a muitos ingressos; cada ingresso pertence a um único usuário |
| EVENTO — INGRESSO | 1:N | um evento tem de zero a muitos ingressos vendidos; cada ingresso se refere a um único evento |
| USUARIO — CURTIDA (origem) | 1:N | um usuário envia de zero a muitas curtidas |
| USUARIO — CURTIDA (destino) | 1:N | um usuário recebe de zero a muitas curtidas |
| EVENTO — CURTIDA | 1:N | uma curtida só existe dentro de um evento específico |
| MATCH — CONVERSA | 1:1 | cada match tem exatamente uma conversa; cada conversa pertence a exatamente um match |
| CONVERSA — MENSAGEM | 1:N | uma conversa contém de zero a muitas mensagens |
| USUARIO — MENSAGEM | 1:N | um usuário envia de zero a muitas mensagens |

INGRESSO é a entidade associativa que resolve o N:N entre USUARIO e EVENTO (mesmo padrão do ItemPedido no case VittaMais). CURTIDA é a entidade associativa que resolve o N:N entre USUARIO e USUARIO, com EVENTO como terceira dimensão de contexto.

## 5. Entidades, atributos e chaves

| Entidade | Atributos |
|---|---|
| USUARIO | id_usuario PK, nome, email, auth_provider_id, data_nascimento, genero, foto_url, bio, criado_em |
| ORGANIZADOR | id_organizador PK, nome_empresa, email, stripe_account_id, criado_em |
| EVENTO | id_evento PK, id_organizador FK, nome, categoria, descricao, data_hora, local, capacidade, preco_atual, criado_em |
| INGRESSO | id_ingresso PK, id_evento FK, id_usuario FK, codigo, status, preco_pago, comprado_em |
| CURTIDA | id_curtida PK, id_usuario_origem FK, id_usuario_destino FK, id_evento FK, criado_em |
| MATCH | id_match PK, id_usuario_1 FK, id_usuario_2 FK, id_evento FK, criado_em |
| CONVERSA | id_conversa PK, id_match FK UNIQUE, criado_em |
| MENSAGEM | id_mensagem PK, id_conversa FK, id_usuario_remetente FK, texto, enviado_em |

**Chave composta/única relevante:** CURTIDA tem restrição única em `(id_usuario_origem, id_usuario_destino, id_evento)` — impede curtir a mesma pessoa duas vezes no mesmo evento. CONVERSA tem `id_match` como FK **UNIQUE** — garante o 1:1 estrito com MATCH (mesmo padrão do Pagamento–Pedido no case VittaMais).

**Dado histórico/snapshot (mesmo princípio do "preço no momento da venda" da aula):** `INGRESSO.preco_pago` é registrado no momento da compra e nunca deve ser recalculado se `EVENTO.preco_atual` mudar depois — preserva o valor realmente pago.

## 6. Revisão semântica (perguntas de regra de negócio)

- Um usuário pode curtir a mesma pessoa duas vezes no mesmo evento? **Não** — resolvido pela chave única composta em CURTIDA.
- Um match pode existir sem os dois usuários terem ingresso confirmado para o mesmo evento? **Não deveria** — regra de aplicação: só é possível curtir/ver o feed de um evento com `INGRESSO.status = confirmado`.
- Uma conversa pode existir sem match? **Não** — 1:1 estrito via FK UNIQUE.
- O preço pago no ingresso muda se o evento reajustar o preço depois? **Não** — `preco_pago` é snapshot, igual ao `preco_unitario` do ItemPedido na VittaMais.
- Um usuário pode ser organizador e comprador ao mesmo tempo? Em aberto — o MVP trata USUARIO e ORGANIZADOR como entidades separadas; se necessário no futuro, ORGANIZADOR pode referenciar USUARIO via FK opcional.

## 7. Diagrama Entidade-Relacionamento (notação Chen, em Mermaid)

```mermaid
erDiagram
    ORGANIZADOR ||--o{ EVENTO : publica
    EVENTO ||--o{ INGRESSO : "e vendido como"
    USUARIO ||--o{ INGRESSO : compra
    USUARIO ||--o{ CURTIDA : "envia (origem)"
    USUARIO ||--o{ CURTIDA : "recebe (destino)"
    EVENTO ||--o{ CURTIDA : contextualiza
    USUARIO ||--o{ MATCH : participa
    EVENTO ||--o{ MATCH : contextualiza
    MATCH ||--|| CONVERSA : possui
    CONVERSA ||--o{ MENSAGEM : contem
    USUARIO ||--o{ MENSAGEM : envia

    USUARIO {
        int id_usuario PK
        string nome
        string email
        string auth_provider_id
        date data_nascimento
        string genero
        string foto_url
        string bio
        datetime criado_em
    }
    ORGANIZADOR {
        int id_organizador PK
        string nome_empresa
        string email
        string stripe_account_id
        datetime criado_em
    }
    EVENTO {
        int id_evento PK
        int id_organizador FK
        string nome
        string categoria
        string descricao
        datetime data_hora
        string local
        int capacidade
        decimal preco_atual
        datetime criado_em
    }
    INGRESSO {
        int id_ingresso PK
        int id_evento FK
        int id_usuario FK
        string codigo
        string status
        decimal preco_pago
        datetime comprado_em
    }
    CURTIDA {
        int id_curtida PK
        int id_usuario_origem FK
        int id_usuario_destino FK
        int id_evento FK
        datetime criado_em
    }
    MATCH {
        int id_match PK
        int id_usuario_1 FK
        int id_usuario_2 FK
        int id_evento FK
        datetime criado_em
    }
    CONVERSA {
        int id_conversa PK
        int id_match FK
        datetime criado_em
    }
    MENSAGEM {
        int id_mensagem PK
        int id_conversa FK
        int id_usuario_remetente FK
        string texto
        datetime enviado_em
    }
```
