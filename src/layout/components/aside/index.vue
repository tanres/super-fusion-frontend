<template>
  <t-aside v-if="routeStore.asideRoutes.children?.length > 1" style="border-top: 1px solid #363a50" :width="collapsed ? '64px' : '232px'">
    <t-menu
      theme="dark"
      :default-expanded="defaultExpanded"
      v-model="routeStore.asideHistoryRoutes[routeStore.asideRoutes.path]"
      :collapsed="collapsed"
      class="overflow-y-visible"
      @change="changeMenu"
    >
      <!-- 菜单项 -->
      <MenuItem v-for="route in routeStore.asideRoutes.children" :route="route"> </MenuItem>

      <!-- 折叠区域 -->
      <template #operations>
        <div class="flex items-center justify-between">
          <t-button id="collapse-btn" variant="text" shape="square" @click="changeCollapsed">
            <template #icon><t-icon name="view-list" /></template>
          </t-button>
          <div v-show="!collapsed" class="text-[13px]">当前版本 1.2.4</div>
        </div>
      </template>
    </t-menu>
  </t-aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouteStore } from '@/store'
import MenuItem from './MenuItem.vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const defaultExpanded = computed(() => {
  const list = routeStore.asideRoutes.children.flatMap((item) => item.path)
  return list.filter((item) => route.path.startsWith(item))
})

const router = useRouter()
const routeStore = useRouteStore()
const collapsed = ref(false)

const changeCollapsed = () => {
  collapsed.value = !collapsed.value
}

const changeMenu = (value) => {
  routeStore.storeAsideHistoryRoutes(routeStore.asideRoutes.path, value)
  router.push({ path: value })
}
</script>

<style lang="scss">
#collapse-btn {
  color: #fff;
  &:hover {
    background-color: #4b4b4b;
    border-color: transparent;
    --ripple-color: #383838;
  }
}

.t-menu__logo {
  margin-right: 0 !important;
}

.t-default-menu__inner {
  .t-menu__item {
    height: 48px !important;
    line-height: 48px !important;
  }

  li.t-menu__item.t-is-active {
    color: var(--td-text-color-anti);
    background: linear-gradient(to right, #024db6, var(--td-brand-color));
    border-left: 2px solid #006aff;
  }
}
</style>
