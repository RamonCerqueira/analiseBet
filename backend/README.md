# Backend - Analise Bet

Arquitetura modular em NestJS, separada por contexto:

- `auth`: autenticação e registro.
- `games`: jogos do dia e detalhe por jogo.
- `analysis`: predições e value bets consumidos do motor Python.
- `tips`: recomendações automáticas.
- `users`: dashboard do usuário.
- `subscription`: planos SaaS.

## Endpoints REST

- `GET /api/games/today`
- `GET /api/games/:id`
- `GET /api/predictions`
- `GET /api/tips`
- `GET /api/valuebets`
- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/user/dashboard`

## Fluxo de dados

1. Ingestão de API de futebol persiste dados no PostgreSQL.
2. Motor Python lê dados normalizados e gera probabilidades.
3. API NestJS expõe predições, value bets e dicas ao frontend.
4. Redis é usado para cache de respostas e jobs agendados.
