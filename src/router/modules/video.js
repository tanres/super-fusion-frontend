import Layout from '@/layout/index.vue'

export default {
  path: '/video',
  name: 'Video',
  component: Layout,
  meta: {
    title: '视频管理',
    icon: 'video-camera-1-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '/video/list',
      name: 'VideoList',
      component: () => import('@/pages/modules/video/list/index.vue'),
      meta: {
        title: '视频列表',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/video/group',
      name: 'VideoGroup',
      component: () => import('@/pages/modules/video/group/index.vue'),
      meta: {
        title: '视频分组',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
  ],
}
