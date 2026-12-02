<template>
  <main class="conteudo-filmes">
    <section class="filme-container">

      <div class="poster-container">
        <img
          :src="filme.imagem"
          :alt="`Pôster de ${nome}`"
          class="poster"
        >
      </div>

      <div class="filme-conteudo">

        <img
          v-if="filme.logo"
          :src="filme.logo"
          :alt="`Logo de ${nome}`"
          :title="nome"
          class="logo"
        >

        <div class="informacoes">
          <span>{{ ano }}</span>
          <span>{{ generos }}</span>
          <span>{{ duracao }}</span>
        </div>

        <div class="descricao-superior">

          <p class="descricao">
            <strong>Diretor:</strong>
            {{ filme.diretor || 'Não informado' }}
          </p>

          <p class="descricao">
            <strong>Sinopse:</strong>
            {{ filme.sinopse || 'Sinopse não disponível.' }}
          </p>

        </div>

        <button
          type="button"
          @click="$emit('assistir')"
        >
          ▶ Assistir <strong>{{ filme.tipo }}</strong>
        </button>

      </div>
    </section>
  </main>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  filme: {
    type: Object,
    required: true
  }
})

defineEmits(['assistir'])

const nome = computed(() =>
  props.filme.nome || props.filme.titulo || 'Filme'
)

const ano = computed(() =>
  props.filme.ano || props.filme.ano_lancamento || ''
)

const generos = computed(() => {
  const valor =
    props.filme.genero ||
    props.filme.generos ||
    props.filme.categorias ||
    []

  return Array.isArray(valor)
    ? valor.join(', ')
    : valor
})

const duracao = computed(() =>
  props.filme.duracao ||
  props.filme.duracao_texto ||
  ''
)
</script>

<style scoped>
.conteudo-filmes {
  box-sizing: border-box;
  overflow-x: hidden;
  padding: 20px;
}

.filme-container {
  display: flex;
  align-items: center;
  gap: 40px;
  width: 100%;
  min-height: 550px;
  padding: 50px 5%;
  box-sizing: border-box;
  margin-bottom: 15px;
  margin-top: 15px;
  border: 4px solid #0d0b14;
  background: rgb(0, 2, 22);
  box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.6);
}

.poster {
  display: block;
  width: 300px;
  height: 400px;
  flex-shrink: 0;
  object-fit: cover;
}

.poster-container {
  flex-shrink: 0;
}

.logo {
  display: block;
  width: 500px;
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

.filme-conteudo {
  max-width: 600px;
  min-width: 0;
  width: 100%;
  color: white;
}

.informacoes {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 25px;
  margin-top: 20px;
  color: #ffffff;
  font-size: 15px;
  font-family: 'MinhaFonte', cursive;
}

.descricao-superior {
  font-size: 18px;
  line-height: 1.7;
  color: #eeeeee;
}

.descricao strong {
  color: white;
}

.descricao {
  margin: 0 0 15px;
  font-size: 16px;
  line-height: 1.7;
}

button {
  background: #f80a16;
  color: white;
  border: none;
  border-radius: 5px;
  padding: 14px 28px;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 15px;
  transition: 0.3s;
}

button:hover {
  background: #b20710;
  transform: scale(1.05);
}

button:focus-visible {
  outline: 3px solid white;
  outline-offset: 4px;
}

@media (max-width: 600px) {
  .filme-container {
    flex-direction: column;
    align-items: flex-start;
    gap: 25px;
    padding: 50px 20px;
  }

  .poster {
    width: 200px;
    height: 280px;
  }

  .logo {
    width: 350px;
  }

  .informacoes {
    gap: 10px;
  }

  .descricao {
    font-size: 14px;
  }
}
</style>