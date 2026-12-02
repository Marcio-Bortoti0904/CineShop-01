# CineShop

**Entretenimento e cultura geek em um só lugar!**

O CineShop é uma plataforma que reúne entretenimento audiovisual e comércio de produtos temáticos. A proposta é oferecer, em um único ambiente, um catálogo de filmes e séries e uma loja virtual de produtos relacionados ao universo geek.

---

## Objetivos do projeto

- Reunir conteúdos audiovisuais e produtos temáticos em uma única plataforma.
- Oferecer uma experiência de navegação simples e organizada.
- Permitir a consulta de filmes, séries e produtos.
- Desenvolver funcionalidades de usuários, favoritos e pedidos.
- Integrar uma interface desenvolvida em Vue.js com uma API e um banco de dados relacional.

## Funcionalidades

### Catálogo audiovisual
- Exibição de filmes e séries.
- Organização dos conteúdos por categorias.
- Pesquisa de títulos.
- Páginas de detalhes dos conteúdos.
- Área de reprodução de conteúdo.

### Pixel Shop — Loja Geek
- Catálogo de produtos temáticos.
- Organização por categorias.
- Exibição de imagens, descrições e preços.
- Detalhes dos produtos.
- Carrinho de compras.

### Usuários
- Telas de login e cadastro.
- Perfil de usuário.
- Diferenciação entre usuários comuns e vendedores.
- Sistema de autenticação no backend.

### Recursos adicionais
- Lista de favoritos.
- Sistema de pedidos.
- Área de vendedor.
- Comunicação entre usuários.

**Observação:** algumas funcionalidades estão em desenvolvimento e ainda precisam de integração ou testes para serem consideradas concluídas.

---

## Tecnologias utilizadas

### Frontend
- **HTML5:** estrutura das páginas.
- **CSS3:** estilização e identidade visual.
- **JavaScript:** interatividade e lógica da aplicação.
- **Vue.js:** desenvolvimento da interface por componentes.
- **Vue Router:** navegação entre páginas.
- **Pinia:** gerenciamento de estado.
- **Vite:** ambiente de desenvolvimento do frontend.

### Backend
- **Node.js:** ambiente de execução JavaScript.
- **Express:** criação e organização da API.
- **MySQL2:** comunicação com o banco de dados MySQL.
- **MySQL:** gerenciamento dos dados.
- **bcrypt:** proteção de senhas por hash.
- **express-session:** gerenciamento de sessões.
- **dotenv:** gerenciamento de variáveis de ambiente.
- **CORS:** configuração de comunicação entre frontend e backend.

### Ferramentas
- Visual Studio Code.
- Git e GitHub.
- MySQL Workbench.
- Navegador web.

---

## Estrutura do projeto

A estrutura principal está organizada da seguinte maneira:

```text
CineShop/
│
├── public/
│   ├── imagem/
│   ├── produtos/
|   ├── filmes/
|   ├── fontes/
|   ├── Categorias/
|   ├── rostos/
│
├── src/
│   ├── api.js
│   ├── App.vue
│   ├── main.js
│   │
│   ├── components/
│   │   ├── cabecalho/
│   │   ├── card/
│   │   ├── chatVoly/
│   │   ├── mascote/
│   │   ├── objetos/
│   │   ├── PixelShop/
│   │   └── streaming/
│   │
│   ├── css/
│   │
│   ├── data/
│   │
│   ├── router/
│   │
│   ├── stories/
│   │
│   └── views/
│
└── backend/
    ├── db.js
    ├── server.js
    ├── middleware/
    └── routes/
```

### Organização do frontend

- `components/`: componentes reutilizáveis da interface.
- `views/`: páginas da aplicação.
- `data/`: dados e estados utilizados pela aplicação.
- `router/`: configuração das rotas de navegação.
- `css/`: arquivos de estilização.
- `stories/`: estruturas relacionadas às histórias de usuário.
- `api.js`: comunicação entre o frontend e o backend.

### Organização do backend

- `server.js`: inicialização do servidor Express e registro das rotas.
- `db.js`: configuração da conexão com o MySQL.
- `middleware/`: autenticação e controle de acesso.
- `routes/`: definição das rotas e operações da API.

---

## Como executar o projeto

### 1. Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js.
- npm.
- MySQL.
- Um editor de código, como o Visual Studio Code.

### 2. Executando o frontend

No terminal, acesse a pasta principal do projeto:

```bash
npm install
npm run dev
```

O Vite disponibilizará o endereço local para acessar a aplicação, normalmente:

```text
http://localhost:5173
```

### 3. Configurando o backend

Acesse a pasta do backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` na pasta `backend`, utilizando como referência:

```env
DB_HOST=localhost
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_PORT=3306
DB_NAME=cineshop

PORT=3000
FRONTEND_URL=http://localhost:5173

SESSION_SECRET=coloque_um_segredo_proprio
```

Preencha as variáveis com os dados do seu ambiente MySQL.

Depois, inicie o servidor:

```bash
node server.js
```

O backend utilizará, por padrão, a porta 3000.

A rota inicial da API pode ser acessada em:

```text
http://localhost:3000/
```

A rota `/teste-banco` também está disponível para verificar a conexão com o banco de dados.

### 4. Configurando a comunicação

O arquivo `src/api.js` define o endereço da API.

Por padrão, o frontend utiliza:

```text
http://localhost:3000
```

Para utilizar outro endereço, configure a variável de ambiente `VITE_API_URL` no frontend.

---

## Banco de Dados

O CineShop utiliza MySQL como sistema de gerenciamento de banco de dados.

A modelagem deve contemplar as entidades necessárias para o funcionamento da plataforma, seus atributos, chaves primárias, chaves estrangeiras e relacionamentos.

O projeto também prevê a utilização de conceitos de modelagem relacional, como entidades associativas e entidades fracas, além da aplicação das formas normais.

Os arquivos do diagrama MER, dicionário de dados e scripts SQL devem acompanhar a entrega do projeto.

---

## Situação do desenvolvimento

O CineShop está em fase de desenvolvimento e integração.

As principais frentes de trabalho são:

- Finalização das interfaces do catálogo e da Pixel Shop.
- Integração dos componentes de carrinho.
- Conclusão da autenticação e do gerenciamento de usuários.
- Integração das funcionalidades do frontend com a API.
- Revisão das rotas do backend.
- Finalização e validação do banco de dados.
- Testes gerais da aplicação.

---

## Considerações finais

O CineShop busca integrar entretenimento audiovisual e comércio eletrônico em uma única plataforma, proporcionando uma experiência organizada para quem deseja encontrar conteúdos e produtos relacionados ao universo geek.

O desenvolvimento do projeto envolve a aplicação prática de conhecimentos de programação Frontend, Backend, Banco de Dados e organização de projetos de software.

---

**Projeto Integrador — CineShop**

Desenvolvimento acadêmico.

**Repositório:** []

**Integrantes:** [Márcio Bortoti, Nathan Stobbe, Pedro Feliciano e João Gabriel]

**Instituição:** [Colégio Estadual cívico-militar Marechal Rondon]