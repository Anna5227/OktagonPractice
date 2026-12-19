<template>
  <div class="app">
    <AppHeader @open-auth="openModal('login')" />

    <main>
      <SearchBar />
      <PopularDestinations />
      <PopularTours />
      <TripPlanner />
    </main>

    <AppFooter @open-auth="openModal('login')" />

    <AuthModal
      :visible="modalVisible"
      :mode="modalMode"
      @close="modalVisible = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AppHeader from './components/AppHeader.vue'
import SearchBar from './components/SearchBar.vue'
import PopularDestinations from './components/PopularDestinations.vue'
import PopularTours from './components/PopularTours.vue'
import TripPlanner from './components/TripPlanner.vue'
import AppFooter from './components/AppFooter.vue'
import AuthModal from './components/AuthModal.vue'

const modalVisible = ref(false)
const modalMode = ref('login')

const openModal = (mode = 'login') => {
  modalMode.value = mode
  modalVisible.value = true
}
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>