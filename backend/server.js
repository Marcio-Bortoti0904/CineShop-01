const express = require('express')
const cors = require('cors')
const session = require('express-session')
require('dotenv').config()

const conexao = require('./db')
const app = express()

// Necessário quando a API está atrás de um proxy HTTPS (Render, Railway etc.).
if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1)

const origensPermitidas = (process.env.FRONTEND_URL || 'http://localhost:5173')
  .split(',').map(origem => origem.trim()).filter(Boolean)
app.use(cors({
  origin(origem, callback) {
    if (!origem || origensPermitidas.includes(origem)) return callback(null, true)
    return callback(new Error(`Origem não autorizada pelo CORS: ${origem}`))
  },
  credentials: true
}))
app.use(express.json({ limit: '2mb' }))
app.use(session({
  name: 'cineshop.sid',
  secret: process.env.SESSION_SECRET || 'chave-local-apenas-para-desenvolvimento-nao-publicar',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: 24 * 60 * 60 * 1000
  }
}))

app.use('/api/auth', require('./routes/auth'))
app.use('/api/filmes', require('./routes/filmes'))
app.use('/api/produtos', require('./routes/produtos'))
app.use('/api/favoritos', require('./routes/favoritos'))

app.use('/api/pedidos', require('./routes/pedidos'))
app.use('/api/vendedor', require('./routes/vendedor'))
app.use('/api/mensagens', require('./routes/mensagens'))

app.get('/', (req, res) => res.json({ mensagem: 'API do CineShop funcionando!' }))
app.get('/teste-banco', async (req, res) => {
  try {
    const [linhas] = await conexao.query("SELECT COUNT(*) AS tabelas FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
    res.json({ mensagem: 'Conexão com o SQLite realizada!', banco: 'cineshop.sqlite', tabelas: linhas[0].tabelas })
  } catch (erro) {
    console.error('Erro ao conectar ao SQLite:', erro.message)
    res.status(500).json({ mensagem: 'Não foi possível conectar ao banco de dados.' })
  }
})

app.use((req, res) => res.status(404).json({ mensagem: 'Rota não encontrada.' }))
app.use((erro, req, res, next) => {
  console.error('Erro não tratado na API:', erro)
  res.status(500).json({ mensagem: 'Erro interno do servidor.' })
})

const porta = Number(process.env.PORT) || 3000
app.listen(porta, () => console.log(`Servidor do CineShop rodando na porta ${porta}`))