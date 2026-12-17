<script setup lang="ts">
const auth = useState<boolean>('auth', () => false)

function logout() {
  auth.value = false
  navigateTo('/login')
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <AppHeader @logout="logout" />
    <main class="flex-1 mx-auto w-full max-w-6xl px-4 py-6">
      <slot />
    </main>
  </div>
</template>