<script setup lang="ts">
definePageMeta({ layout: false })
const auth = useState<boolean>('auth', () => false)
await navigateTo(auth.value ? '/dashboard' : '/login')
</script>

<template><div /></template>