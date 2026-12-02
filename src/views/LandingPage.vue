<template>
  <main>
      <button id="entrar">
        <strong>Entrar</strong>
      </button>
    <section class="login-page">
      
      <section class="login-box">
      <img
          id="login-image"
          src="/imagem/Logo.png"
          alt="Logo CineShop"
        >

        <div class="Campo_de_texto">

          <form @submit.prevent="realizarAcao">
            <h1>
                {{ modo === 'login' ? 'Entretenha-se ou compre aqui!' : 'Crie sua conta CineShop' }}
            </h1>
            <div>
              <input
              v-model="email"
              type="email"
              placeholder="E-mail"
              required
              >
            </div>

          <div>
            <input
              v-model="senha"
              type="password"
              placeholder="Senha"
              required
            >
          </div>

            <button type="submit">
              Vamos lá!
            </button>
          </form>
          <p v-if="mensagem">
              {{ mensagem }}
          </p>
          <a
          v-if="modo === 'login'"
          id="senha_esquecida"
          href="#"
          >
              Esqueceu sua senha?
          </a>

          <p v-if="modo === 'login'">
              Ainda não tem uma conta?
              <a href="#" @click.prevent="modo = 'cadastro'">
                  Cadastre-se
              </a>
          </p>

          <p v-else>
              Já tem uma conta?
              <a href="#" @click.prevent="modo = 'login'">
                  Entrar
              </a>
          </p>
        </div>
    </section>

        </section>


        <!-- ÁREA DO CONTEÚDO -->
        <section class="conteudo">
          <h1>➣ Lançamentos</h1>
          <div class="passador">
            <div ref="listaFilmes" class="filmes">
              <PassadorHorizontal>
                <FilmeCard
                  v-for="filme in lancamentos"
                  :key="filme.id"
                  :filme="filme"
                />
              </PassadorHorizontal>
            </div>
          </div>
          
          <h1>➣ Novos produtos</h1>
          <div ref="listaProdutos" class="filmes">
            <PassadorHorizontal>
              <ProdutoCard 
              v-for="produto in produtos"
              :key="produto.id"
              :produto="produto"
              />
            </PassadorHorizontal>
          </div>
          
          <div class="secao-motivos">
            <h1>➣ Mais motivos para ter:</h1>
            <div class="motivos">
              <div class="Bloco login-box">
              <h2>Entretenimento</h2>
              <p>Filmes e séries para aproveitar seu tempo.</p>
              <img id="Elemento" src="/imagem/pngtree-classic-vintage-tv-clipart-old-school-television-png-image_15793935.png" alt="">
            </div>
            <div class="Bloco login-box">
              <h2>Produtos</h2>
              <p>Encontre produtos inspirados no que você gosta.</p>
              <img src="/imagem/carrinho.png" alt="">
            </div>
            <div class="Bloco login-box">
              <h2>Tudo em um lugar</h2>
              <p>Assista e compre em uma só plataforma.</p>
              <img src="/imagem/rolo-cinema.png" alt="">
            </div>
            <div class="Bloco login-box">
              <h2>Experiência personalizada</h2>
              <p>Encontre filmes, séries e produtos de acordo com seus interesses.</p>
              <img src="/imagem/oculos3d.png" alt="">
            </div>
            <div class="Bloco login-box">
              <h2>Aproveite de casa</h2>
              <p>Entretenimento e produtos sem precisar sair de casa.</p>
              <img src="/imagem/desc.png" alt="">
            </div>
            </div>
          </div>

          <div class="catalogo">
            <h1>➣ Ação</h1>
            <div ref="listaFilmes" class="filmes">
              <PassadorHorizontal>
                <FilmeCard 
                  v-for="filme in acao"
                  :key="filme.id"
                  :filme="filme"
                />
              </PassadorHorizontal>
              </div>

            <h1>➣ Séries</h1>
            <div ref="listaFilmes" class="filmes">
              <PassadorHorizontal>
                <FilmeCard 
                v-for="filme in series"
                :key="filme.id"
                :filme="filme"
                />
            </PassadorHorizontal>
            </div>
            <h1>➣ Romance</h1>
            <div ref="listaFilmes" class="filmes">
              <PassadorHorizontal>
                <FilmeCard 
                  v-for="filme in romance"
                  :key="filme.id"
                  :filme="filme"
                />
              </PassadorHorizontal>
              </div>
              <h1>➣ Ficção Científica</h1>
              <div ref="listaFilmes" class="filmes">
                <PassadorHorizontal>
                  <FilmeCard 
                    v-for="filme in ficcao_cient"
                    :key="filme.id"
                    :filme="filme"
                  />
                 </PassadorHorizontal>
                </div>
              <h1>➣ Fantasia</h1>
              <div ref="listaFilmes" class="filmes">
                <PassadorHorizontal>
                  <FilmeCard 
                    v-for="filme in fantasia"
                    :key="filme.id"
                    :filme="filme"
                  />
                </PassadorHorizontal>
                </div>
                <h1>➣ Terror em você, não em mim!</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in terror"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                  </div>
                <h1>➣ Comédia, isso me faz rir!</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in comedia"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Minha Animação é linda!</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in animacao"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Que Suspense e Mistério!</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in suspense"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Não chore no Drama</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in drama"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Aventure-se sem sair de casa</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in aventura"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Documentarios de mais de 90 minutos</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in documentario"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Cante conosco</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in Musical"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Os melhores filmes de Guerra</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in guerra"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ O Crime compensa nesses filmes</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in crime"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Todo mundo quer ver um Super-herói</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in heroi"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Fique animado vendo um Anime</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in anime"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
                <h1>➣ Deixe seu lado Infantil solto</h1>
                <div ref="listaFilmes" class="filmes">
                  <PassadorHorizontal>
                    <FilmeCard 
                      v-for="filme in infantil"
                      :key="filme.id"
                      :filme="filme"
                    />
                  </PassadorHorizontal>
                </div>
            </div>
    
  </section> 
  </main>
</template>
<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { api } from '../api.js'
import { cadastroTemporario } from '../data/cadastroTemporario.js'

import PassadorHorizontal from '../components/objetos/PassadorHorizontal.vue'
import FilmeCard from '../components/card/Filmecard.vue'
import ProdutoCard from '../components/card/Produtocard.vue'

const router = useRouter()

// DADOS DO CATÁLOGO
const catalogo = ref([])
const produtos = ref([])

const listaFilmes = ref(null)
const listaProdutos = ref(null)

const animacao = computed(() =>
  filtrarPorGenero('Animação').filter(filme =>
    filme.tipo === 'filme'
  )
)
// ACESSO
const modo = ref('login')
const email = ref('')
const senha = ref('')
const mensagem = ref('')

// NORMALIZAÇÃO DOS GÊNEROS
function normalizar(texto) {
  return String(texto || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

function filtrarPorGenero(genero) {
  return catalogo.value.filter(filme => {
    const generos = filme.genero || filme.generos || []

    return Array.isArray(generos)
      ? generos.some(item =>
          normalizar(item).includes(normalizar(genero))
        )
      : normalizar(generos).includes(normalizar(genero))
  })
}

// LANÇAMENTOS
const lancamentos = computed(() =>
  catalogo.value.filter(filme =>
    String(filme.lancamento || '').includes('2026')
  )
)

// CATEGORIAS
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

const ficcao_cient = computed(() =>
  filtrarPorGenero('Ficção científica').filter(filme =>
    filme.tipo === 'filme'
  )
)

const fantasia = computed(() =>
  filtrarPorGenero('Fantasia').filter(filme =>
    filme.tipo === 'filme'
  )
)

const comedia = computed(() =>
  filtrarPorGenero('Comédia').filter(filme =>
    filme.tipo === 'filme'
  )
)

const aventura = computed(() =>
  filtrarPorGenero('Aventura').filter(filme =>
    filme.tipo === 'filme'
  )
)

const documentario = computed(() =>
  filtrarPorGenero('Documentário').filter(filme =>
    filme.tipo === 'filme'
  )
)

const Musical = computed(() =>
  filtrarPorGenero('Musical').filter(filme =>
    filme.tipo === 'filme'
  )
)

const guerra = computed(() =>
  filtrarPorGenero('Guerra').filter(filme =>
    filme.tipo === 'filme'
  )
)

const crime = computed(() =>
  filtrarPorGenero('Crime').filter(filme =>
    filme.tipo === 'filme'
  )
)

const heroi = computed(() =>
  filtrarPorGenero('Super-herói').filter(filme =>
    filme.tipo === 'filme'
  )
)

const anime = computed(() =>
  filtrarPorGenero('Anime').filter(filme =>
    filme.tipo === 'filme'
  )
)

const infantil = computed(() =>
  filtrarPorGenero('Infantil').filter(filme =>
    filme.tipo === 'filme'
  )
)

const terror = computed(() =>
  filtrarPorGenero('Terror').filter(filme =>
    filme.tipo === 'filme'
  )
)

const drama = computed(() =>
  filtrarPorGenero('Drama').filter(filme =>
    filme.tipo === 'filme'
  )
)

const romance = computed(() =>
  filtrarPorGenero('Romance').filter(filme =>
    filme.tipo === 'filme'
  )
)

const suspense = computed(() =>
  catalogo.value.filter(filme => {
    const generos = filme.genero || filme.generos || []

    const lista = Array.isArray(generos)
      ? generos
      : [generos]

    return lista.some(item =>
      ['misterio', 'suspense'].includes(normalizar(item))
    )
  })
)

// CARREGAMENTO DOS FILMES
async function carregarFilmes() {
  try {
    const resposta = await api('/filmes')

    if (!Array.isArray(resposta)) {
      throw new Error('A API não retornou uma lista de filmes.')
    }

    catalogo.value = resposta
  } catch (erro) {
    console.error('Erro ao carregar filmes:', erro)
    catalogo.value = []
  }
}

// CARREGAMENTO DOS PRODUTOS
async function carregarProdutos() {
  try {
    const resposta = await api('/produtos')

    if (!Array.isArray(resposta)) {
      throw new Error('A API não retornou uma lista de produtos.')
    }

    produtos.value = resposta
  } catch (erro) {
    console.error('Erro ao carregar produtos:', erro)
    produtos.value = []
  }
}

// LOGIN E CADASTRO
function realizarAcao() {
  mensagem.value = ''

  if (modo.value === 'cadastro') {
    cadastroTemporario.email = email.value
    cadastroTemporario.senha = senha.value

    router.push('/finalizarcadastro')
    return
  }

  mensagem.value =
    'O login ainda precisa ser conectado ao sistema de usuários.'
}

// CARREGAMENTO INICIAL
onMounted(() => {
  document.title = 'CineShop - Respondendo as necessidades'

  carregarFilmes()
  carregarProdutos()
})
</script>

<style scoped>
@import url('../css/base.css');
</style>
