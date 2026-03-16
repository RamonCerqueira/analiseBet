# Modelo relacional

- `leagues` 1:N `teams`
- `leagues` 1:N `matches`
- `teams` 1:N `matches` (casa e fora)
- `matches` 1:1 `match_stats`
- `matches` 1:N `odds`
- `matches` 1:1 `predictions`
- `matches` 1:N `tips`

## Índices sugeridos

- `matches(date, league_id)`
- `odds(match_id)`
- `predictions(match_id)`
- `users(email)`
