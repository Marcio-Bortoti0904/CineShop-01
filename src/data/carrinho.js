import { reactive, watch } from 'vue'

const CHAVE = 'cineshop.carrinho'
function lerCarrinho() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE) || '[]')
    return Array.isArray(dados) ? dados : []
  } catch {
    return []
  }
}

export const carrinho = reactive(lerCarrinho())

watch(carrinho, itens => {
  localStorage.setItem(CHAVE, JSON.stringify(itens))
}, { deep: true })

export function adicionarProduto(produto) {
  const id = Number(produto.id)
  const existente = carrinho.find(item => Number(item.id) === id)
  if (existente) {
    existente.q++
    return
  }
  carrinho.push({
    ...produto,
    id,
    preco: produto.precoFinal ?? produto.preco ?? null,
    titulo: produto.titulo || produto.nome,
    q: 1
  })
}

export function atualizarQuantidade(id, quantidade) {
  const item = carrinho.find(produto => Number(produto.id) === Number(id))
  if (!item) return
  item.q += Number(quantidade)
  if (item.q <= 0) removerProduto(id)
}

export function removerProduto(id) {
  const indice = carrinho.findIndex(item => Number(item.id) === Number(id))
  if (indice !== -1) carrinho.splice(indice, 1)
}

export function limparCarrinho() {
  carrinho.splice(0, carrinho.length)
  localStorage.removeItem(CHAVE)
}
