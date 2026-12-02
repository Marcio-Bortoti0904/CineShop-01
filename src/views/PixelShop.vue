<template>
    <Header
      v-model="busca"
      :usuario="usuario"
      :quantidade-carrinho="quantidadeCarrinho"
      @abrir-perfil="abrirPerfilOuLogin"
      @abrir-carrinho="carrinhoAberto = true"
    />

  <main class="conteudo-filmes">
    <div class="conteudo">
      <p v-if="carregandoProdutos" class="sem-resultados">Carregando produtos...</p>
      <p v-else-if="erroProdutos" class="sem-resultados">{{ erroProdutos }}</p>
      <template v-else>
      <div v-if="busca.trim()">
        <h1>➣ Resultados da pesquisa</h1>
        <div v-if="!nenhumResultado" class="filmes">
          <PassadorHorizontal>
            <ProdutoCard
              @adicionar="adicionarAoCarrinho"
              v-for="produto in produtosFiltrados"
              :key="produto.id"
              :produto="produto"
            />
          </PassadorHorizontal>
        </div>

        <p v-else class="sem-resultados">
          Nenhum filme encontrado para "{{ busca }}".
        </p>
      </div>
      <template v-else>
          <Categorias
            v-model="categoriaSelecionada"
            :categorias="categorias"
          />
          <div class="resultado-busca">
            <h2> ➣
              {{ categoriaSelecionada === 'Todos'
                ? 'Todos os produtos'
                : categoriaSelecionada
              }}
            </h2>
          </div>
          <div class="filmes">
            <PassadorHorizontal>
              <ProdutoCard
                @adicionar="adicionarAoCarrinho"
                v-for="produto in produtosFiltrados"
                :key="produto.id"
                :produto="produto"
              />
          </PassadorHorizontal>
          </div>
      </template>
      </template>
    <Carrinho
      :aberto="carrinhoAberto"
      :carrinho="carrinho"
      :subtotal="subtotal"
      @fechar="carrinhoAberto = false"
      @alterar-quantidade="alterarQuantidade"
      @remover="removerDoCarrinho"
    />

    <div
      v-if="modalAberto"
      class="perfil-overlay"
      @click.self="fecharModal"
    >
      <div class="perfil-box">

        <button
          class="fechar"
          type="button"
          @click="fecharModal"
        >
          ✕
        </button>

        <Login_perfil
          :modal-tipo="modalTipo"
          :login-dados="loginDados"
          :usuario="usuario"
          @entrar="entrar"
          @sair="sair"
        />

      </div>
    </div>
    <NotificacaoLoja
      :visivel="Boolean(mensagem)"
      :mensagem="mensagem"
    />

    <Mascote />
  </div>
  </main>
</template>

<script setup>

import { computed, ref, onBeforeUnmount, onMounted } from 'vue'

import { useAuth } from '../data/avatar.js'
import { api } from '../api.js'

import {
  carrinho,
  atualizarQuantidade,
  removerProduto,
  adicionarProduto
} from '../data/carrinho.js'

// COMPONENTES

import Header from '../components/cabecalho/Header.vue'
import Categorias from '../components/PixelShop/Categorias.vue'
import Carrinho from '../components/PixelShop/Carrinho.vue'
import NotificacaoLoja from '../components/PixelShop/notificacaoLoja.vue'
import Mascote from '../components/mascote/Mascote.vue'
import Login_perfil from './Login_perfil.vue'
import PassadorHorizontal from '../components/objetos/PassadorHorizontal.vue'
import ProdutoCard from '../components/card/Produtocard.vue'

// AUTENTICAÇÃO

const {
  usuario,
  modalAberto,
  modalTipo,
  loginDados,
  abrirPerfilOuLogin,
  entrar,
  sair,
  fecharModal
} = useAuth()

// CATEGORIAS

const categorias = [
  'Todos',
  'Games',
  'Filmes e Séries',
  'Colecionáveis',
  'HQs e Mangás'
]

const categoriasPorProduto = {
  1: 'Colecionáveis',
  2: 'Filmes e Séries',
  3: 'Colecionáveis',
  4: 'Filmes e Séries',
  5: 'HQs e Mangás',
  6: 'Colecionáveis',
  7: 'Games'
}

const categoriaSelecionada = ref('Todos')
const busca = ref('')

// PRODUTOS — carregados diretamente da API/banco de dados

const produtos = ref([])
const carregandoProdutos = ref(true)
const erroProdutos = ref('')

function adaptarProduto(produto) {
  return {
    ...produto,
    titulo: produto.titulo || produto.nome,
    preco: produto.precoFinal ?? produto.preco,
    categoria: produto.categoria || produto.categorias?.[0] || 'Colecionáveis'
  }
}

async function carregarProdutos() {
  carregandoProdutos.value = true
  erroProdutos.value = ''
  try {
    const resposta = await api('/produtos')
    produtos.value = resposta.map(adaptarProduto)
  } catch (erro) {
    console.error('Erro ao carregar produtos:', erro)
    erroProdutos.value = erro.message || 'Não foi possível carregar os produtos.'
  } finally {
    carregandoProdutos.value = false
  }
}

onMounted(carregarProdutos)

const listaProdutos = computed(() => produtos.value)

const produtosFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  return listaProdutos.value.filter(produto => {
    const correspondeCategoria =
      categoriaSelecionada.value === 'Todos' ||
      produto.categoria === categoriaSelecionada.value ||
      produto.categorias?.includes(categoriaSelecionada.value)
    const correspondeBusca = String(produto.titulo || '').toLowerCase().includes(termo)
    return correspondeCategoria && correspondeBusca
  })
})

const nenhumResultado = computed(() =>
  produtosFiltrados.value.length === 0
)

// CARRINHO

const carrinhoAberto = ref(false)

const quantidadeCarrinho = computed(() =>
  carrinho.reduce(
    (total, item) => total + item.q,
    0
  )
)

const subtotal = computed(() =>
  carrinho.reduce((total, item) => {
    return typeof item.preco === 'number'
      ? total + item.preco * item.q
      : total
  }, 0)
)

function alterarQuantidade({ id, quantidade }) {
  atualizarQuantidade(id, quantidade)
}

function removerDoCarrinho(id) {
  removerProduto(id)
}

// ADICIONAR PRODUTO

function adicionarAoCarrinho(produto) {

  if (!usuario.value) {
    abrirPerfilOuLogin()
    return
  }

  adicionarProduto(produto)

  mostrarNotificacao(
    'Produto adicionado ao carrinho!'
  )
}

// NOTIFICAÇÕES

const mensagem = ref('')
let temporizador = null

function mostrarNotificacao(texto) {

  mensagem.value = texto

  clearTimeout(temporizador)

  temporizador = setTimeout(() => {
    mensagem.value = ''
  }, 2500)
}

onBeforeUnmount(() => {
  clearTimeout(temporizador)
})
</script>

<style scoped>
@import url('../css/base.css');
@import url('../css/avatar-bot.css');
.loja-container {
  margin: 3%;
}

.resultado-busca {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  margin-bottom: 20px;
}

.resultado-busca h2 {
  font-size: 27px;
  color: white;
}

.resultado-busca span {
  color: var(--muted, #B9C3D6);
  font-size: 18px;
}

.fechar {
  position: absolute;
  top: 8px;
  right: 8px;
  cursor: pointer;
}

@media (max-width: 600px) {
  .loja-container {
    width: 94%;
    padding-top: 25px;
  }

  .resultado-busca h2 {
    font-size: 21px;
  }
}

.produtos {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  margin: 20px;
  padding: 10px;

  position: relative;
  overflow-y: hidden;

  scroll-behavior: smooth;
}

.produtos::-webkit-scrollbar {
  height: 0;
}

.produtos::-webkit-scrollbar-thumb {
    background: #333;
    border: 2px solid #121212;
}
</style>