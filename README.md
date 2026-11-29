# Catálogo de heróis

Projeto com API Express/Prisma em `backend/` e interface React/Vite em `frontend/`.
O cadastro e o login consultam o banco de dados; as alterações do CRUD usam um
Bearer token compartilhado, no mesmo estilo do projeto de referência.

## Backend

1. Abra um terminal na pasta `backend/` e instale as dependências:

   ```sh
   npm install
   ```

2. Crie o arquivo de ambiente:

   ```powershell
   Copy-Item .env.example .env
   ```

   Configure `DATABASE_URL` para o seu MySQL. Mantenha `TOKEN_SECRETO` igual ao
   valor configurado no frontend. `FRONTEND_URL` deve apontar para
   `http://localhost:1939`.

3. Aplique as migrations e inicie a API:

   ```sh
   npx prisma migrate deploy
   npm run dev
   ```

A API usa a porta `1938`; a documentação Swagger está em
`http://localhost:1938/api-docs`.

## Frontend

1. Em outro terminal, abra `frontend/` e instale as dependências:

   ```sh
   npm install
   ```

2. Crie o arquivo de ambiente:

   ```powershell
   Copy-Item .env.example .env
   ```

   Confira que `VITE_TOKEN_SECRETO` é igual ao `TOKEN_SECRETO` do backend.
   Ajuste `VITE_API_URL` se a API não estiver em `http://localhost:1938`.
3. Inicie a interface:

   ```sh
   npm run dev
   ```

A interface fica disponível em `http://localhost:1939`. A porta é fixa:
se estiver ocupada, o Vite informará o conflito. Para validar a versão de produção,
use `npm run build`.

## Autenticação de demonstração

- `POST /usuarios/cadastrar` cria uma conta; senhas são armazenadas com bcrypt.
- `POST /usuarios/login` valida as credenciais e retorna os dados públicos do usuário.
- `GET /herois` e `GET /herois/:id` são públicos.
- `POST /herois`, `PATCH /herois/:id` e `DELETE /herois/:id` exigem
  `Authorization: Bearer <TOKEN_SECRETO>`.
- O placeholder `to_sem_ideia_do_que_colocar_aqui` é apenas para desenvolvimento.
  Como o valor `VITE_` é incluído no frontend, esse token é público e não deve
  ser usado para proteger dados ou sistemas reais.
