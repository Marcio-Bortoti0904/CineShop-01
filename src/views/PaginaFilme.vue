<template>
  <main class="pagina-filme">
    <Header />

    <p v-if="carregando">
      Carregando filme...
    </p>

    <p v-else-if="erro">
      {{ erro }}
    </p>

    <template v-else-if="dadosFilme">
      <DestaqueFilme
        :filme="dadosFilme"
        @assistir="assistirFilme"
      />

      <PlayerFilme
        v-if="playerVisivel"
        ref="playerRef"
        :archive-id="dadosFilme.archive_id ?? dadosFilme.archiveId"
      />
    </template>

    <p v-else>
      Filme não encontrado.
    </p>
  </main>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

import { useRoute } from 'vue-router'

import { api } from '../api.js'

import Header from '../components/cabecalho/Header.vue'
import DestaqueFilme from '../components/streaming/DestaqueFilme.vue'
import PlayerFilme from '../components/streaming/PlayerFilme.vue'

const route = useRoute()

const dadosFilme = ref(null)
const carregando = ref(true)
const erro = ref('')

const playerVisivel = ref(false)
const playerRef = ref(null)

async function carregarFilme() {
  carregando.value = true
  erro.value = ''
  dadosFilme.value = null

  try {
    const id = Number(route.params.id)

    if (!Number.isInteger(id) || id < 1) {
      throw new Error('Identificador de filme inválido.')
    }

    dadosFilme.value = await api(`/filmes/${id}`)

  } catch (e) {
    console.error('Erro ao carregar filme:', e)
    erro.value = e.message || 'Não foi possível carregar o filme.'
  } finally {
    carregando.value = false
  }
}

async function assistirFilme() {
  const archiveId = dadosFilme.value?.archive_id ??
                   dadosFilme.value?.archiveId

  if (!archiveId) {
    alert('Este filme ainda não possui um vídeo cadastrado.')
    return
  }

  playerVisivel.value = true

  await nextTick()

  playerRef.value?.rolarAtePlayer()
}

onMounted(carregarFilme)
</script>

<style scoped>
@import url('../css/base.css');

.pagina-filme {
  min-height: 100vh;
  color: white;
  position: relative;
}
</style>