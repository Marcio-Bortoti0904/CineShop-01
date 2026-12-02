<template>
    <main class="Final">
      <section class="dates">
        <h1 id="diferencial">Finalize seu cadastro</h1>
        
        <img 
        id="image" 
        src="/imagem/pixil-frame-0 (1).png" 
        alt="Logo CineShop"
        >
        
        <p>Complete seus dados para fazer parte do CineShop.</p>

        <form @submit.prevent="concluirCadastro" class="entradas">
          <div>
            <input
              v-model="nome"
              type="text"
              placeholder="Nome completo"
              autocomplete="name"
              required
            >
          </div>

          <div>
            <input
              v-model="email"
              type="email"
              placeholder="E-mail"
              autocomplete="email"
              required
            >
          </div>

          <div>
            <input
              v-model="senha"
              type="password"
              placeholder="Senha"
              autocomplete="new-password"
              minlength="6"
              required
            >
          </div>

          <div>
            <input
              v-model="confirmarSenha"
              type="password"
              placeholder="Confirme sua senha"
              required
            >
          </div>
        <div class="selecao-perfil">
      <label>VOCÊ QUER SER:</label>

      <div class="opt">
        <button
          type="button"
          class="btn"
          :class="{ sel: role === 'user' }"
          :aria-pressed="role === 'user'"
          @click="role = 'user'"
        >
          <h1>USUÁRIO</h1>
        </button>

        <button
          type="button"
          class="btn"
          :class="{ sel: role === 'seller' }"
          :aria-pressed="role === 'seller'"
          @click="role = 'seller'"
        >
          <h1>VENDEDOR</h1>
        </button>
      </div>
    </div>
    <p v-if="mensagem" class="mensagem">
          {{ mensagem }}
    </p>
    <button
    type="submit"
    class="concluir"
    :disabled="carregando"
    >
      {{ carregando ? 'Cadastrando...' : 'Concluir cadastro' }}
    </button>
  </form>
  <button type="button" @click="voltar" class="fechar">
    X
  </button>
    </section>
  </main>
</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { cadastroTemporario } from '../data/cadastroTemporario.js'
import { usuario as usuarioAutenticado } from '../data/avatar.js'
import { api } from '../api.js'

const router = useRouter()
const emit = defineEmits(['entrar'])

const nome = ref('')
const email = ref(cadastroTemporario.email || '')
const senha = ref(cadastroTemporario.senha || '')
const confirmarSenha = ref('')
const mensagem = ref('')
const role = ref('user')
const carregando = ref(false)

async function concluirCadastro() {
  mensagem.value = ''

  if (carregando.value) return

  if (
    !nome.value.trim() ||
    !email.value.trim() ||
    !senha.value
  ) {
    mensagem.value = 'Preencha todos os campos.'
    return
  }

  if (senha.value !== confirmarSenha.value) {
    mensagem.value = 'As senhas não coincidem.'
    return
  }

  if (senha.value.length < 6) {
    mensagem.value = 'A senha deve ter pelo menos 6 caracteres.'
    return
  }

  carregando.value = true

  try {
    const dados = await api('/auth/register', {
      method: 'POST',
      body: {
        nome: nome.value.trim(),
        email: email.value.trim(),
        senha: senha.value,
        role: role.value
      }
    })

    usuarioAutenticado.value = {
      ...dados,
      name: dados.nome
    }

    cadastroTemporario.email = ''
    cadastroTemporario.senha = ''

    emit('entrar', dados)

    await router.push('/home')
  } catch (erro) {
    mensagem.value =
      erro.message || 'Não foi possível concluir o cadastro.'
  } finally {
    carregando.value = false
  }
}

function voltar() {
  router.push('/')
}

onMounted(() => {
  document.title = 'CineShop - Finalizando Cadastro'
})

</script>


<style>
@import url('../css/base.css');
@import url('../css/avatar-bot.css');
#image {
  width: 140px;
  height: 130px;
  margin: 5px;
  object-fit: contain;
}

#diferencial {
  color: rgb(0, 66, 151);
  font-size: clamp(28px, 5vw, 42px);
  margin: 0;
}

.Final {
    display: flex;
    justify-content: center; /* Centraliza horizontalmente */
    align-items: center;     /* Centraliza verticalmente */

    min-height: 100vh;
    width: 100%;
    padding: 25px;
    box-sizing: border-box;
}

.mensagem {
  color: #ff7777 !important;
  font-size: 14px;
  font-weight: bold;
}

.dates {
    display: flex;
    position: relative;
    width: 100%;
    flex-direction: column;  /* Organiza os elementos em coluna */
    justify-content: center;
    align-items: center;

    background: rgb(47, 47, 48);
    padding: 35px 25px;

    gap: 12px;

    border-radius: 18px;
    text-align: center;
    border: 3px solid #4e4c4c;
    box-sizing: border-box;
    max-width: 570px;
}

.entradas {
  display: flex;
  flex-direction: column;
  align-items: center;

  width: 100%;
  max-width: 420px;

  background: rgb(32, 32, 32);
  padding: 30px;
  margin: 10px;
  gap: 12px;

  box-sizing: border-box;
  border-radius: 12px;
}

.dates p {
  color: white;
  margin: 5px 0;
}

.dates h1 {
  color: rgb(0, 0, 0);
}

.entradas div {
    width: 100%;
    box-sizing: border-box;
}

.selecao-perfil label {
  display: block;
  color: white;
  font-weight: bold;
  margin: 8px 0 12px;
}

.entradas input {
    width: 100%;
    height: 48px;

    font-size: 16px;
    padding: 10px 17px;
    
    color: rgb(255, 255, 255);
    box-sizing: border-box;
    border-radius: 50px;
    background: rgb(75, 75, 75);
    transition: border-color 0.2s, background 0.2s;
}

.entradas input::placeholder {
  color: rgba(220, 220, 220, 0.7);
}

.entradas input:focus {
  border-color: rgb(0, 102, 220);
  background: rgb(88, 88, 88);
}

.opt {
  display: flex;
  gap: 12px;
}

.opt .btn {
  flex: 1;
  min-width: 0;
  height: 48px;

  color: white;
  background: rgb(65, 65, 65);

  border: 2px solid #666;
  border-radius: 8px;

  font-size: 14px;
  font-weight: bold;

  cursor: pointer;
  transition: 0.2s;
}

.opt .btn:hover {
  border-color: rgb(0, 102, 220);
}

.opt .btn.sel {
  background: rgb(0, 66, 151);
  border-color: rgb(0, 132, 255);
  color: white;
}

.fechar {
  position: absolute;
  top: 12px;
  right: 12px;

  border: none;

  width: 40px;
  height: 40px;
  font-size: 17px;
  cursor: pointer;
  border-radius: 50%;

  transition: 0.2s;
  color: white;
  background: rgb(75, 75, 75);
}

.fechar:hover {
  background: #a52a2a;
}

.concluir {
  width: 100%;
  min-height: 50px;

  margin-top: 10px;
  padding: 12px;

  color: white;
  background: rgb(0, 66, 151);

  border: 2px solid rgb(0, 102, 220);
  border-radius: 8px;

  font-size: 17px;
  font-weight: bold;

  cursor: pointer;
  transition: 0.2s;
}

.concluir:hover:not(:disabled) {
  background: rgb(0, 91, 190);
}

.concluir:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

@media (max-width: 480px) {
  .Final {
    padding: 12px;
  }

  .dates {
    padding: 45px 15px 20px;
  }

  .entradas {
    padding: 18px 12px;
  }

  .opt {
    flex-direction: column;
  }
}
</style>