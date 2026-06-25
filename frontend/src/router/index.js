import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/FrontLayout.vue'),
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/front/Home.vue'),
        meta: { title: '首页' }
      },
      {
        path: 'category/:id',
        name: 'Category',
        component: () => import('@/views/front/Category.vue'),
        meta: { title: '软件分类' }
      },
      {
        path: 'software/:id',
        name: 'SoftwareDetail',
        component: () => import('@/views/front/SoftwareDetail.vue'),
        meta: { title: '软件详情' }
      },
      {
        path: 'search',
        name: 'Search',
        component: () => import('@/views/front/Search.vue'),
        meta: { title: '搜索' }
      },
      {
        path: 'rank',
        name: 'Rank',
        component: () => import('@/views/front/Rank.vue'),
        meta: { title: '排行榜' }
      },
      {
        path: 'submit',
        name: 'Submit',
        component: () => import('@/views/front/Submit.vue'),
        meta: { title: '投稿', requiresAuth: true }
      }
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/front/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/front/Register.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/user',
    component: () => import('@/layouts/FrontLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/front/Profile.vue'),
        meta: { title: '个人中心' }
      }
    ]
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      {
        path: '',
        name: 'AdminDashboard',
        component: () => import('@/views/admin/Dashboard.vue'),
        meta: { title: '仪表盘' }
      },
      {
        path: 'software',
        name: 'AdminSoftware',
        component: () => import('@/views/admin/SoftwareList.vue'),
        meta: { title: '软件管理' }
      },
      {
        path: 'software/new',
        name: 'AdminSoftwareNew',
        component: () => import('@/views/admin/SoftwareEdit.vue'),
        meta: { title: '新增软件' }
      },
      {
        path: 'software/:id/edit',
        name: 'AdminSoftwareEdit',
        component: () => import('@/views/admin/SoftwareEdit.vue'),
        meta: { title: '编辑软件' }
      },
      {
        path: 'category',
        name: 'AdminCategory',
        component: () => import('@/views/admin/Category.vue'),
        meta: { title: '分类管理' }
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('@/views/admin/Users.vue'),
        meta: { title: '用户管理' }
      },
      {
        path: 'submissions',
        name: 'AdminSubmissions',
        component: () => import('@/views/admin/Submissions.vue'),
        meta: { title: '投稿审核' }
      },
      {
        path: 'comments',
        name: 'AdminComments',
        component: () => import('@/views/admin/Comments.vue'),
        meta: { title: '评论管理' }
      },
      {
        path: 'ads',
        name: 'AdminAds',
        component: () => import('@/views/admin/Ads.vue'),
        meta: { title: '广告管理' }
      },
      {
        path: 'settings',
        name: 'AdminSettings',
        component: () => import('@/views/admin/Settings.vue'),
        meta: { title: '系统设置' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/front/NotFound.vue'),
    meta: { title: '页面未找到' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const title = to.meta.title
  if (title) {
    document.title = `${title} - SoftHub 软件资源站`
  }
  
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (to.meta.requiresAdmin && !userStore.isAdmin) {
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
