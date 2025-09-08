import Layout from '@/layout/index.vue'

export default {
  path: '/things',
  name: 'Things',
  component: Layout,
  meta: {
    title: '物联管理',
    icon: 'layers-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '/things/category',
      name: 'ThingsCategory',
      component: () => import('@/pages/modules/things/category/index.vue'),
      meta: {
        title: '品类管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/things/group',
      name: 'ThingsGroup',
      component: () => import('@/pages/modules/things/group/index.vue'),
      meta: {
        title: '分组管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/things/product',
      name: 'ThingsProduct',
      component: () => import('@/pages/modules/things/product/index.vue'),
      meta: {
        title: '产品管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/things/device',
      name: 'ThingsDevice',
      component: () => import('@/pages/modules/things/device/index.vue'),
      meta: {
        title: '设备管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/things/simulator',
      name: 'ThingsSimulator',
      component: () => import('@/pages/modules/things/simulator/index.vue'),
      meta: {
        title: '设备模拟',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/things/debugger',
      name: 'ThingsDebugger',
      component: () => import('@/pages/modules/things/debugger/index.vue'),
      meta: {
        title: '设备调试',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
  ],
}
