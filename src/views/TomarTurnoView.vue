<script setup>
import CategoriaSelector from '../components/CategoriaSelector.vue'
import TramiteSelector from '../components/TramiteSelector.vue'
import SedeSelector from '../components/SedeSelector.vue'
import ConfirmacionTurno from '../components/ConfirmacionTurno.vue'
</script>

<template>
  <div class="tomar-turno">
    <CategoriaSelector />
    <TramiteSelector />
    <SedeSelector />
    <ConfirmacionTurno />
  </div>
</template>
