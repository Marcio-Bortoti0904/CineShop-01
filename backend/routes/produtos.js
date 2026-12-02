const express = require('express')
const conexao = require('../db')
const { exigirVendedor } = require('../middleware/auth')
const Produto = require('../models/Produto')
const router = express.Router()

const SELECT_PRODUTOS = `
  SELECT p.id, p.vendedor_id, p.nome, p.descricao, p.imagem, p.preco, p.desconto, p.estoque,
         v.nome_loja, u.nome AS nome_vendedor,
         (
           SELECT GROUP_CONCAT(categorias_ordenadas.nome, '||')
           FROM (
             SELECT DISTINCT cp.nome
             FROM produto_categoria pc
             JOIN categoria_produto cp ON cp.id = pc.categoria_id
             WHERE pc.produto_id = p.id
             ORDER BY cp.nome
           ) AS categorias_ordenadas
         ) AS categorias
  FROM produto p
  JOIN vendedor v ON v.usuario_id = p.vendedor_id
  JOIN usuario u ON u.id = v.usuario_id
`

// GET /api/produtos?busca=&categoriaId=&precoMin=&precoMax=
router.get('/', async (req, res) => {
  try {
    const where = []
    const params = []
    if (req.query.busca) {
      where.push('(p.nome LIKE ? OR p.descricao LIKE ?)')
      const termo = `%${String(req.query.busca).trim()}%`
      params.push(termo, termo)
    }
    if (req.query.categoriaId) {
      const categoriaId = Number(req.query.categoriaId)
      if (!Number.isInteger(categoriaId) || categoriaId < 1) {
        return res.status(400).json({ mensagem: 'Identificador de categoria inválido.' })
      }
      where.push('EXISTS (SELECT 1 FROM produto_categoria x WHERE x.produto_id = p.id AND x.categoria_id = ?)')
      params.push(categoriaId)
    }
    if (req.query.precoMin !== undefined) {
      const min = Number(req.query.precoMin)
      if (!Number.isFinite(min) || min < 0) return res.status(400).json({ mensagem: 'Preço mínimo inválido.' })
      where.push('p.preco >= ?')
      params.push(min)
    }
    if (req.query.precoMax !== undefined) {
      const max = Number(req.query.precoMax)
      if (!Number.isFinite(max) || max < 0) return res.status(400).json({ mensagem: 'Preço máximo inválido.' })
      where.push('p.preco <= ?')
      params.push(max)
    }

    const [rows] = await conexao.query(
      `${SELECT_PRODUTOS} ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY p.nome`, params)
    res.json(rows.map(row => new Produto(row).toJSON()))
  } catch (erro) {
    console.error('Erro ao consultar produtos:', erro)
    res.status(500).json({ mensagem: 'Não foi possível carregar os produtos.' })
  }
})

// GET /api/produtos/meus - produtos do vendedor autenticado.
router.get('/meus', exigirVendedor, async (req, res) => {
  try {
    const [rows] = await conexao.query(
      `${SELECT_PRODUTOS} WHERE p.vendedor_id = ? ORDER BY p.nome`, [req.session.usuario.id])
    res.json(rows.map(row => new Produto(row).toJSON()))
  } catch (erro) {
    console.error('Erro ao consultar produtos do vendedor:', erro)
    res.status(500).json({ mensagem: 'Não foi possível carregar seus produtos.' })
  }
})

// GET /api/produtos/:id
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ mensagem: 'Identificador de produto inválido.' })
  try {
    const [rows] = await conexao.query(
      `${SELECT_PRODUTOS} WHERE p.id = ?`, [id])
    if (!rows.length) return res.status(404).json({ mensagem: 'Produto não encontrado.' })
    res.json(new Produto(rows[0]).toJSON())
  } catch (erro) {
    console.error('Erro ao consultar produto:', erro)
    res.status(500).json({ mensagem: 'Não foi possível carregar este produto.' })
  }
})

// Rotas abaixo exigem vendedor autenticado.
function validarProduto(body, parcial = false) {
  const nome = body.nome ?? body.titulo
  if (!parcial && (!nome || !String(nome).trim())) return 'Informe o nome do produto.'
  if (nome !== undefined && !String(nome).trim()) return 'O nome do produto não pode ficar vazio.'
  if (!parcial || body.preco !== undefined) {
    const preco = Number(body.preco)
    if (!Number.isFinite(preco) || preco < 0) return 'Informe um preço numérico igual ou maior que zero.'
  }
  if (body.estoque !== undefined && (!Number.isInteger(Number(body.estoque)) || Number(body.estoque) < 0)) return 'O estoque deve ser um número inteiro igual ou maior que zero.'
  if (body.desconto !== undefined && (!Number.isInteger(Number(body.desconto)) || Number(body.desconto) < 0 || Number(body.desconto) > 100)) return 'O desconto deve ser um número inteiro entre 0 e 100.'
  if (body.categoriaIds !== undefined && (!Array.isArray(body.categoriaIds) || body.categoriaIds.some(id => !Number.isInteger(Number(id)) || Number(id) < 1))) return 'A lista de categorias é inválida.'
  return null
}

async function salvarCategorias(con, produtoId, categoriaIds) {
  if (categoriaIds === undefined) return
  await con.query('DELETE FROM produto_categoria WHERE produto_id = ?', [produtoId])
  for (const categoriaId of [...new Set(categoriaIds.map(Number))]) {
    await con.query(
  'INSERT INTO produto_categoria (produto_id, categoria_id) VALUES (?, ?)',
  [produtoId, categoriaId]
)
  }
}

router.post('/', exigirVendedor, async (req, res) => {
  const erroValidacao = validarProduto(req.body)
  if (erroValidacao) return res.status(400).json({ mensagem: erroValidacao })
  const { nome, titulo, descricao = '', imagem = null, preco, desconto = 0, estoque = 0, categoriaIds = [] } = req.body
  const con = await conexao.getConnection()
  try {
    await con.beginTransaction()
    const [result] = await con.query(
      'INSERT INTO produto (vendedor_id, nome, descricao, imagem, preco, desconto, estoque) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.session.usuario.id, String(nome ?? titulo).trim(), String(descricao), imagem, Number(preco), Number(desconto), Number(estoque)])
    await salvarCategorias(con, result.insertId, categoriaIds)
    await con.commit()
    res.status(201).json({ id: result.insertId, mensagem: 'Produto cadastrado com sucesso.' })
  } catch (erro) {
    await con.rollback()
    console.error('Erro ao cadastrar produto:', erro)
    res.status(400).json({ mensagem: 'Não foi possível cadastrar o produto. Confira as categorias informadas.' })
  } finally {
    con.release()
  }
})

router.put('/:id', exigirVendedor, async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ mensagem: 'Identificador de produto inválido.' })
  const erroValidacao = validarProduto(req.body, true)
  if (erroValidacao) return res.status(400).json({ mensagem: erroValidacao })
  const campos = { nome: req.body.nome ?? req.body.titulo, descricao: req.body.descricao, imagem: req.body.imagem,
    preco: req.body.preco, desconto: req.body.desconto, estoque: req.body.estoque }
  const con = await conexao.getConnection()
  try {
    await con.beginTransaction()
    const [atual] = await con.query('SELECT id FROM produto WHERE id = ? AND vendedor_id = ?', [id, req.session.usuario.id])
    if (!atual.length) {
      await con.rollback()
      return res.status(404).json({ mensagem: 'Produto não encontrado na sua loja.' })
    }
    const sets = []
    const valores = []
    for (const [campo, valor] of Object.entries(campos)) {
      if (valor !== undefined) { sets.push(`${campo} = ?`); valores.push(campo === 'nome' ? String(valor).trim() : valor) }
    }
    if (sets.length) await con.query(`UPDATE produto SET ${sets.join(', ')} WHERE id = ? AND vendedor_id = ?`, [...valores, id, req.session.usuario.id])
    await salvarCategorias(con, id, req.body.categoriaIds)
    await con.commit()
    res.json({ mensagem: 'Produto atualizado com sucesso.' })
  } catch (erro) {
    await con.rollback()
    console.error('Erro ao atualizar produto:', erro)
    res.status(400).json({ mensagem: 'Não foi possível atualizar o produto.' })
  } finally {
    con.release()
  }
})

router.delete('/:id', exigirVendedor, async (req, res) => {
  const id = Number(req.params.id)
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ mensagem: 'Identificador de produto inválido.' })
  try {
    const [result] = await conexao.query('DELETE FROM produto WHERE id = ? AND vendedor_id = ?', [id, req.session.usuario.id])
    if (!result.affectedRows) return res.status(404).json({ mensagem: 'Produto não encontrado na sua loja.' })
    res.json({ mensagem: 'Produto removido com sucesso.' })
  } catch (erro) {
    if (erro.code === 'SQLITE_CONSTRAINT_FOREIGNKEY' || String(erro.message).includes('FOREIGN KEY constraint failed')) return res.status(409).json({ mensagem: 'Este produto possui pedidos e não pode ser removido.' })
    console.error('Erro ao remover produto:', erro)
    res.status(500).json({ mensagem: 'Não foi possível remover o produto.' })
  }
})

module.exports = router