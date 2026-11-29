# Catálogo de heróis

Projeto composto por uma API Express em `backend/` e uma interface React com Vite em `frontend/`.

## Backend

1. Abra um terminal na pasta `backend/`.
2. Instale as dependências:

   ```sh
   npm install
   ```

3. Crie o arquivo `.env` a partir do exemplo e configure a conexão MySQL:

   ```sh
   copy .env.example .env
   ```

   Preencha `DATABASE_URL` com os dados do seu banco. O middleware de autenticação também espera `TOKEN_SECRETO`.
4. Inicie o servidor:

   ```sh
   npm run dev
   ```

A API usa a porta `1938`; a documentação Swagger está em `http://localhost:1938/api-docs`.

## Frontend

1. Em outro terminal, abra `frontend/`.
2. Instale as dependências:

   ```sh
   npm install
   ```

3. Inicie a interface:

   ```sh
   npm run dev
   ```

O Vite informa o endereço local da interface no terminal. A tela de demonstração funciona sem iniciar o backend. Para validar a versão de produção, use `npm run build`.

## Modo de demonstração

O frontend usa Tailwind CSS e guarda as contas de demonstração, a sessão e os heróis no `localStorage` do navegador. A senha é obrigatória no formulário, mas não é verificada nem armazenada. O cadastro e o CRUD são apenas locais: não chamam a API nem gravam no banco.

Esse modo serve para experimentar a interface, não para autenticação segura. Não use senhas nem dados pessoais reais. O backend não foi alterado.
