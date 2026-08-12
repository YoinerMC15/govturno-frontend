import { createRouter, createWebHistory } from 'vue-router'
import TomarTurnoView from '../views/TomarTurnoView.vue'
import HistorialView from '../views/HistorialView.vue'

const routes = [
  { path: '/', name: 'tomar-turno', component: TomarTurnoView },
  { path: '/historial', name: 'historial', component: HistorialView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
