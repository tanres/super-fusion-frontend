import { defineStore } from 'pinia'
import { useRoute, useRouter } from 'vue-router'
import { filterRoutes, getMenus } from '@/utils/route'
import { computed, ref } from 'vue'

export const useRouteStore = defineStore(
  'route',
  () => {
    const router = useRouter()
    const route = useRoute()

    const asideRoutes = ref({})
    const asideHistoryRoutes = ref({})

    const currentHeaderRoute = computed(() => {
      return Object.keys(routesMap.value).filter((item) => route.path.startsWith(item.toString()))[0]
    })

    const routes = computed(() => {
      const filter = filterRoutes(router.getRoutes())
      return getMenus(filter)
    })

    const routesMap = computed(() => {
      const map = {}
      routes.value.forEach((item) => {
        map[item.path] = item
      })
      return map
    })

    const changeAsideMenu = (value) => {
      asideRoutes.value = routesMap.value[value]

      if (asideRoutes.value.children.length === 0) {
        router.push({ path: routesMap.value[value].path })
        return
      }

      if (asideHistoryRoutes.value[value] === undefined) {
        asideHistoryRoutes.value[value] = asideRoutes.value.children[0].path
      }

      console.log(`h => ${asideHistoryRoutes.value[value]}`)
      router.push({ path: asideHistoryRoutes.value[value] })
    }

    const storeAsideHistoryRoutes = (path, value) => {
      asideHistoryRoutes.value[path] = value
    }

    return { routes, routesMap, asideRoutes, asideHistoryRoutes, currentHeaderRoute, changeAsideMenu, storeAsideHistoryRoutes }
  },
  {
    persist: true,
  }
)
