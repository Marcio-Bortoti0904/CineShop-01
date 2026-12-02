<template>
  <main class="conteudo-filmes">
    <section v-if="produto" class="detalhes-produto">
      <div class="det">
        <div class="produto-imagem">
          <img
            :src="produto.imagem"
            :alt="produto.titulo"
          >
        </div>

        <div class="produto-informacoes">

          <span class="categoria">
            {{ produto.categoria || 'Colecionáveis' }}
          </span>

          <h2>{{ produto.titulo }}</h2>

          <p class="preco">
            {{ formatarPreco(produto.preco) }}
          </p>

          <p class="descricao">
            {{ produto.descricao || 'Descrição não cadastrada.' }}
          </p>
          <button
            class="btn"
            type="button"
            @click="emit('adicionar', produto)"
          >
            🛒 ADICIONAR AO CARRINHO
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
const props = defineProps({
  produto: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['adicionar'])

function formatarPreco(preco) {
  if (typeof preco !== 'number' || !Number.isFinite(preco)) {
    return 'Preço sob consulta'
  }

  return preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })
}
</script>

<style scoped>
.conteudo-filmes {
  box-sizing: border-box;
  overflow-x: hidden;
  padding: 20px;
}

.detalhes-produto {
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

.det {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

.produto-imagem {
  min-height: 300px;

  display: grid;
  place-items: center;

  background: var(--bar, #26324A);
  border: 4px solid var(--ink, #0D1220);
}

.produto-imagem img {
  width: 100%;
  height: 350px;
  object-fit: contain;
}

.produto-informacoes h2 {
  margin: 15px 0;
  font-size: 30px;
}

.categoria {
  display: inline-block;
  padding: 5px 10px;

  background: var(--cyan, #27C3D3);
  color: var(--ink, #0D1220);
}

.preco {
  margin: 15px 0;
  color: var(--gold, #F4C20D);
  font-size: 27px;
}

.descricao {
  margin-bottom: 20px;
  color: var(--muted, #B9C3D6);
  font-size: 19px;
}

.btn {
  padding: 12px 16px;

  background: var(--cyan, #27C3D3);
  color: var(--ink, #0D1220);

  border: 4px solid var(--ink, #0D1220);
  box-shadow: 4px 4px 0 var(--ink, #0D1220);

  font-family: 'MinhaFonte', monospace;
  font-size: 18px;
  cursor: pointer;
}

.btn:hover {
  background: var(--gold, #F4C20D);
}

@media (max-width: 650px) {
  .det {
    grid-template-columns: 1fr;
  }
}
</style>