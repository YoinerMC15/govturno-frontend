import { defineStore } from 'pinia'

// Store de UI: estados transversales (loading por sección, toasts).
// No se suscribe al dispatcher con acciones de dominio propias; otros
// stores lo consumen directamente porque es infraestructura de
// presentación, no un dominio de negocio.
export const useUiStore = defineStore('ui', {
  state: () => ({
    loading: {
      sedes: false,
      confirmacion: false
    },
    toasts: []
  }),

  actions: {
    setLoading(key, value) {
      this.loading[key] = value
    },
    pushToast(toast) {
      const id = Date.now()
      this.toasts.push({ id, ...toast })
      setTimeout(() => {
        this.toasts = this.toasts.filter((t) => t.id !== id)
      }, 4000)
    }
  }
})
