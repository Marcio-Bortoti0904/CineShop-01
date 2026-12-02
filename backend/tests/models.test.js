const test = require('node:test')
const assert = require('node:assert/strict')
const Conteudo = require('../models/Conteudo')
const Produto = require('../models/Produto')
const ItemPedido = require('../models/ItemPedido')
const Usuario = require('../models/Usuario')
const Pedido = require('../models/Pedido')
const Mensagem = require('../models/Mensagem')

test('Conteudo normaliza tipo e categorias para o frontend', () => {
  const item = new Conteudo({ id: 9, titulo: 'Invencível', tipo: 'SERIE', categorias: 'Ação||Drama' })
  assert.equal(item.tipo, 'serie')
  assert.deepEqual(item.genero, ['Ação', 'Drama'])
  assert.equal(item.ehSerie(), true)
})

test('Produto calcula preço com desconto e disponibilidade', () => {
  const item = new Produto({ id: 1, nome: 'Controle', preco: '200.00', desconto: 10, estoque: 3 })
  assert.equal(item.precoFinal, 180)
  assert.equal(item.disponivel(), true)
})

test('ItemPedido valida quantidade e calcula subtotal', () => {
  const item = new ItemPedido({ produtoId: 2, quantidade: 3, precoUnitario: 12.5 })
  assert.equal(item.valido(), true)
  assert.equal(item.subtotal, 37.5)
  assert.equal(new ItemPedido({ produtoId: 2, quantidade: 0, precoUnitario: 12 }).valido(), false)
})

test('Usuario não expõe hash de senha', () => {
  const item = new Usuario({ id: 3, nome: 'Ana', email: 'ana@example.com', tipo: 'COMUM', senha: 'segredo' })
  assert.equal(item.toJSON().role, 'user')
  assert.equal('senha' in item.toJSON(), false)
})

test('Pedido converte total para número', () => {
  const item = new Pedido({ id: 5, total: '19.90', status: 'PAGO' })
  assert.equal(item.total, 19.9)
})

test('Mensagem padroniza os nomes de campos retornados pelo SQL', () => {
  const item = new Mensagem({ id: 7, de: 2, texto: 'Olá', data: '2026-11-29' })
  assert.equal(item.texto, 'Olá')
  assert.equal(item.de, 2)
})