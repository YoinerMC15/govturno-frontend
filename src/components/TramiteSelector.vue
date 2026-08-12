<script setup>
import { useTramitesStore } from '../stores/tramites'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'

const tramites = useTramitesStore()

function elegirTramite(nombre) {
  dispatcher.dispatch({ type: ActionTypes.SELECT_TRAMITE, payload: nombre })
}
</script>

<template>
  <section v-if="tramites.categoriaSeleccionada">
    <h2>2. Trámite específico</h2>
    <ul class="lista-tramites">
      <li v-for="t in tramites.tramitesDisponibles" :key="t">
        <button :class="{ activo: tramites.tramiteSeleccionado === t }" @click="elegirTramite(t)">
          {{ t }}
        </button>
      </li>
    </ul>
  </section>
</template>
