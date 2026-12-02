<template>
  <nav class="loja-categorias">

    <button
      v-for="categoria in categorias"
      :key="categoria"
      type="button"
      :class="{ ativa: modelValue === categoria }"
      :aria-pressed="modelValue === categoria"
      @click="emit('update:modelValue', categoria)"
    >
      {{ categoria }}
    </button>

  </nav>
</template>

<script setup>
defineProps({
  categorias: {
    type: Array,
    required: true
  },

  modelValue: {
    type: String,
    default: 'Todos'
  }
})

const emit = defineEmits(['update:modelValue'])
</script>

<style scoped>
.loja-categorias {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 35px;
}

.loja-categorias button {
  padding: 10px 16px;

  color: var(--text, #F2F5FA);
  background: var(--bar, #26324A);

  border: 2px solid var(--line, #55678A);
  border-radius: 5px;

  font-family: 'MinhaFonte', monospace;
  font-size: 19px;
  cursor: pointer;
  transition: 0.2s;
}

.loja-categorias button:hover,
.loja-categorias button.ativa {
  color: var(--ink, #0D1220);
  background: var(--gold, #F4C20D);
  border-color: var(--gold, #F4C20D);
}

@media (max-width: 450px) {
  .loja-categorias {
    gap: 7px;
  }

  .loja-categorias button {
    padding: 8px 10px;
    font-size: 16px;
  }
}
</style>