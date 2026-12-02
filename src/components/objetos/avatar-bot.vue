<template>
      <button
        class="user"
        @click="$emit('abrir')"
      >
        <span class="avatar">👾</span>
        <span>
          <h2>
          {{ usuario.nome }}
          </h2>
        </span>
      </button>
</template>

<script setup>
import { useAuth } from '../data/avatar.js'
const { usuario } = useAuth()
import { api } from '../api.js'
</script>

<style scoped>
.user {
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: 0;
  cursor: pointer;
  font-size: 10px;
  color: #F2F5FA;
}

/* AVATAR */
.avatar {
  width: 42px;
  height: 42px;

  background: #bb0000;
  border: 4px solid #0D1220;

  display: grid;
  place-items: center;

  font-size: 22px;
}

/* DESTAQUE AO INTERAGIR */
.user:hover {
  opacity: 0.8;
}

/* ACESSIBILIDADE */
.user:focus-visible {
  outline: 4px solid #F4C20D;
  outline-offset: 2px;
}
</style>
