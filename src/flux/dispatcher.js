/**
 * Dispatcher central (patrón Flux).
 *
 * Regla de la arquitectura: NINGÚN componente de vista llama directamente
 * a un store ni a un servicio de API. Toda intención del usuario se
 * expresa como una "acción" (objeto { type, payload }) que se envía aquí
 * con dispatch(). El dispatcher reenvía la acción, en orden de registro,
 * a cada store suscrito. El store decide si la acción le corresponde y,
 * de ser así, actualiza su propio estado reactivo (Pinia). Los
 * componentes nunca escuchan al dispatcher directamente: reaccionan a
 * los cambios de estado del store vía computed/reactive, cerrando el
 * ciclo unidireccional:
 *
 *   Vista --acción--> Dispatcher --> Store --> (estado reactivo) --> Vista
 */
class Dispatcher {
  constructor() {
    this._callbacks = []
  }

  /** Un store se suscribe con un callback que recibe cada acción emitida. */
  register(callback) {
    this._callbacks.push(callback)
    return this._callbacks.length - 1
  }

  /** Punto único de entrada para producir cambios de estado en la app. */
  dispatch(action) {
    if (!action || !action.type) {
      throw new Error('[Flux] Toda acción debe tener un "type".')
    }
    if (import.meta.env?.DEV) {
      // Traza útil para el video demo: muestra el flujo unidireccional en consola.
      console.log('[Flux dispatch]', action.type, action.payload ?? '')
    }
    this._callbacks.forEach((cb) => cb(action))
  }
}

export const dispatcher = new Dispatcher()
