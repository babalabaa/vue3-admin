import { createRouter, createWebHistory } from 'vue-router'

// 路由配置表
const routes = [
  {
    path: '/',
    redirect: '/login'  // 根路径重定向到登录页
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  }
]

// 创建 Vue Router 实例
const router = createRouter({
  // 使用 HTML5 历史模式（URL 中不带 #）
  history: createWebHistory(),
  routes
})

// 路由前置守卫：每次路由跳转前执行
router.beforeEach((to, from, next) => {
  // 设置页面标题
  if (to.meta.title) {
    document.title = `${to.meta.title} - Vue3管理系统`
  }
  next()
})

export default router
