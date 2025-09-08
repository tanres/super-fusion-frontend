<template>
  <t-header style="min-height: 54px">
    <t-head-menu
      theme="dark"
      :default-value="routeStore.currentHeaderRoute"
      class="flex flex-col h-full justify-center"
      @change="changeMenu"
    >
      <!-- logo -->
      <template #logo>
        <div class="-ml-0 w-[232px]">
          <img class="ml-[8px] mr-[12px] w-[210px]" :src="LogoImage" alt="logo" />
        </div>
        <div class="w-[0.667px] h-[54px] bg-[#363a50] -ml-[1px]"></div>
      </template>

      <!-- 菜单项 -->
      <t-menu-item v-for="menu in routeStore.routes" :value="menu.path">
        <template #icon>
          <t-icon :name="menu.meta.icon" size="16px" />
        </template>
        <div class="text-[14px]">{{ menu.meta.title }}</div>
      </t-menu-item>

      <!-- 操作项 -->
      <template #operations>
        <div class="t-demo-menu--dark flex items-center gap-1">
          <t-button variant="text" shape="square">
            <t-icon name="help-circle" size="20px" />
          </t-button>

          <t-button variant="text" shape="square">
            <t-icon name="logo-miniprogram" size="20px" />
          </t-button>

          <t-badge count="5" :offset="[5, 5]" size="small">
            <t-button variant="text" shape="square">
              <t-icon name="notification" size="18px" />
            </t-button>
          </t-badge>

          <t-button variant="text" shape="square">
            <t-icon name="fullscreen-1" size="22px" />
          </t-button>

          <t-button variant="text" shape="square">
            <t-icon name="logo-adobe-illustrate-filled" size="24px" color="#FFD700" />
          </t-button>

          <div class="flex items-center gap-2 ml-3 cursor-pointer">
            <t-avatar image="https://tdesign.gtimg.com/site/avatar.jpg" size="28px" :hide-on-load-failed="false" />
            <div class="text-sm text-white ml-1 whitespace-nowrap">超级管理员</div>
          </div>
        </div>
      </template>
    </t-head-menu>
  </t-header>
</template>

<script setup>
import { useRouteStore } from '@/store'
import LogoImage from '@/assets/images/logo.png'
import { onMounted } from 'vue'

const routeStore = useRouteStore()

console.log(routeStore.routesMap)

onMounted(() => {
  changeMenu(routeStore.currentHeaderRoute)
})

const changeMenu = (value) => {
  console.log(value)
  routeStore.changeAsideMenu(value)
}
</script>

<style lang="scss" scoped>
.t-menu__operations {
  .t-button {
    margin-left: 8px;
  }
}
.t-demo-menu--dark {
  .t-button {
    color: #fff;
    &:hover {
      background-color: #4b4b4b;
      border-color: transparent;
      --ripple-color: #383838;
    }
  }
}

.t-menu--dark {
  .t-menu__item {
    height: 54px;
  }
  .t-menu__item.t-is-active {
    box-sizing: border-box;
    color: var(--td-text-color-anti);
    background: linear-gradient(to top, #024db6, var(--td-brand-color));
    padding-top: 2px;
    border-bottom: 2px solid #006aff;
  }
}
</style>
