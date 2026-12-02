<template>
    <header>
      <Header
        v-model="busca"
        :usuario="usuario"
        :quantidade-carrinho="quantidadeCarrinho"
        @abrir-perfil="abrirPerfilOuLogin"
        @abrir-carrinho="carrinhoAberto = true"
      />
      <div
  v-if="modalAberto"
  class="perfil-overlay"
  @click.self="fecharModal"
>
  <div class="perfil-box">

    <!-- BOTÃO DE FECHAR -->
    <button
      class="fechar"
      @click="fecharModal"
    >
      X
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
    </header>
    <!-- CONTEÚDO -->
     <main class="conteudo-filmes">
      <section class="conteudo" id="streaming">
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

      <template v-else>
        <h1>➣ Filmes de ação:</h1>
          <div ref="listaFilmes" class="filmes">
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
              <section class="conteudo" id="produtos">
                <h2>➣ Games: </h2>
                <PassadorHorizontal>
                  <ProdutoCard
                    @adicionar="adicionarAoCarrinho"
                    v-for="produto in produtosFiltrados"
                    :key="produto.id"
                    :produto="produto"
                  />
                </PassadorHorizontal> 
                <!-- Os produtos poderão ser adicionados aqui depois. -->
              </section>
            </template>
        </section>
</main>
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
import { useAuth } from '../data/avatar.js'
import { api } from '../api.js'

// COMPONENTES
import Header from '../components/cabecalho/Header.vue'
import PassadorHorizontal from '../components/objetos/PassadorHorizontal.vue'
import Mascote from '../components/mascote/Mascote.vue'
import Login_perfil from './Login_perfil.vue'
import FilmeCard from '../components/card/Filmecard.vue'
import Carrinho from '../components/PixelShop/Carrinho.vue'
import ProdutoCard from '../components/card/Produtocard.vue'

onMounted(() => {
  document.title = 'CineShop - Página inicial'
  carregarCatalogo()
})

// CARRINHO
import {
  carrinho,
  atualizarQuantidade,
  removerProduto
} from '../data/carrinho.js'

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
</script>

<style scoped>
@import url('/src/css/base.css');
@import url('/src/css/avatar-bot.css');
</style>
