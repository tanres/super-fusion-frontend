import Layout from '@/layout/index.vue'

export default {
  path: '/map',
  name: 'Map',
  component: Layout,
  meta: {
    title: '设备地图',
    icon: 'explore-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '',
      name: 'MapIndex',
      component: () => import('@/pages/modules/map/index.vue'),
      meta: {
        title: '设备地图',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
  ],
}
