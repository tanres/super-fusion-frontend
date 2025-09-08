<template>
  <!-- 菜单组 -->
  <t-submenu v-if="route.children.length > 0" :value="route.path">
    <template #icon>
      <t-icon :name="route.meta.icon" />
    </template>
    <template #title>
      <span>{{ route.meta.title }}</span>
    </template>
    <!-- 递归子菜单 -->
    <MenuItem v-for="item in route.children" :route="item"> </MenuItem>
  </t-submenu>

  <!-- 菜单项 -->
  <t-menu-item v-else :value="route.path">
    <template #icon>
      <t-icon :name="route.meta.icon" />
    </template>
    {{ route.meta.title }}
  </t-menu-item>
</template>

<script setup>
defineProps({
  route: {
    type: Object,
    required: true,
  },
})
</script>

<style lang="scss" scoped></style>
