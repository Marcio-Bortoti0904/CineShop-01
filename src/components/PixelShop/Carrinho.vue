<template>
  <div
    v-if="aberto"
    class="carrinho-fundo"
    @click.self="emit('fechar')"
  >
    <aside class="carrinho-painel">

      <!-- Cabeçalho -->
      <header class="carrinho-header">
        <h2>MEU CARRINHO</h2>

        <button
          type="button"
          @click="emit('fechar')"
          aria-label="Fechar carrinho"
        >
          ✕
        </button>
      </header>

      <!-- Carrinho vazio -->
      <div
        v-if="carrinho.length === 0"
        class="carrinho-vazio"
      >
        <p>Seu carrinho está vazio.</p>
      </div>

      <!-- Produtos adicionados -->
      <div v-else class="carrinho-lista">

        <article
          v-for="item in carrinho"
          :key="item.id"
          class="carrinho-item"
        >

          <img
            :src="item.imagem"
            :alt="item.titulo"
          >

          <div class="carrinho-item-info">

            <h3>{{ item.titulo }}</h3>

            <p>{{ formatarPreco(item.preco) }}</p>

            <!-- Quantidade -->
            <div class="quantidade-controle">

              <button
                type="button"
                @click="alterarQuantidade(item.id, -1)"
              >
                -
              </button>

              <span>{{ item.q }}</span>

              <button
                type="button"
                @click="alterarQuantidade(item.id, 1)"
              >
                +
              </button>

            </div>

          </div>

          <button
            type="button"
            class="remover-item"
            @click="emit('remover', item.id)"
          >
            Remover
          </button>

        </article>

      </div>

      <!-- Resumo -->
      <footer
        v-if="carrinho.length > 0"
        class="carrinho-resumo"
      >

        <div class="resumo-linha">
          <span>Subtotal</span>

          <strong>{{ formatarPreco(subtotal) }}</strong>
        </div>

        <p v-if="!todosTemPreco" class="aviso-preco">
          Alguns produtos ainda não possuem preço cadastrado.
          O subtotal é parcial.
        </p>

        <p v-if="mensagemCheckout" class="aviso-carrinho">
          {{ mensagemCheckout }}
        </p>

        <button
          type="button"
          class="botao-finalizar"
          :disabled="finalizando || carrinho.length === 0 || !todosTemPreco"
          @click="finalizarPedido"
        >
          {{ finalizando ? 'Finalizando...' : 'Finalizar pedido' }}
        </button>

      </footer>

    </aside>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { api } from '../../api.js'
import { limparCarrinho } from '../../data/carrinho.js'

// Dados recebidos do PixelShop.vue.
const props = defineProps({

  aberto: {
    type: Boolean,
    default: false
  },

  carrinho: {
    type: Array,
    default: () => []
  },

  subtotal: {
    type: Number,
    default: 0
  }

})

// Eventos enviados ao componente principal.
const emit = defineEmits([
  'fechar',
  'alterar-quantidade',
  'remover',
  'pedido-finalizado'
])

const finalizando = ref(false)
const mensagemCheckout = ref('')

// Verifica se todos os produtos possuem preço.
const todosTemPreco = computed(() => {

  return props.carrinho.every(item => {
    return item.preco !== null &&
      item.preco !== undefined
  })

})


// Envia os itens ao backend. O preço e o estoque são validados no servidor.
async function finalizarPedido() {
  if (finalizando.value || !props.carrinho.length) return
  finalizando.value = true
  mensagemCheckout.value = ''
  try {
    const resultado = await api('/pedidos', {
      method: 'POST',
      body: {
        itens: props.carrinho.map(item => ({
          idProduto: Number(item.id),
          quantidade: Number(item.q)
        }))
      }
    })
    limparCarrinho()
    mensagemCheckout.value = 'Pedido realizado com sucesso!'
    emit('pedido-finalizado', resultado)
    setTimeout(() => emit('fechar'), 1200)
  } catch (erro) {
    mensagemCheckout.value = erro.message || 'Não foi possível finalizar o pedido.'
  } finally {
    finalizando.value = false
  }
}

// Formata os preços.
function formatarPreco(preco) {

  if (preco === null || preco === undefined) {
    return 'Preço sob consulta'
  }

  return preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  })

}

// Solicita alteração da quantidade ao componente principal.
function alterarQuantidade(id, quantidade) {

  emit('alterar-quantidade', {
    id,
    quantidade
  })

}
</script>

<style scoped>
.carrinho-fundo {
  position: fixed;
  inset: 0;
  z-index: 1100;

  display: flex;
  justify-content: flex-end;

  background: rgba(0, 0, 0, 0.7);
}

.carrinho-painel {
  display: flex;
  flex-direction: column;

  width: min(440px, 100%);
  height: 100%;
  padding: 22px;

  background: var(--bg, #3B4A66);
  border-left: 3px solid var(--gold, #F4C20D);
}

.carrinho-header {
  display: flex;
  align-items: center;
  justify-content: space-between;

  padding-bottom: 20px;
  border-bottom: 2px solid var(--line, #55678A);
}

.carrinho-header h2 {
  font-size: 25px;
}

.carrinho-header button {
  border: none;
  background: transparent;
  color: var(--text, #F2F5FA);
  font-size: 25px;
  cursor: pointer;
}

.carrinho-vazio {
  margin: auto;
  color: var(--muted, #B9C3D6);
  font-size: 23px;
}

.carrinho-lista {
  flex: 1;
  overflow-y: auto;
  padding: 15px 0;
}

.carrinho-item {
  display: flex;
  align-items: center;
  gap: 12px;

  padding: 15px 0;
  border-bottom: 1px solid var(--line, #55678A);
}

.carrinho-item img {
  width: 75px;
  height: 75px;
  object-fit: contain;

  background: var(--bar, #26324A);
  border-radius: 5px;
}

.carrinho-item-info {
  flex: 1;
  min-width: 0;
}

.carrinho-item-info h3 {
  font-size: 18px;
}

.carrinho-item-info p {
  margin: 5px 0;
  color: var(--gold, #F4C20D);
  font-size: 18px;
}

.quantidade-controle {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quantidade-controle button {
  width: 25px;
  height: 25px;

  border: none;
  background: var(--cyan, #27C3D3);
  color: var(--ink, #0D1220);
  cursor: pointer;
}

.remover-item {
  border: none;
  background: transparent;
  color: var(--red, #E8525A);

  cursor: pointer;
  font-family: 'VT323', monospace;
}

.carrinho-resumo {
  padding-top: 20px;
  border-top: 2px solid var(--line, #55678A);
}

.resumo-linha {
  display: flex;
  justify-content: space-between;
  font-size: 22px;
}

.resumo-linha strong {
  color: var(--gold, #F4C20D);
}

.aviso-preco,
.aviso-carrinho {
  margin: 15px 0;
  color: var(--muted, #B9C3D6);
  font-size: 17px;
}

.aviso-preco {
  color: var(--gold, #F4C20D);
}

.botao-finalizar {
  width: 100%;
  padding: 13px;

  border: none;
  background: var(--gold, #F4C20D);
  color: var(--ink, #0D1220);

  font-family: 'VT323', monospace;
  font-size: 20px;
  cursor: pointer;
}
.botao-finalizar:disabled {
  opacity: .55;
  cursor: not-allowed;
}
</style>