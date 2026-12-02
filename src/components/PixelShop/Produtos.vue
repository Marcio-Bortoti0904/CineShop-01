<template>
  <section class="loja-produtos">
    <p
      v-if="produtos.length === 0"
      class="mensagem-vazia"
    >
      Nenhum produto encontrado.
    </p>

    <div v-else class="produtos-grid">
      <Produtocard
        v-for="produto in produtos"
        :key="produto.id"
        :produto="produto"
      />
    </div>
  </section>
</template>

<script setup>
import Produtocard from '../card/Produtocard.vue'

defineProps({
  produtos: {
    type: Array,
    required: true
  }
})
</script>

<style scoped>
.loja-produtos {
  width: 100%;
}

.produtos-grid {
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(220px, 1fr)
  );
  gap: 22px;
}

.mensagem-vazia {
  padding: 30px;
  color: var(--muted, #B9C3D6);
  text-align: center;
  font-size: 24px;
}

@media (max-width: 600px) {
  .produtos-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
}

@media (max-width: 380px) {
  .produtos-grid {
    grid-template-columns: 1fr;
  }
}
</style>