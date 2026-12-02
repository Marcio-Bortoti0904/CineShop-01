import { reactive } from 'vue'
import { api } from '../api.js'

const estado = reactive({
  conteudos: [],
  produtos: [],
  carregado: false
})

export const favoritos = estado

export async function carregarFavoritos() {
  try {
    const dados = await api('/favoritos')
    estado.conteudos = (dados.conteudos || []).map(Number)
    estado.produtos = (dados.produtos || []).map(Number)
    estado.carregado = true
  } catch (erro) {
    estado.conteudos = []
    estado.produtos = []
    estado.carregado = false
    throw erro
  }
}

export async function alternarFavorito(tipo, id) {
  const lista = tipo === 'produto' ? estado.produtos : estado.conteudos
  const numeroId = Number(id)
  const jaFavorito = lista.includes(numeroId)

  if (jaFavorito) {
    await api(`/favoritos/${tipo}/${numeroId}`, { method: 'DELETE' })
    const indice = lista.indexOf(numeroId)
    if (indice !== -1) lista.splice(indice, 1)
  } else {
    await api(`/favoritos/${tipo}/${numeroId}`, { method: 'PUT' })
    if (!lista.includes(numeroId)) lista.push(numeroId)
  }
  return !jaFavorito
}

export function limparFavoritosLocais() {
  estado.conteudos = []
  estado.produtos = []
  estado.carregado = false
}
