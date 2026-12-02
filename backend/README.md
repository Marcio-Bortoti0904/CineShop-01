# CineShop — API Backend

API REST desenvolvida com Node.js, Express e SQLite. O banco inicial está em `data/cineshop.sqlite`.

## Requisitos
- Node.js 22.18.0 ou superior (mesma versão recomendada para o frontend).
- npm.

## Instalação local
Na pasta `backend`, execute:

```bash
npm install
```

Copie `.env.example` para `.env` e configure `SESSION_SECRET`. O banco SQLite já acompanha o projeto; não instale nem configure MySQL.

## Execução
```bash
npm start
```

Em desenvolvimento: `npm run dev`. Testes: `npm test`.

A API inicia por padrão na porta 3000. Verifique `http://localhost:3000/` e `http://localhost:3000/teste-banco`.

## Configuração
- `PORT`: porta do servidor (o serviço de hospedagem pode defini-la automaticamente).
- `FRONTEND_URL`: origem do frontend; aceita mais de uma URL separada por vírgula.
- `SESSION_SECRET`: segredo longo e exclusivo para assinar os cookies de sessão.
- `DB_FILE`: caminho do arquivo SQLite, relativo à pasta `backend` ou absoluto.
- `NODE_ENV=production`: ativa cookies seguros para HTTPS.

## Hospedagem
O backend deve ser hospedado separadamente do frontend Netlify. Use armazenamento persistente para o arquivo SQLite e configure `FRONTEND_URL` com o domínio publicado no Netlify. Não use o banco em disco temporário de um serviço que apaga arquivos em reinicializações.

## Rotas principais
| Método | Rota | Finalidade |
|---|---|---|
| POST | `/api/auth/register` | Cadastro |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Consultar sessão |
| POST | `/api/auth/logout` | Encerrar sessão |
| GET | `/api/filmes` | Listar filmes e séries |
| GET | `/api/filmes/:id` | Detalhar conteúdo |
| GET | `/api/produtos` | Listar produtos |
| GET | `/api/produtos/:id` | Detalhar produto |
| GET | `/api/favoritos` | Consultar favoritos |
| POST | `/api/pedidos` | Finalizar pedido simulado |
| GET | `/api/pedidos` | Consultar pedidos |