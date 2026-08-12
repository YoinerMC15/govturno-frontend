// Capa de servicio: única responsable de hablar con el "backend" (API REST
// de GovTurno). En este prototipo se simula con datos en memoria y latencia
// artificial, pero la firma es la misma que tendría una llamada real con
// fetch/axios, de modo que sustituir el mock por la API real no exige tocar
// stores ni componentes.

const CATEGORIAS = [
  { id: 'licencias', nombre: 'Licencias de conducción' },
  { id: 'registro-civil', nombre: 'Registro civil' },
  { id: 'impuestos', nombre: 'Impuestos' },
  { id: 'notariado', nombre: 'Notariado' }
]

const TRAMITES_POR_CATEGORIA = {
  licencias: ['Renovación de licencia', 'Licencia nueva categoría B1', 'Duplicado por pérdida'],
  'registro-civil': ['Registro de nacimiento', 'Certificado de defunción', 'Corrección de datos'],
  impuestos: ['Declaración de renta', 'Certificado de paz y salvo', 'Pago de predial'],
  notariado: ['Autenticación de firma', 'Poder notarial', 'Escritura pública']
}

const SEDES = [
  { id: 'sede-norte', nombre: 'Sede Norte', minutosEspera: 12 },
  { id: 'sede-centro', nombre: 'Sede Centro', minutosEspera: 27 },
  { id: 'sede-sur', nombre: 'Sede Sur', minutosEspera: 8 }
]

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const turnosService = {
  async getCategorias() {
    await delay(150)
    return CATEGORIAS
  },

  async getTramites(categoriaId) {
    await delay(150)
    return TRAMITES_POR_CATEGORIA[categoriaId] ?? []
  },

  async getSedes() {
    await delay(400) // simula latencia real de red, relevante para el estado "loading"
    return SEDES
  },

  async confirmarTurno({ categoriaId, tramite, sedeId }) {
    await delay(300)
    if (!categoriaId || !tramite || !sedeId) {
      throw new Error('Faltan datos para confirmar el turno')
    }
    return {
      codigo: `GT-${Math.floor(1000 + Math.random() * 9000)}`,
      categoriaId,
      tramite,
      sedeId,
      creadoEn: new Date().toISOString()
    }
  }
}
