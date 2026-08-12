<script setup>
import { onMounted } from 'vue'
import { useTramitesStore } from './stores/tramites'
import { useTurnosStore } from './stores/turnos'
import { useUiStore } from './stores/ui'

// Punto único donde los stores se suscriben al dispatcher central.
// Se hace una sola vez, al montar la app raíz.
const tramites = useTramitesStore()
const turnos = useTurnosStore()
const ui = useUiStore()

tramites.registrarEnDispatcher()
turnos.registrarEnDispatcher()

onMounted(() => {
  tramites.cargarCategorias()
})
</script>

<template>
  <header class="app-header">
    <h1>GovTurno</h1>
    <nav>
      <router-link to="/">Tomar turno</router-link>
      <router-link to="/historial">Historial</router-link>
    </nav>
  </header>

  <main>
    <router-view />
  </main>

  <div class="toasts">
    <div v-for="t in ui.toasts" :key="t.id" :class="['toast', t.tipo]">
      {{ t.mensaje }}
    </div>
  </div>
</template>
