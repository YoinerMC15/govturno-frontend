<script setup>
import { useTramitesStore } from '../stores/tramites'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'

const tramites = useTramitesStore()

// El componente NUNCA muta el store directamente: solo despacha una acción.
function elegirCategoria(categoriaId) {
  dispatcher.dispatch({ type: ActionTypes.SELECT_CATEGORIA, payload: categoriaId })
}
</script>

<template>
  <section>
    <h2>1. Elige el trámite (Ley de Hick: solo 4 categorías visibles)</h2>
    <div class="grid-categorias">
      <button
        v-for="cat in tramites.categorias"
        :key="cat.id"
        :class="{ activo: tramites.categoriaSeleccionada === cat.id }"
        @click="elegirCategoria(cat.id)"
      >
        {{ cat.nombre }}
      </button>
    </div>
  </section>
</template>
