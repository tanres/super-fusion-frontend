import Layout from '@/layout/index.vue'

export default {
  path: '/message',
  name: 'Message',
  component: Layout,
  meta: {
    title: '消息管理',
    icon: 'chat-message-filled',
    sort: 0,
    hidden: false,
  },
  children: [
    {
      path: '/message/history',
      name: 'MessageHistory',
      component: () => import('@/pages/modules/message/history/index.vue'),
      meta: {
        title: '历史消息',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/message/channel',
      name: 'MessageChannel',
      component: () => import('@/pages/modules/message/channel/index.vue'),
      meta: {
        title: '消息渠道',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/message/template',
      name: 'MessageTemplate',
      component: () => import('@/pages/modules/message/template/index.vue'),
      meta: {
        title: '消息模板',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
    {
      path: '/message/sms',
      name: 'MessageSms',
      component: () => import('@/pages/modules/message/sms/index.vue'),
      meta: {
        title: '短信配置',
        icon: 'layers',
        sort: 0,
        hidden: false,
      },
    },
  ],
}
