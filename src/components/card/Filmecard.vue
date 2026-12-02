<template>
  <article class="filme">
    <!-- Ao clicar, abre a página do filme -->
    <RouterLink
      :to="`/assistir/${filme.id}`"
      class="filme-link"
    >

      <img
        :src="filme.imagem"
        :alt="filme.nome"
      >

      <div class="filme-info">
        <h3>{{ filme.nome }}</h3>

        <span>{{ filme.lancamento }}</span>
        <button
          class="botao-favorito"
          type="button"
          :aria-label="favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
          @click.stop.prevent="alternar"
        >{{ favorito ? '★' : '☆' }}</button>
      </div>
    </RouterLink>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { favoritos, alternarFavorito } from '../../data/favoritos.js'

// Recebe os dados do filme.
const props = defineProps({
  filme: {
    type: Object,
    required: true
  }
})

const favorito = computed(() => favoritos.conteudos.includes(Number(props.filme.id)))

async function alternar() {
  try {
    await alternarFavorito('conteudo', props.filme.id)
  } catch (erro) {
    alert(erro.message || 'Entre na sua conta para usar os favoritos.')
  }
}
</script>

<style scoped>
@import url('/src/css/base.css');

.botao-favorito {
  position: relative;
  z-index: 2;
  display: block;
  margin: 6px 8px 0 auto;
  border: 0;
  background: transparent;
  color: #ffd900;
  font-size: 28px;
  cursor: pointer;
}

.filme {
  overflow: hidden;
  transition: transform 0.3s;
  cursor: pointer;
}

.filme-link {
  display: block;
  color: white;
  text-decoration: none;
}

.filme img {
  width: 100%;
  display: block;
  object-fit: cover;
}

.filme-info {
  padding: 10px;
}

.filme-info h3 {
  margin-bottom: 5px;
}
</style>