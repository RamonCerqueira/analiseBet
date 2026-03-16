# Analise Bet

Plataforma SaaS para análise inteligente de apostas em futebol.

## Estrutura

- `backend/`: API NestJS modular (auth, games, analysis, tips, users, subscription).
- `engine/`: motor estatístico Python (Poisson, predictor, value bet).
- `frontend/`: dashboard Next.js + Tailwind.
- `database/`: migrações SQL e documentação do modelo.

## Fluxo

`APIs de futebol -> PostgreSQL -> Engine Python -> API NestJS -> Dashboard Next.js`

## Como subir

```bash
docker compose up --build
```
