<template>
  <main class="conteudo-filmes">
    <section ref="player" class="player-container">
      <h1>Assistir filme</h1>

      <iframe
        :src="`https://archive.org/embed/${props.archiveId}`"
        title="Reprodutor de filmes do CineShop"
        allowfullscreen
        webkitallowfullscreen
        mozallowfullscreen
      ></iframe>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'

const player = ref(null)

const props = defineProps({
  archiveId: {
    type: String,
    required: true
  }
})

function rolarAtePlayer() {
  player.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

defineExpose({
  rolarAtePlayer
})
</script>

<style scoped>
.player-container {
  padding: 40px 5%;
  margin: 60px;
  border: 4px solid #0d0b14;
  background: rgb(129, 0, 0);
  box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.6);
}

.player-container h1 {
  color: white;
  margin-bottom: 20px;
}

iframe {
  width: 100%;
  max-width: 1000px;
  aspect-ratio: 16 / 9;
  display: block;
  margin: 30px auto;
  border: 4px solid #0d0b14;
  border-radius: 8px;
  background: black;
  box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.6);
}
</style>