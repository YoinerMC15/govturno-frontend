<script setup>
import { useTurnosStore } from '../stores/turnos'

const turnos = useTurnosStore()
</script>

<template>
  <div>
    <h2>Historial de turnos confirmados (sesión actual)</h2>
    <p v-if="turnos.historial.length === 0">Aún no hay turnos confirmados.</p>
    <ul v-else>
      <li v-for="t in turnos.historial" :key="t.codigo">
        {{ t.codigo }} — {{ t.tramite }} — sede: {{ t.sedeId }}
      </li>
    </ul>
  </div>
</template>
