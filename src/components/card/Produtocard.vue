<template>
  <article class="produto">
    <!-- Imagem e acesso aos detalhes -->
    <RouterLink
      :to="`/abrir/${produto.id}`"
      class="produto-link"
    >
      <img
        :src="produto.imagem"
        :alt="produto.titulo"
        class="imagem-produto"
      >

      <div class="produto-info">
        <h3>{{ produto.titulo }}</h3>

        <p
          v-if="produto.preco !== null && produto.preco !== undefined"
          class="preco"
        >
          R$ {{ Number(produto.preco).toFixed(2).replace('.', ',') }}
        </p>

        <p v-else class="preco consulta">
          Preço sob consulta
        </p>

        <button
          class="botao-favorito"
          type="button"
          :aria-label="favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'"
          @click.stop.prevent="alternar"
        >{{ favorito ? '♥' : '♡' }}</button>
      </div>
    </RouterLink>

    <!-- Botão do carrinho -->
    <button
      class="botao-produto"
      type="button"
      :disabled="produto.estoque !== undefined && produto.estoque <= 0"
      @click="emit('adicionar', produto)"
    >
      {{ produto.estoque !== undefined && produto.estoque <= 0
        ? 'Sem estoque'
        : 'Adicionar ao carrinho'
      }}
    </button>
  </article>
</template>

<script setup>
// Recebe os dados do produto enviados pela página.
import { computed } from 'vue'
import { favoritos, alternarFavorito } from '../../data/favoritos.js'

const props = defineProps({
  produto: {
    type: Object,
    required: true
  }
})

const favorito = computed(() => favoritos.produtos.includes(Number(props.produto.id)))

async function alternar() {
  try {
    await alternarFavorito('produto', props.produto.id)
  } catch (erro) {
    alert(erro.message || 'Entre na sua conta para usar os favoritos.')
  }
}

// Emite o produto para a página principal.
const emit = defineEmits(['adicionar'])
</script>

<style scoped>

.botao-favorito {
  display: block;
  margin: 8px 8px 0 auto;
  border: 0;
  background: transparent;
  color: #c62828;
  font-size: 28px;
  cursor: pointer;
}

/* ===== CARD DO PRODUTO ===== */

.produto {
  flex: 0 0 240px;
  background: rgb(177, 176, 176);
  border: 10px solid #1F2937;
  overflow: hidden;
  cursor: pointer;

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.produto:hover {
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  border-color: rgb(83, 86, 214);
}

/* ===== LINK DO PRODUTO ===== */

.produto-link {
  display: block;
  color: inherit;
  text-decoration: none;
}

/* ===== IMAGEM ===== */

.imagem-produto {
  width: 100%;
  height: 230px;
  padding: 4px;
  display: block;
  box-sizing: border-box;
  background: #1F2937;
  object-fit: contain;
}

/* ===== INFORMAÇÕES ===== */

.produto-info {
  padding: 12px;
}

.produto-info h3 {
  margin: 0 0 8px;
  color: #1F2937;
  font-size: 20px;
  overflow-wrap: anywhere;
}

/* ===== PREÇO ===== */

.preco {
  margin: 0;
  color: #222;
  font-size: 22px;
  font-weight: bold;
}

.consulta {
  font-size: 17px;
}

/* ===== BOTÃO ===== */

.botao-produto {
  width: calc(100% - 24px);
  margin: 0 12px 12px;
  padding: 10px;
  background: #1F2937;
  color: white;
  border: none;
  cursor: pointer;
  font-size: 16px;

  transition: background 0.2s ease;
}

.botao-produto:hover:not(:disabled) {
  background: rgb(83, 86, 214);
}

.botao-produto:disabled {
  background: #666;
  cursor: not-allowed;
}
</style>