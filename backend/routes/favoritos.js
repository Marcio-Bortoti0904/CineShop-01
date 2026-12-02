const express = require('express')
const conexao = require('../db')
const { exigirLogin } = require('../middleware/auth')
const router = express.Router()

router.use(exigirLogin)

const TIPOS = {
  conteudo: { tabela: 'favorito_conteudo', coluna: 'conteudo_id', tabelaAlvo: 'conteudo' },
  produto: { tabela: 'favorito_produto', coluna: 'produto_id', tabelaAlvo: 'produto' }
}

async function idFavoritos(usuarioId) {
  const [listas] = await conexao.query(
    'SELECT id FROM favoritos WHERE usuario_id = ? ORDER BY id LIMIT 1',
    [usuarioId]
  )
  if (listas.length) return listas[0].id

  const [resultado] = await conexao.query(
    'INSERT INTO favoritos (usuario_id) VALUES (?)',
    [usuarioId]
  )
  return resultado.insertId
}

// GET /api/favoritos -> { conteudos: [ids], produtos: [ids] }
router.get('/', async (req, res) => {
  try {
    const favoritoId = await idFavoritos(req.session.usuario.id)
    const [conteudos] = await conexao.query(
      'SELECT conteudo_id AS id FROM favorito_conteudo WHERE favorito_id = ?',
      [favoritoId]
    )
    const [produtos] = await conexao.query(
      'SELECT produto_id AS id FROM favorito_produto WHERE favorito_id = ?',
      [favoritoId]
    )
    res.json({
      conteudos: conteudos.map(item => Number(item.id)),
      produtos: produtos.map(item => Number(item.id))
    })
  } catch (erro) {
    console.error('Erro ao carregar favoritos:', erro)
    res.status(500).json({ mensagem: 'Não foi possível carregar os favoritos.' })
  }
})

// PUT /api/favoritos/:tipo/:id
router.put('/:tipo/:id', async (req, res) => {
  const cfg = TIPOS[req.params.tipo]
  const id = Number(req.params.id)
  if (!cfg) return res.status(400).json({ mensagem: 'Tipo inválido.' })
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ mensagem: 'Identificador inválido.' })
  }

  try {
    const [alvo] = await conexao.query(
      `SELECT id FROM ${cfg.tabelaAlvo} WHERE id = ?`,
      [id]
    )
    if (!alvo.length) return res.status(404).json({ mensagem: 'Item não encontrado.' })

    const favoritoId = await idFavoritos(req.session.usuario.id)
    await conexao.query(
      `INSERT OR IGNORE INTO ${cfg.tabela} (favorito_id, ${cfg.coluna}) VALUES (?, ?)`,
      [favoritoId, id]
    )
    res.status(200).json({ mensagem: 'Adicionado aos favoritos.', favorito: true })
  } catch (erro) {
    console.error('Erro ao adicionar favorito:', erro)
    res.status(500).json({ mensagem: 'Não foi possível adicionar aos favoritos.' })
  }
})

// DELETE /api/favoritos/:tipo/:id
router.delete('/:tipo/:id', async (req, res) => {
  const cfg = TIPOS[req.params.tipo]
  const id = Number(req.params.id)
  if (!cfg) return res.status(400).json({ mensagem: 'Tipo inválido.' })
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ mensagem: 'Identificador inválido.' })
  }

  try {
    const favoritoId = await idFavoritos(req.session.usuario.id)
    await conexao.query(
      `DELETE FROM ${cfg.tabela} WHERE favorito_id = ? AND ${cfg.coluna} = ?`,
      [favoritoId, id]
    )
    res.json({ mensagem: 'Removido dos favoritos.', favorito: false })
  } catch (erro) {
    console.error('Erro ao remover favorito:', erro)
    res.status(500).json({ mensagem: 'Não foi possível remover dos favoritos.' })
  }
})

module.exports = router