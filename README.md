<div align="center">
  <img src="public/favicon.svg" width="72" alt="LisDo" />
  <h1>LisDo</h1>
  <p><strong>Espaço para o que importa.</strong></p>
  <p>Uma lista de tarefas sem login, com categorias e persistência real no servidor.</p>
  <p>TypeScript · React · Vinext · Drizzle ORM · Cloudflare D1</p>
</div>

## O projeto

LisDo transforma planos em pequenos passos. Interface em português, responsiva, com uma identidade verde inspirada em crescimento e foco. A aplicação começa vazia: crie suas categorias e sua primeira tarefa.

**Site:** https://lisdo-allyxzs.mattemodel.chatgpt.site

## Funcionalidades

- Acesso direto, sem login: abra e comece a organizar.
- Criar, listar, editar e excluir tarefas; concluir e reabrir.
- Criar, renomear, colorir e excluir categorias sem apagar suas tarefas.
- Anotações, prioridades e prazo por tarefa.
- Busca, filtros por categoria, pendentes, dia atual, atrasadas e concluídas.
- Ordenação por criação, prioridade ou prazo; resumo de progresso.
- Persistência em banco SQL, em um único espaço compartilhado.
- Validação no servidor, verificação de origem nas mutações e consultas parametrizadas.

## Conceitos aplicados

| Requisito | Implementação |
| --- | --- |
| CRUD | API `/api/data` e formulários de tarefas e categorias |
| POO | `Task` encapsula regras de prazo, `TaskCollection` organiza consultas em memória, `TaskRepository` encapsula acesso ao banco |
| Estruturas de dados | `Map<string, Task>` indexado por ID; arrays filtrados e ordenados para visualização |
| Persistência | Cloudflare D1 (SQLite), Drizzle ORM, migrações versionadas |

## Estrutura

```text
app/
  dashboard.tsx        Interface e formulários
  api/data/route.ts    Validação da API
lib/
  task.ts             Entidades e coleção indexada
  repository.ts       Repositório SQL
db/schema.ts          Tabelas e índices
drizzle/              Migrações e metadados
tests/                Testes de domínio e integração local
```

## Desenvolvimento local

Requer Node.js 22.13+ e npm.

```bash
npm ci
npm run db:generate
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_thankful_norrin_radd.sql
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_remove_user_id.sql
npm run dev
```

Aplique cada migração local apenas uma vez. O estado local está em `.wrangler/state` e não vai ao Git. O servidor informa o endereço da prévia.

Não há login nem contas: quem acessa o site vê e edita o mesmo espaço de tarefas. Por isso, trate a publicação como um espaço compartilhado — não exponha a API publicamente esperando privacidade entre visitantes.

## Testes

```bash
npx tsc --noEmit
node --experimental-strip-types --experimental-transform-types --test tests/task.test.ts
```

`tests/api-integration.py` testa a API exclusivamente em uma prévia local e banco descartável. Inclui CRUD sem login, persistência entre requisições e origem inválida. Ajuste o endereço local no script conforme a porta informada pelo servidor.

## Publicação

O manifesto `.openai/hosting.json` declara o projeto Sites e o binding D1 `DB`. O pipeline compila um Worker, aplica as migrações e publica a aplicação. O repositório contém o código; GitHub Pages, por ser estático, não executa esta API.

## Escopo da versão inicial

Sem login e sem contas: um único espaço compartilhado de tarefas. Não inclui colaboração em tempo real, notificações ou recorrência de tarefas.

## Validação desta entrega

Remoção do login/logout com ChatGPT e da identidade Sites: código, API, schema (migração `0001_remove_user_id`), testes de integração e este README atualizados. Verificação registrada no CHANGELOG.
