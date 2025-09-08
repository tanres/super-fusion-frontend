import Layout from '@/layout/index.vue'

export default {
  path: '/system',
  name: 'System',
  component: Layout,
  meta: {
    title: '系统管理',
    icon: 'setting-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '/system/dept',
      name: 'Dept',
      component: () => import('@/pages/modules/system/dept/index.vue'),
      meta: {
        title: '部门管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/post',
      name: 'Post',
      component: () => import('@/pages/modules/system/post/index.vue'),
      meta: {
        title: '岗位管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/user',
      name: 'User',
      component: () => import('@/pages/modules/system/user/index.vue'),
      meta: {
        title: '用户管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/role',
      name: 'Role',
      component: () => import('@/pages/modules/system/role/index.vue'),
      meta: {
        title: '角色管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/menu',
      name: 'Menu',
      component: () => import('@/pages/modules/system/menu/index.vue'),
      meta: {
        title: '菜单管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/dict',
      name: 'Dict',
      component: () => import('@/pages/modules/system/dict/index.vue'),
      meta: {
        title: '字典管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/config',
      name: 'Config',
      component: () => import('@/pages/modules/system/config/index.vue'),
      meta: {
        title: '参数管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/online',
      name: 'Online',
      component: () => import('@/pages/modules/system/online/index.vue'),
      meta: {
        title: '在线用户',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/job',
      name: 'Job',
      component: () => import('@/pages/modules/system/job/index.vue'),
      meta: {
        title: '定时任务',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/cache',
      name: 'Cache',
      component: () => import('@/pages/modules/system/cache/index.vue'),
      meta: {
        title: '缓存列表',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/monitor',
      name: 'Monitor',
      component: () => import('@/pages/modules/system/monitor/index.vue'),
      meta: {
        title: '服务监控',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/setting',
      name: 'Setting',
      component: () => import('@/pages/modules/system/setting/index.vue'),
      meta: {
        title: '系统配置',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/system/log',
      name: 'Log',
      meta: {
        title: '日志管理',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
      children: [
        {
          path: '/system/log/login',
          name: 'LoginLog',
          component: () => import('@/pages/modules/system/log/login/index.vue'),
          meta: {
            title: '登录日志',
            icon: 'layers',
            sort: 0,
            hidden: false,
          },
        },
        {
          path: '/system/log/audit',
          name: 'AuditLog',
          component: () => import('@/pages/modules/system/log/audit/index.vue'),
          meta: {
            title: '操作日志',
            icon: 'layers',
            sort: 0,
            hidden: false,
          },
        },
      ],
    },
  ],
}
