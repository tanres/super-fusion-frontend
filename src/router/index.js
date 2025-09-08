import { createRouter, createWebHashHistory } from 'vue-router'
import Layout from '@/layout/index.vue'
import MapRoutes from './modules/map'
import SystemRoutes from './modules/system'
import ThingsRoutes from './modules/things'
import VideoRoutes from './modules/video'
import MaintenanceRoutes from './modules/maintenance'
import MssageRoutes from './modules/message'

// 私有路由
const privateRoutes = [MapRoutes, ThingsRoutes, VideoRoutes, MaintenanceRoutes, MssageRoutes, SystemRoutes]

// 公开路由
const publicRoutes = [
  {
    path: '/login',
    component: () => import('@/pages/login/index.vue'),
  },
  {
    path: '/',
    redirect: '/map',
    component: () => Layout,
  },
  {
    path: '/404',
    component: () => import('@/pages/404/index.vue'),
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404',
  },
]

// 路由实例
const router = createRouter({
  routes: [...publicRoutes, ...privateRoutes],
  history: createWebHashHistory(),
})

export default router
