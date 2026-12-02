<template>
  <main class="pagina-produto">
    <Header
      v-model="busca"
      :usuario="usuario"
      :quantidade-carrinho="quantidadeCarrinho"
      @abrir-perfil="abrirPerfilOuLogin"
      @abrir-carrinho="carrinhoAberto = true"
    />
    
    <p v-if="carregandoProduto" class="produto-nao-encontrado">Carregando produto...</p>
    <p v-else-if="erroProduto" class="produto-nao-encontrado">{{ erroProduto }}</p>
    <DetalhesProduto
      v-else-if="produto"
      :produto="produto"
      @adicionar="adicionarAoCarrinho"
    />
    <p v-else class="produto-nao-encontrado">
      Produto não encontrado.
    </p>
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
  </main>
</template>

<script setup>
import { ref, computed, onBeforeUnmount, onMounted } from 'vue'
import { useRoute } from 'vue-router'

// API
import { api } from '../api.js'

// CARRINHO
import {
  carrinho,
  atualizarQuantidade,
  removerProduto,
  adicionarProduto
} from '../data/carrinho.js'

// AUTENTICAÇÃO
import { useAuth } from '../data/avatar.js'

// COMPONENTES
import Carrinho from '../components/PixelShop/Carrinho.vue'
import Header from '../components/cabecalho/Header.vue'
import Mascote from '../components/mascote/Mascote.vue'
import Login_perfil from './Login_perfil.vue'
import DetalhesProduto from '../components/PixelShop/DetalhesProduto.vue'
import NotificacaoLoja from '../components/PixelShop/notificacaoLoja.vue'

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

// ROTA E PRODUTO
const route = useRoute()

const produto = ref(null)
const carregandoProduto = ref(true)
const erroProduto = ref('')

async function carregarProduto() {
  carregandoProduto.value = true
  erroProduto.value = ''
  try {
    const resposta = await api(`/produtos/${route.params.id}`)
    produto.value = {
      ...resposta,
      titulo: resposta.titulo || resposta.nome,
      preco: resposta.precoFinal ?? resposta.preco,
      categoria: resposta.categoria || resposta.categorias?.[0] || 'Colecionáveis'
    }
  } catch (erro) {
    console.error('Erro ao carregar produto:', erro)
    erroProduto.value = erro.message || 'Não foi possível carregar este produto.'
    produto.value = null
  } finally {
    carregandoProduto.value = false
  }
}

onMounted(carregarProduto)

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

    return
  }

  adicionarProduto(produto)

  mostrarNotificacao('Produto adicionado ao carrinho!')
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
.pagina-produto {
  min-height: 100vh;
  color: white;
  position: relative;
}
.produto-nao-encontrado {
  color: white;
  font-size: 25px;
  text-align: center;
}
</style>
