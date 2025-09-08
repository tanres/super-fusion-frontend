<template>
  <t-layout class="h-full">
    <AppHeader />
    <t-layout class="overflow-y-auto">
      <AppAside />
      <AppContent />
    </t-layout>
  </t-layout>
</template>

<script setup>
import AppHeader from './components/header/index.vue'
import AppAside from './components/aside/index.vue'
import AppContent from './components/content/index.vue'
</script>

<style lang="scss" scoped></style>
