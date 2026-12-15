# APD4 — Solução NoSQL (MongoDB)

Documentação completa: [docs/database/nosql.md](../../docs/database/nosql.md).

```sh
docker compose -f database/nosql/compose.mongo.yaml up -d
mongosh "mongodb://localhost:27017" --file database/nosql/run_all.js
```

Executar a partir da raiz do repositório. Para regenerar a carga: `node database/nosql/tools/gerar_seed.js`.
