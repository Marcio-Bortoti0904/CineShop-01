<template>
  <main class="perfil-page">
    <Header
      v-model="busca"
      :usuario="usuario"
      :quantidade-carrinho="quantidadeCarrinho"
      @abrir-perfil="router.push('/perfil')"
      @abrir-carrinho="carrinhoAberto = true"
    />

    <div v-if="usuario" class="container">
      <section class="profile-card">
        <div class="avatar-section">
          <div class="avatar-frame">
            <img :src="usuario.foto || avatarPadrao" alt="Foto de perfil">
          </div>

          <input
            ref="avatarInput"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            hidden
            @change="carregarFoto"
          >

          <button class="pixel-btn btn-secondary" type="button" @click="abrirModalAvatar">
            Trocar Foto de Perfil
          </button>
        </div>

        <div class="info-section">
          <div class="info-group">
            <label>NOME DE USUÁRIO</label>
            <div class="username-row">
              <h1>{{ usuario.nome }}</h1>
              <button class="pixel-btn btn-small" type="button" @click="abrirModalNome">
                Editar Nome
              </button>
            </div>
          </div>

          <div class="info-group">
            <label>E-MAIL CADASTRADO</label>
            <p class="email-text">{{ usuario.email }}</p>
          </div>

          <div class="info-group">
            <label>TIPO DE CONTA</label>
            <p class="email-text">{{ usuario.tipo === 'VENDEDOR' ? 'Vendedor' : 'Comprador' }}</p>
          </div>
        </div>

        <div class="pixel-divider"></div>

        <div class="actions-section">
          <button class="pixel-btn btn-primary" type="button" @click="abrirModalTrocarConta">
            Trocar de Conta
          </button>
          <button class="pixel-btn btn-danger" type="button" @click="abrirModalLogout">
            Sair da Conta
          </button>
        </div>
      </section>
    </div>

    <p v-else class="perfil-carregando">Carregando perfil...</p>

    <div v-if="modalAberto" class="modal-overlay" @click.self="fecharModal">
      <div class="modal-box" role="dialog" aria-modal="true" :aria-label="modalTitulo">
        <h2>{{ modalTitulo }}</h2>

        <div v-if="modalTipo === 'avatar'">
          <p class="modal-description">Selecione um avatar do CineShop:</p>
          <div class="avatar-grid">
            <button
              v-for="(avatar, index) in avatares"
              :key="avatar"
              class="preset-avatar-btn"
              type="button"
              :disabled="salvando"
              @click="selecionarAvatar(avatar)"
            >
              <img :src="avatar" :alt="`Avatar padrão ${index + 1}`">
            </button>
          </div>
          <div class="upload-divider">OU</div>
          <button
            class="pixel-btn btn-primary btn-full"
            type="button"
            :disabled="salvando"
            @click="abrirSeletorArquivo"
          >
            Enviar Foto do Dispositivo
          </button>
        </div>

        <div v-else-if="modalTipo === 'nome'">
          <input
            v-model="novoNome"
            type="text"
            maxlength="150"
            class="modal-input"
            placeholder="Digite o novo nome"
            @keyup.enter="confirmarAcao"
          >
        </div>

        <p v-else-if="modalTipo === 'logout'" class="modal-description">
          Tem certeza que deseja encerrar sua sessão na CineShop?
        </p>

        <p v-else-if="modalTipo === 'trocar-conta'" class="modal-description">
          Para entrar em outra conta, encerre a sessão atual. Você poderá fazer login novamente em seguida.
        </p>

        <div class="modal-actions">
          <button class="pixel-btn btn-secondary" type="button" @click="fecharModal">
            Cancelar
          </button>
          <button
            v-if="modalTipo === 'nome' || modalTipo === 'logout' || modalTipo === 'trocar-conta'"
            class="pixel-btn btn-primary"
            type="button"
            :disabled="salvando"
            @click="confirmarAcao"
          >
            {{ salvando ? 'Aguarde...' : 'Confirmar' }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="toastVisivel" class="toast" role="status">
      {{ mensagemToast }}
    </div>

    <Carrinho
      :aberto="carrinhoAberto"
      :carrinho="carrinho"
      :subtotal="subtotal"
      @fechar="carrinhoAberto = false"
      @alterar-quantidade="alterarQuantidade"
      @remover="removerProduto"
    />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/cabecalho/Header.vue'
import Carrinho from '../components/PixelShop/Carrinho.vue'
import { api } from '../api.js'
import { useAuth } from '../data/avatar.js'
import { carrinho, atualizarQuantidade, removerProduto } from '../data/carrinho.js'

const router = useRouter()
const { usuario, sair } = useAuth()

const busca = ref('')
const carrinhoAberto = ref(false)
const quantidadeCarrinho = computed(() =>
  carrinho.reduce((total, item) => total + Number(item.q || 0), 0)
)
const subtotal = computed(() =>
  carrinho.reduce((total, item) => {
    const preco = Number(item.preco)
    return Number.isFinite(preco) ? total + preco * Number(item.q || 0) : total
  }, 0)
)

const avatarPadrao = '/imagem/avatar-padrao.png'
const avatares = ref([
  '/rostos/rosto1.png',
  '/rostos/rosto2.png',
  '/rostos/rosto3.png',
  '/rostos/rosto4.png',
  '/rostos/rosto5.png',
  '/rostos/rosto6.png'
])
const avatarInput = ref(null)
const modalAberto = ref(false)
const modalTitulo = ref('')
const modalTipo = ref('')
const novoNome = ref('')
const salvando = ref(false)
const toastVisivel = ref(false)
const mensagemToast = ref('')
let temporizadorToast

onMounted(() => {
  if (!usuario.value) router.replace('/')
})

function abrirModal(titulo, tipo) {
  modalTitulo.value = titulo
  modalTipo.value = tipo
  modalAberto.value = true
}

function fecharModal() {
  modalAberto.value = false
  modalTipo.value = ''
}

function mostrarToast(mensagem) {
  mensagemToast.value = mensagem
  toastVisivel.value = true
  clearTimeout(temporizadorToast)
  temporizadorToast = setTimeout(() => {
    toastVisivel.value = false
  }, 3000)
}

function abrirModalAvatar() {
  abrirModal('ESCOLHER AVATAR', 'avatar')
}

function abrirSeletorArquivo() {
  avatarInput.value?.click()
}

async function salvarPerfil(dados) {
  salvando.value = true
  try {
    const atualizado = await api('/auth/perfil', {
      method: 'PATCH',
      body: dados
    })
    usuario.value = { ...usuario.value, ...atualizado, name: atualizado.nome }
    return true
  } catch (erro) {
    mostrarToast(erro.message || 'Não foi possível atualizar o perfil.')
    return false
  } finally {
    salvando.value = false
  }
}

async function selecionarAvatar(imagem) {
  const sucesso = await salvarPerfil({ foto: imagem })
  if (sucesso) {
    fecharModal()
    mostrarToast('Foto de perfil atualizada!')
  }
}

function carregarFoto(evento) {
  const arquivo = evento.target.files?.[0]
  evento.target.value = ''
  if (!arquivo) return

  if (!arquivo.type.startsWith('image/')) {
    mostrarToast('Selecione um arquivo de imagem válido.')
    return
  }
  if (arquivo.size > 1024 * 1024) {
    mostrarToast('A imagem deve ter no máximo 1 MB.')
    return
  }

  const leitor = new FileReader()
  leitor.onload = async () => {
    const sucesso = await salvarPerfil({ foto: leitor.result })
    if (sucesso) {
      fecharModal()
      mostrarToast('Foto personalizada salva!')
    }
  }
  leitor.onerror = () => mostrarToast('Não foi possível ler a imagem.')
  leitor.readAsDataURL(arquivo)
}

function abrirModalNome() {
  novoNome.value = usuario.value?.nome || ''
  abrirModal('ALTERAR NOME DE USUÁRIO', 'nome')
}

function abrirModalTrocarConta() {
  abrirModal('TROCAR DE CONTA', 'trocar-conta')
}

function abrirModalLogout() {
  abrirModal('SAIR DA CONTA?', 'logout')
}

async function confirmarAcao() {
  if (modalTipo.value === 'nome') {
    const nome = novoNome.value.trim()
    if (nome.length < 3) {
      mostrarToast('O nome precisa ter pelo menos 3 caracteres.')
      return
    }
    const sucesso = await salvarPerfil({ nome })
    if (sucesso) {
      fecharModal()
      mostrarToast('Nome de usuário atualizado!')
    }
    return
  }

  if (modalTipo.value === 'logout' || modalTipo.value === 'trocar-conta') {
    salvando.value = true
    await sair()
    salvando.value = false
    fecharModal()
    await router.push('/')
  }
}

function alterarQuantidade({ id, quantidade }) {
  atualizarQuantidade(id, quantidade)
}
</script>

<style scoped>
@import url('../css/base.css');
/* ======================================================
   1. VARIÁVEIS E CONFIGURAÇÕES GERAIS
====================================================== */

.perfil-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-size: 24px 24px;

}

/* Configurações gerais dos elementos */
.perfil-page * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}


/* ======================================================
   2. CABEÇALHO
====================================================== */

.navbar {
  background-color: #161922;
  border-bottom: 4px solid var(--border-color);

  padding: 1.2rem 2rem;

  display: flex;
  justify-content: space-between;
  align-items: center;

}

.status-badge {
  font-size: 0.65rem;

  background-color: rgba(6, 182, 212, 0.15);
  color: var(--accent-cyan);

  border: 2px solid var(--accent-cyan);
  padding: 6px 10px;

}

#logo {
  width: 140px;
  height: 120px;
  object-fit: contain;
  padding: 2px;
}

/* ======================================================
   3. CARTÃO DE PERFIL
====================================================== */

.container {
  flex: 1;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 2rem 1rem;
}

.profile-card {
  background-color: #161922;

  border: 4px solid var(--border-color);
  box-shadow: 8px 8px 0px #060709;

  width: 100%;
  max-width: 520px;

  padding: 2.5rem;
}

/* ======================================================
   4. FOTO DE PERFIL
====================================================== */

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;

  gap: 1rem;
  margin-bottom: 2rem;
}

.avatar-frame {
  width: 130px;
  height: 130px;

  border: 4px solid var(--accent-primary);
  box-shadow: 4px 4px 0px #060709;

  background-color: var(--surface-bg);

  overflow: hidden;

}

.avatar-frame img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  image-rendering: pixelated;
}

/* ======================================================
   5. INFORMAÇÕES DO USUÁRIO
====================================================== */

.info-section {
  display: flex;
  flex-direction: column;

  gap: 1.5rem;
}

.info-group label {
  display: block;

  font-size: 0.65rem;

  color: var(--text-muted);

  margin-bottom: 0.6rem;
}

.username-row {
  display: flex;
  justify-content: space-between;
  align-items: center;

  gap: 1rem;

  background-color: var(--surface-bg);

  border: 3px solid var(--border-color);

  padding: 0.8rem 1rem;
}

.username-row h1 {

  font-size: 1.25rem;
  font-weight: 700;

  word-break: break-word;

}

.email-text {

  background-color: var(--surface-bg);

  border: 3px solid var(--border-color);

  padding: 0.8rem 1rem;

  color: var(--text-muted);
  font-size: 1rem;

}

.pixel-divider {

  height: 4px;

  background-color: var(--border-color);

  margin: 2rem 0;

}


/* ======================================================
   6. BOTÕES
====================================================== */

.actions-section {

  display: grid;
  grid-template-columns: 1fr 1fr;

  gap: 1rem;

}

.pixel-btn {
  font-weight: 700;

  font-size: 0.95rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  padding: 0.85rem 1.2rem;

  border: 3px solid #000;

  color: var(--text-main);

  cursor: pointer;

  box-shadow: 4px 4px 0px #000;

  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease,
    background-color 0.2s;

}

.pixel-btn:active {

  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0px #000;

}

.btn-primary {
  background-color: var(--accent-primary);
}

.btn-primary:hover {
  background-color: var(--accent-hover);
}

.btn-secondary {

  background-color: var(--surface-bg);
  border-color: var(--border-color);

}

.btn-secondary:hover {
  background-color: #2a3040;
}

.btn-danger {
  background-color: var(--danger-color);
}

.btn-danger:hover {
  background-color: var(--danger-hover);
}

.btn-small {

  padding: 0.45rem 0.8rem;
  font-size: 0.8rem;

  background-color: var(--accent-cyan);
  color: #090d16;

  white-space: nowrap;

}


/* ======================================================
   7. MODAL
====================================================== */

.modal-overlay {

  position: fixed;
  inset: 0;

  background-color: rgba(0, 0, 0, 0.8);

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 1rem;

  z-index: 100;

}

.modal-box {

  background-color: #161922;

  border: 4px solid var(--accent-primary);
  box-shadow: 8px 8px 0px #000;

  padding: 2rem;

  width: 100%;
  max-width: 440px;

}

.modal-box h2 {
  font-size: 0.9rem;

  margin-bottom: 1.2rem;
  line-height: 1.5;

}

.modal-description {

  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.5;

}

.modal-input {

  width: 100%;

  padding: 0.8rem;

  background-color: var(--surface-bg);

  border: 3px solid var(--border-color);

  color: var(--text-main);

  font-size: 1rem;

  margin-bottom: 1rem;

  outline: none;

}

.modal-input:focus {
  border-color: var(--accent-cyan);
}


/* ======================================================
   8. LISTA DE CONTAS
====================================================== */

.account-option {

  padding: 0.8rem;

  background-color: var(--surface-bg);

  border: 3px solid var(--border-color);

  margin-bottom: 0.6rem;

  cursor: pointer;

  display: flex;
  justify-content: space-between;
  align-items: center;

  gap: 0.5rem;

}

.account-option:hover {
  border-color: var(--accent-primary);
}

.account-option small {

  display: block;
  color: var(--text-muted);

  margin-top: 4px;

}

.account-option span {
  color: var(--accent-cyan);
}


/* ======================================================
   9. BOTÕES DO MODAL
====================================================== */

.modal-actions {

  display: flex;
  justify-content: flex-end;

  gap: 0.8rem;

  margin-top: 1.5rem;

}


/* ======================================================
   10. NOTIFICAÇÃO
====================================================== */

.toast {

  position: fixed;

  bottom: 24px;
  right: 24px;

  background-color: #161922;

  border: 3px solid var(--accent-cyan);

  box-shadow: 4px 4px 0px #000;

  padding: 1rem 1.5rem;

  font-weight: 600;

  z-index: 200;

}


/* ======================================================
   11. GALERIA DE AVATARES
====================================================== */

.avatar-grid {

  display: grid;
  grid-template-columns: repeat(3, 1fr);

  gap: 0.8rem;

  margin-bottom: 1.2rem;

}

.preset-avatar-btn {

  background-color: var(--surface-bg);

  border: 3px solid var(--border-color);

  padding: 4px;

  cursor: pointer;

  transition:
    transform 0.1s ease,
    border-color 0.2s;

}

.preset-avatar-btn:hover {

  border-color: var(--accent-cyan);
  transform: translateY(-2px);

}

.preset-avatar-btn img {

  width: 100%;
  aspect-ratio: 1 / 1;

  display: block;

  image-rendering: pixelated;

}

.upload-divider {

  text-align: center;

  font-size: 0.8rem;
  color: var(--text-muted);

  margin: 1rem 0;

  text-transform: uppercase;
  letter-spacing: 1px;

}

.btn-full {
  width: 100%;
}


/* ======================================================
   12. RESPONSIVIDADE
====================================================== */

@media (max-width: 480px) {

  .actions-section {
    grid-template-columns: 1fr;
  }

  .username-row {

    flex-direction: column;
    align-items: flex-start;

  }

  .profile-card {
    padding: 1.5rem;
  }

  .navbar {
    padding: 1rem;
  }

}
</style>