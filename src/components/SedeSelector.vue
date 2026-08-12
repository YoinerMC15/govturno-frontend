<script setup>
import { watch } from 'vue'
import { useTramitesStore } from '../stores/tramites'
import { useTurnosStore } from '../stores/turnos'
import { useUiStore } from '../stores/ui'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'

const tramites = useTramitesStore()
const turnos = useTurnosStore()
const ui = useUiStore()

// Cuando ya hay trámite y categoría, se solicita la carga de sedes.
watch(
  () => tramites.hayTramiteYCategoria,
  (listo) => {
    if (listo) dispatcher.dispatch({ type: ActionTypes.LOAD_SEDES_REQUEST })
  }
)

function elegirSede(sedeId) {
  dispatcher.dispatch({ type: ActionTypes.SELECT_SEDE, payload: sedeId })
}
</script>

<template>
  <section v-if="tramites.hayTramiteYCategoria">
    <h2>3. Elige sede (Ley de Jakob: tiempo estimado visible, como apps de domicilios)</h2>
    <p v-if="ui.loading.sedes">Cargando sedes cercanas…</p>
    <ul v-else class="lista-sedes">
      <li v-for="s in turnos.sedes" :key="s.id">
        <button :class="{ activo: turnos.sedeSeleccionada === s.id }" @click="elegirSede(s.id)">
          {{ s.nombre }} — {{ s.minutosEspera }} min de espera aprox.
        </button>
      </li>
    </ul>
  </section>
</template>
