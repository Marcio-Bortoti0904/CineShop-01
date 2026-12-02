const express = require('express')
const conexao = require('../db')
const Conteudo = require('../models/Conteudo')

const router = express.Router()

// Consulta pública do catálogo
router.get('/', async (req, res) => {
  try {
    const where = []
    const params = []

    if (req.query.busca) {
      where.push('c.titulo LIKE ?')
      params.push(`%${String(req.query.busca).trim()}%`)
    }

    if (req.query.tipo) {
      const tipo = String(req.query.tipo).trim().toUpperCase()

      if (!['FILME', 'SERIE'].includes(tipo)) {
        return res.status(400).json({
          mensagem: 'Tipo inválido. Use FILME ou SERIE.'
        })
      }

      where.push('c.tipo = ?')
      params.push(tipo)
    }

    if (req.query.categoriaId) {
      const categoriaId = Number(req.query.categoriaId)

      if (!Number.isInteger(categoriaId) || categoriaId < 1) {
        return res.status(400).json({
          mensagem: 'Categoria inválida.'
        })
      }

      where.push(`
        EXISTS (
          SELECT 1
          FROM conteudo_categoria relFiltro
          WHERE relFiltro.conteudo_id = c.id
          AND relFiltro.categoria_id = ?
        )
      `)

      params.push(categoriaId)
    }

    const sql = `
      SELECT
        c.id,
        c.titulo,
        c.ano_lancamento,
        c.sinopse,
        c.classificacao,
        c.imagem,
        c.tipo,

        (
          SELECT GROUP_CONCAT(categorias_ordenadas.nome, '||')
          FROM (
            SELECT DISTINCT cc.nome
            FROM conteudo_categoria rel
            INNER JOIN categoria_conteudo cc ON cc.id = rel.categoria_id
            WHERE rel.conteudo_id = c.id
            ORDER BY cc.nome
          ) AS categorias_ordenadas
        ) AS categorias

      FROM conteudo c

      ${where.length ? `WHERE ${where.join(' AND ')}` : ''}

      ORDER BY c.titulo
    `

    const [rows] = await conexao.query(sql, params)

    const catalogo = rows.map(row => {
      const conteudo = new Conteudo(row)
      return conteudo.toJSON()
    })

    return res.json(catalogo)

  } catch (erro) {
    console.error('ERRO REAL AO CARREGAR CATÁLOGO:', erro)

    return res.status(500).json({
      mensagem: 'Não foi possível carregar o catálogo.',
      erro: erro.message
    })
  }
})

// Consulta individual de filme ou série
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({
      mensagem: 'Identificador inválido.'
    })
  }

  try {
    const sql = `
      
SELECT
  c.id,
  c.titulo,
  c.logo,
  c.archive_id,
  c.ano_lancamento,
  c.lancamento_texto,
  c.sinopse,
  c.classificacao,
  c.imagem,
  c.tipo,
  c.diretor,
  c.duracao_texto,

  (
    SELECT GROUP_CONCAT(categorias_ordenadas.nome, '||')
    FROM (
      SELECT DISTINCT cc.nome
      FROM conteudo_categoria rel
      INNER JOIN categoria_conteudo cc ON cc.id = rel.categoria_id
      WHERE rel.conteudo_id = c.id
      ORDER BY cc.nome
    ) AS categorias_ordenadas
  ) AS categorias

FROM conteudo c
WHERE c.id = ?

    `

    const [rows] = await conexao.query(sql, [id])

    if (!rows.length) {
      return res.status(404).json({
        mensagem: 'Filme ou série não encontrado.'
      })
    }

    const conteudo = new Conteudo(rows[0])

    return res.json(conteudo.toJSON())

  } catch (erro) {
    console.error('ERRO REAL AO CONSULTAR CONTEÚDO:', erro)

    return res.status(500).json({
      mensagem: 'Não foi possível carregar este conteúdo.',
      erro: erro.message
    })
  }
})

module.exports = router