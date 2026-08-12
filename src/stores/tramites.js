import { defineStore } from 'pinia'
import { dispatcher } from '../flux/dispatcher'
import { ActionTypes } from '../flux/actionTypes'
import { turnosService } from '../services/turnosService'

export const useTramitesStore = defineStore('tramites', {
  state: () => ({
    categorias: [],
    tramitesDisponibles: [],
    categoriaSeleccionada: null,
    tramiteSeleccionado: null
  }),

  getters: {
    hayTramiteYCategoria: (state) => !!(state.categoriaSeleccionada && state.tramiteSeleccionado)
  },

  actions: {
    // Único método "manual" del store: registra su reacción a acciones
    // del dispatcher. Se llama una vez desde main.js / App.vue.
    registrarEnDispatcher() {
      dispatcher.register(async (action) => {
        switch (action.type) {
          case ActionTypes.SELECT_CATEGORIA:
            this.categoriaSeleccionada = action.payload
            this.tramiteSeleccionado = null
            this.tramitesDisponibles = await turnosService.getTramites(action.payload)
            break

          case ActionTypes.SELECT_TRAMITE:
            this.tramiteSeleccionado = action.payload
            break

          case ActionTypes.RESET_FLUJO:
            this.categoriaSeleccionada = null
            this.tramiteSeleccionado = null
            this.tramitesDisponibles = []
            break

          default:
            break // este store ignora acciones que no le corresponden
        }
      })
    },

    async cargarCategorias() {
      this.categorias = await turnosService.getCategorias()
    }
  }
})
