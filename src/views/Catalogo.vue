<template>
  <!-- CABEÇALHO -->
  <Header
    v-model="busca"
    :usuario="usuario"
    :quantidade-carrinho="quantidadeCarrinho"
    @abrir-perfil="abrirPerfilOuLogin"
    @abrir-carrinho="carrinhoAberto = true"
  />

  <!-- CATÁLOGO -->
  <main class="conteudo-filmes">
    <section class="conteudo">
        <!-- PESQUISA -->
        <div v-if="busca.trim()">
          <h1>➣ Resultados da pesquisa</h1>

          <div v-if="!nenhumResultado" class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in filmesVisiveis"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <p v-else class="sem-resultados">
            Nenhum filme encontrado para "{{ busca }}".
          </p>
        </div>

        <!-- CATÁLOGO NORMAL -->
        <template v-else>

          <h1>➣ Lançamentos</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in lancamentos"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Filmes de Ação</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in acao"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Séries para maratonar</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in series"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Ficção científica</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in ficcao"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Animação</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in animacoes"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Terror e suspense</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in terror"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Drama</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in drama"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>

          <h1>➣ Romance</h1>
          <div class="filmes">
            <PassadorHorizontal>
              <FilmeCard
                v-for="filme in romance"
                :key="filme.id"
                :filme="filme"
              />
            </PassadorHorizontal>
          </div>
      </template>
    </section>
  </main>

  <!-- CARRINHO -->
  <Carrinho
    :aberto="carrinhoAberto"
    :carrinho="carrinho"
    :subtotal="subtotal"
    @fechar="carrinhoAberto = false"
    @alterar-quantidade="alterarQuantidade"
    @remover="removerDoCarrinho"
  />

  <!-- MODAL DE PERFIL E LOGIN -->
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

  <Mascote />
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// API
import { api } from '../api.js'

// CARRINHO
import {
  carrinho,
  atualizarQuantidade,
  removerProduto
} from '../data/carrinho.js'

// AUTENTICAÇÃO
import { useAuth } from '../data/avatar.js'

// COMPONENTES
import Header from '../components/cabecalho/Header.vue'
import FilmeCard from '../components/card/Filmecard.vue'
import PassadorHorizontal from '../components/objetos/PassadorHorizontal.vue'
import Carrinho from '../components/PixelShop/Carrinho.vue'
import Login_perfil from './Login_perfil.vue'
import Mascote from '../components/mascote/Mascote.vue'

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

// CATÁLOGO
const catalogo = ref([])
const carregando = ref(true)
const erro = ref('')

// PESQUISA
const busca = ref('')

// NORMALIZA TEXTO PARA COMPARAÇÕES
function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

// EMBARALHA O CATÁLOGO
function embaralhar(lista) {
  const resultado = [...lista]

  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[resultado[i], resultado[j]] =
      [resultado[j], resultado[i]]
  }

  return resultado
}

// BUSCA OS FILMES E SÉRIES NA API
async function carregarCatalogo() {
  carregando.value = true
  erro.value = ''

  try {
    const resposta = await api('/filmes')

    const dados = Array.isArray(resposta)
      ? resposta
      : resposta.filmes ?? []

    catalogo.value = embaralhar(
      dados.map(item => {
        const generos = Array.isArray(item.generos)
          ? item.generos
          : Array.isArray(item.genero)
            ? item.genero
            : typeof item.generos === 'string'
              ? item.generos.split('|||').filter(Boolean)
              : []

        return {
          ...item,
          titulo: item.titulo ?? item.nome ?? 'Título não informado',
          nome: item.nome ?? item.titulo ?? 'Título não informado',
          lancamento:
            item.lancamento ??
            item.lancamento_texto ??
            item.ano_lancamento ??
            '',
          tipo: normalizar(item.tipo),
          genero: generos
        }
      })
    )

  } catch (e) {
    console.error('Erro ao carregar catálogo:', e)
    erro.value = e.message || 'Não foi possível carregar o catálogo.'
  } finally {
    carregando.value = false
  }
}

// PESQUISA
const filmesVisiveis = computed(() => {
  const termo = normalizar(busca.value)

  if (!termo) {
    return catalogo.value
  }

  return catalogo.value.filter(filme =>
    normalizar(filme.titulo).includes(termo)
  )
})

// FILTRAGEM POR GÊNERO
function filtrarPorGenero(genero) {
  const procurado = normalizar(genero)

  return catalogo.value.filter(filme =>
    filme.genero.some(item =>
      normalizar(item) === procurado
    )
  )
}

// CATEGORIAS
const lancamentos = computed(() =>
  catalogo.value.filter(filme =>
    String(filme.lancamento).includes('2026')
  )
)

const acao = computed(() =>
  filtrarPorGenero('Ação').filter(filme =>
    filme.tipo === 'filme'
  )
)

const series = computed(() =>
  catalogo.value.filter(filme =>
    filme.tipo === 'serie'
  )
)

const ficcao = computed(() =>
  filtrarPorGenero('Ficção científica')
)

const animacoes = computed(() =>
  filtrarPorGenero('Animação')
)

const terror = computed(() =>
  catalogo.value.filter(filme =>
    filme.genero.some(item =>
      ['terror', 'suspense'].includes(normalizar(item))
    )
  )
)

const drama = computed(() =>
  filtrarPorGenero('Drama')
)

const romance = computed(() =>
  filtrarPorGenero('Romance')
)

// RESULTADOS DA PESQUISA
const nenhumResultado = computed(() =>
  filmesVisiveis.value.length === 0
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

// TÍTULO E CARREGAMENTO INICIAL
onMounted(() => {
  document.title = 'CineShop - Catálogo'
  carregarCatalogo()
})
</script>

<style scoped>
@import url('/src/css/base.css');
@import url('../css/avatar-bot.css');

.sem-resultados {
  color: white;
  font-size: 18px;
  margin: 30px 0;
}

.mensagem-status,
.mensagem-erro {
  color: white;
  font-size: 18px;
  margin: 30px 0;
}

.mensagem-erro {
  color: #ff7777;
}
</style>