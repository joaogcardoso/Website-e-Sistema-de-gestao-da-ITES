// Executa toda a APD4. Na raiz do repositório:
//   mongosh "mongodb://localhost:27017" --file database/nosql/run_all.js
print('Etapa 1: modelagem'); load('database/nosql/01_modelagem.js');
print('\nEtapa 2: carga de dados fictícios'); load('database/nosql/02_seed.js');
print('\nEtapa 3: operações CRUD'); load('database/nosql/03_crud.js');
print('\nEtapa 4: consultas e agregações'); load('database/nosql/04_consultas.js');
