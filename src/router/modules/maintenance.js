import Layout from '@/layout/index.vue'

export default {
  path: '/maintenance',
  name: 'Maintenance',
  component: Layout,
  meta: {
    title: '运维管理',
    icon: 'task-location-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '/maintenance/ticket',
      name: 'MaintenanceTicket',
      component: () => import('@/pages/modules/maintenance/ticket/index.vue'),
      meta: {
        title: '工单管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/maintenance/repair',
      name: 'MaintenanceRepair',
      component: () => import('@/pages/modules/maintenance/repair/index.vue'),
      meta: {
        title: '报修记录',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/maintenance/inspection',
      name: 'Inspection',
      meta: {
        title: '巡检管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
      children: [
        {
          path: '/maintenance/inspection/plan',
          name: 'InspectionPlan',
          component: () => import('@/pages/modules/maintenance/inspection/plan/index.vue'),
          meta: {
            title: '巡检计划',
            icon: 'layers',
            sort: 0,
            hidden: false,
          },
        },
        {
          path: '/maintenance/inspection/content',
          name: 'InspectionContent',
          component: () => import('@/pages/modules/maintenance/inspection/content/index.vue'),
          meta: {
            title: '巡检内容',
            icon: 'layers',
            sort: 0,
            hidden: false,
          },
        },
      ],
    },
  ],
}
