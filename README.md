<div align="center">
  <img src="public/favicon.svg" width="72" alt="LisDo" />
  <h1>LisDo</h1>
  <p><strong>Espaço para o que importa.</strong></p>
  <p>Uma lista de tarefas com login, categorias e persistência real no servidor.</p>
  <p>TypeScript · React · Vinext · Drizzle ORM · Cloudflare D1</p>
</div>

## O projeto

LisDo transforma planos em pequenos passos. Interface em português, responsiva, com uma identidade verde inspirada em crescimento e foco. A aplicação começa vazia: crie suas categorias e sua primeira tarefa.

**Site:** https://lisdo-allyxzs.mattemodel.chatgpt.site (acesso privado ao proprietário no Sites).

## Funcionalidades

- Login e logout com ChatGPT, integrados à plataforma Sites.
- Criar, listar, editar e excluir tarefas; concluir e reabrir.
- Criar, renomear, colorir e excluir categorias sem apagar suas tarefas.
- Anotações, prioridades e prazo por tarefa.
- Busca, filtros por categoria, pendentes, dia atual, atrasadas e concluídas.
- Ordenação por criação, prioridade ou prazo; resumo de progresso.
- Persistência em banco SQL e isolamento de registros por usuário.
- Validação no servidor, verificação de origem nas mutações e consultas parametrizadas.

## Conceitos aplicados

| Requisito | Implementação |
| --- | --- |
| CRUD | API `/api/data` e formulários de tarefas e categorias |
| POO | `Task` encapsula regras de prazo, `TaskCollection` organiza consultas em memória, `TaskRepository` encapsula acesso ao banco |
| Estruturas de dados | `Map<string, Task>` indexado por ID; arrays filtrados e ordenados para visualização |
| Persistência | Cloudflare D1 (SQLite), Drizzle ORM, migrações versionadas, índices por usuário |
| Login | Identidade verificada pelo Sites; cada operação restringe dados ao usuário autenticado |

## Estrutura

```text
app/
  dashboard.tsx        Interface e formulários
  api/data/route.ts    Autorização e validação da API
  chatgpt-auth.ts      Integração de identidade Sites
lib/
  task.ts             Entidades e coleção indexada
  repository.ts       Repositório SQL por usuário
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
npm run dev
```

Aplique cada migração local apenas uma vez. O estado local está em `.wrangler/state` e não vai ao Git. O servidor informa o endereço da prévia.

O login real é fornecido pelo gateway Sites na publicação. A prévia local sem identidade exibe a tela de entrada; ela não simula uma conta. Os cabeçalhos de identidade são confiáveis apenas atrás do gateway Sites. Não exponha o servidor local diretamente como serviço público nem publique esta API fora do Sites sem substituir a autenticação por uma integração verificada.

## Testes

```bash
npx tsc --noEmit
node --experimental-strip-types --experimental-transform-types --test tests/task.test.ts
```

`tests/api-integration.py` testa a API com identidades fictícias exclusivamente em uma prévia local e banco descartável. Inclui CRUD, persistência entre requisições, recusa de acesso anônimo, origem inválida e isolamento entre usuários. Ajuste o endereço local no script conforme a porta informada pelo servidor.

## Publicação

O manifesto `.openai/hosting.json` declara o projeto Sites e o binding D1 `DB`. O pipeline compila um Worker, aplica as migrações e publica a aplicação. O repositório contém o código; GitHub Pages, por ser estático, não executa esta API.

## Escopo da versão inicial

Login com ChatGPT (sem senha própria). Não inclui colaboração, notificações ou recorrência de tarefas. O acesso do site está restrito ao proprietário; tornar o repositório público não torna o site público.

## Validação desta entrega

Build de produção, checagem TypeScript e três testes de domínio aprovados. Interface inicial e abertura do painel de categorias conferidas no navegador. O teste de integração HTTP está incluído, mas não foi concluído nesta execução: o shell não alcançou a porta da prévia gerenciada. O fluxo de login completo e as mutações autenticadas em produção ainda precisam de validação na conta do proprietário.
