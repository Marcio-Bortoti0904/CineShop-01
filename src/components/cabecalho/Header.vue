<template>
  <header class="navbar">
    <!-- MENU E LOGOTIPO -->
    <div class="logo-container">
      <button
        class="menu-toggle"
        type="button"
        @click="menuAberto = !menuAberto"
        :aria-expanded="menuAberto"
        aria-label="Expandir ou recolher menu"
      >
        ☰
      </button>

      <Logo />
    </div>

    <!-- PESQUISA -->
    <Busca
      :model-value="modelValue"
      placeholder="Buscar no CineShop..."
      @update:model-value="emit('update:modelValue', $event)"
    />

    <!-- CARRINHO E PERFIL -->
    <div class="right">

      <button
        class="botao-carrinho"
        type="button"
        @click="emit('abrir-carrinho')"
        :aria-label="`Abrir carrinho com ${quantidadeCarrinho} produtos`"
      >
        🛒
        <span v-if="quantidadeCarrinho > 0" class="quantidade-carrinho">
          {{ quantidadeCarrinho }}
        </span>
      </button>

      <Perfil
        :usuario="usuario"
        @abrir="emit('abrir-perfil')"
      />

    </div>
  </header>

  <!-- MENU RETRÁTIL -->
  <Menu :menu-aberto="menuAberto" />
</template>

<script setup>
import { ref } from 'vue'

import Menu from '../objetos/Menu.vue'
import Busca from '../objetos/busca.vue'
import Perfil from '../objetos/avatar-bot.vue'
import Logo from '../objetos/logo.vue'

// ESTADO DO MENU
const menuAberto = ref(false)

// PROPRIEDADES RECEBIDAS DA PÁGINA
defineProps({
  modelValue: {
    type: String,
    default: ''
  },

  usuario: {
    type: Object,
    default: null
  },

  quantidadeCarrinho: {
    type: Number,
    default: 0
  }
})

// EVENTOS ENVIADOS PARA A PÁGINA
const emit = defineEmits([
  'update:modelValue',
  'abrir-perfil',
  'abrir-carrinho'
])
</script>

<style scoped>
.logo-container {
  display: flex;
  align-items: center;
  gap: 15px;
}

.navbar {
  position: relative;
  z-index: 100;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: rgb(20, 20, 20);
  border-bottom: 6px solid black;

  gap: 10px;
  padding: 0 50px;
  flex-wrap: wrap;
}

.right {
  display: flex;
  gap: 10px;
  align-items: center;
}

.botao-carrinho {
  position: relative;
  background: #F4C20D;
  color: #0D1220;
  border: 3px solid #0D1220;
  padding: 8px 12px;
  font-size: 22px;
  cursor: pointer;
}

.botao-carrinho:hover {
  background: #27C3D3;
}

.quantidade-carrinho {
  position: absolute;
  top: -10px;
  right: -10px;

  min-width: 20px;
  height: 20px;
  padding: 2px;

  display: grid;
  place-items: center;

  background: #27C3D3;
  color: #0D1220;
  border: 2px solid #0D1220;
  border-radius: 50%;

  font-size: 12px;
  font-weight: bold;
}

.menu-toggle {
  color: white;
  background: none;
  font-size: 30px;
  cursor: pointer;
  border: none;
  width: 55px;
  height: 55px;
  border-radius: 50%;
}

.menu-toggle:hover {
  background: #2c2c2c;
}
</style>