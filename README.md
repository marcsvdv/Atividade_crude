# Atividade_crude
atividade de cpw3 crude 

# Atividade CRUD - Express.js

Cada exercício está em um arquivo separado, rodando em uma porta diferente.

| Arquivo | Porta | Recurso |
|---|---|---|
| `server-filmes.js` | 3001 | Filmes |
| `server-musicas.js` | 3002 | Músicas |
| `server-produtos.js` | 3003 | Produtos |
| `server-disciplinas.js` | 3004 | Disciplinas (CRUD completo) |

## Como rodar

```bash
npm install
node server-filmes.js        # roda em http://localhost:3001
node server-musicas.js       # roda em http://localhost:3002
node server-produtos.js      # roda em http://localhost:3003
node server-disciplinas.js   # roda em http://localhost:3004
```

Abra um terminal para cada um (ou rode em background), pois cada servidor fica "escutando" e ocupa o terminal.

## Rotas

### 1) Filmes (porta 3001)
- `GET /filmes` — lista todos
- `GET /filmes/:id` — busca por id
- `GET /bem-avaliados` — filmes com nota >= 9
- `GET /filmes/ano/:ano` — busca por ano

### 2) Músicas (porta 3002)
- `GET /musicas` — lista todas
- `GET /musicas/:id` — busca por id
- `GET /artista/:nome` — músicas daquele artista
- `GET /top` — músicas com nota >= 9

### 3) Produtos (porta 3003)
- `GET /produtos` — lista todos
- `GET /produtos/:id` — busca por id
- `GET /caros` — preço > 1000
- `GET /baratos` — preço < 200

### 4) Disciplinas (porta 3004) — CRUD completo
- `GET /disciplinas` — lista todas
- `GET /disciplinas/:id` — busca por id
- `POST /disciplinas` — cria uma disciplina. Body JSON: `{ "nome": "...", "professor": "...", "cargaHoraria": 60 }`
- `PUT /disciplinas/:id` — atualiza uma disciplina
- `DELETE /disciplinas/:id` — remove uma disciplina

## Testando

Exemplos com `curl` (pode usar também Postman/Insomnia):

```bash
curl http://localhost:3001/filmes
curl http://localhost:3001/bem-avaliados
curl http://localhost:3001/filmes/ano/2010

curl http://localhost:3002/musicas
curl http://localhost:3002/top
curl http://localhost:3002/artista/Matuê

curl http://localhost:3003/produtos
curl http://localhost:3003/caros
curl http://localhost:3003/baratos

curl http://localhost:3004/disciplinas
curl -X POST http://localhost:3004/disciplinas -H "Content-Type: application/json" -d "{\"nome\":\"Matemática\",\"professor\":\"João\",\"cargaHoraria\":60}"
curl -X PUT http://localhost:3004/disciplinas/1 -H "Content-Type: application/json" -d "{\"cargaHoraria\":90}"
curl -X DELETE http://localhost:3004/disciplinas/1
```

Todas as rotas foram testadas manualmente antes do envio.
