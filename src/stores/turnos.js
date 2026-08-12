import { defineStore } from 'pinia'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'
import { turnosService } from '../services/turnosService'
import { useUiStore } from './ui'
import { useTramitesStore } from './tramites'

export const useTurnosStore = defineStore('turnos', {
  state: () => ({
    sedes: [],
    sedeSeleccionada: null,
    turnoConfirmado: null,
    historial: []
  }),

  actions: {
    registrarEnDispatcher() {
      dispatcher.register(async (action) => {
        const ui = useUiStore()

        switch (action.type) {
          case ActionTypes.LOAD_SEDES_REQUEST:
            ui.setLoading('sedes', true)
            try {
              this.sedes = await turnosService.getSedes()
              dispatcher.dispatch({ type: ActionTypes.LOAD_SEDES_SUCCESS })
            } catch (e) {
              dispatcher.dispatch({ type: ActionTypes.LOAD_SEDES_ERROR, payload: e.message })
            }
            break

          case ActionTypes.LOAD_SEDES_SUCCESS:
            ui.setLoading('sedes', false)
            break

          case ActionTypes.LOAD_SEDES_ERROR:
            ui.setLoading('sedes', false)
            ui.pushToast({ tipo: 'error', mensaje: `No se pudieron cargar las sedes: ${action.payload}` })
            break

          case ActionTypes.SELECT_SEDE:
            this.sedeSeleccionada = action.payload
            break

          case ActionTypes.CONFIRM_TURNO_REQUEST: {
            ui.setLoading('confirmacion', true)
            const tramites = useTramitesStore()
            try {
              const turno = await turnosService.confirmarTurno({
                categoriaId: tramites.categoriaSeleccionada,
                tramite: tramites.tramiteSeleccionado,
                sedeId: this.sedeSeleccionada
              })
              dispatcher.dispatch({ type: ActionTypes.CONFIRM_TURNO_SUCCESS, payload: turno })
            } catch (e) {
              dispatcher.dispatch({ type: ActionTypes.CONFIRM_TURNO_ERROR, payload: e.message })
            }
            break
          }

          case ActionTypes.CONFIRM_TURNO_SUCCESS:
            ui.setLoading('confirmacion', false)
            this.turnoConfirmado = action.payload
            this.historial.unshift(action.payload)
            ui.pushToast({ tipo: 'success', mensaje: `Turno ${action.payload.codigo} confirmado` })
            break

          case ActionTypes.CONFIRM_TURNO_ERROR:
            ui.setLoading('confirmacion', false)
            ui.pushToast({ tipo: 'error', mensaje: `No se pudo confirmar el turno: ${action.payload}` })
            break

          case ActionTypes.RESET_FLUJO:
            this.sedes = []
            this.sedeSeleccionada = null
            this.turnoConfirmado = null
            break

          default:
            break
        }
      })
    }
  }
})
