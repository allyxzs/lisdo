# Changelog

## 2026-12-14 — Sem login

- Removidos o login e o logout com ChatGPT e tudo que era relacionado: integração de identidade Sites (`app/chatgpt-auth.ts`, neutralizado — pode ser excluído do repositório), tela/botões de entrada e saída, cabeçalhos de identidade e o isolamento de registros por usuário.
- API `/api/data` aberta sem autenticação (mantidas a validação de origem nas mutações e a validação de campos com Zod).
- Schema sem `user_id`: nova migração `drizzle/0001_remove_user_id.sql` remove os índices de proprietário e as colunas `user_id` de `categories` e `tasks`. Aplique-a uma vez em bancos criados pela migração `0000`.
- Teste de integração atualizado para o acesso sem login.
- Limite honesto: sem contas, todos os visitantes compartilham o mesmo espaço de tarefas; não há privacidade entre visitantes.

## 2026-12-14 — Versão inicial

- LisDo com CRUD de tarefas e categorias, prioridades, prazos, busca, filtros e persistência em Cloudflare D1.
