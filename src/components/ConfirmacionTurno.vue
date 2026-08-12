<script setup>
import { computed } from 'vue'
import { useTramitesStore } from '../stores/tramites'
import { useTurnosStore } from '../stores/turnos'
import { useUiStore } from '../stores/ui'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'

const tramites = useTramitesStore()
const turnos = useTurnosStore()
const ui = useUiStore()

const listoParaConfirmar = computed(
  () => tramites.hayTramiteYCategoria && !!turnos.sedeSeleccionada
)

function confirmar() {
  dispatcher.dispatch({ type: ActionTypes.CONFIRM_TURNO_REQUEST })
}

function nuevoTurno() {
  dispatcher.dispatch({ type: ActionTypes.RESET_FLUJO })
}
</script>

<template>
  <section v-if="listoParaConfirmar">
    <h2>4. Confirmar (Ley de Fitts: botón grande, zona de alcance del pulgar)</h2>

    <div v-if="!turnos.turnoConfirmado" class="confirmar-box">
      <button class="btn-primario" :disabled="ui.loading.confirmacion" @click="confirmar">
        {{ ui.loading.confirmacion ? 'Confirmando…' : 'Tomar turno' }}
      </button>
    </div>

    <div v-else class="turno-confirmado">
      <p>Turno confirmado: <strong>{{ turnos.turnoConfirmado.codigo }}</strong></p>
      <button @click="nuevoTurno">Tomar otro turno</button>
    </div>
  </section>
</template>
