#Nome: Matheus Gabriel Correa Braga Viana
#R.A: 6325053

# Comparação Postgres vs MongoDB com JSON profundo

## Missão 1
Docker Compose configurado para Postgres e MongoDB.

## Missão 2
Inserção de JSON com 15 níveis realizada em:
- PostgreSQL (JSONB)
- MongoDB

## Missão 3
Consulta ao nível mais profundo (15º nível)

### PostgreSQL
- Sintaxe complexa (#>>)
- Menos legível
- Maior esforço

### MongoDB
- Dot notation simples
- Mais legível
- Menor esforço

## Conclusão
MongoDB é mais adequado para dados altamente aninhados.
PostgreSQL suporta JSONB, mas a complexidade das queries é maior.
