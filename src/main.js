import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'

// 创建 Vue 应用实例
const app = createApp(App)

// 使用 Element Plus UI 组件库（全局引入）
app.use(ElementPlus)

// 使用 Vue Router 路由管理器
app.use(router)

// 挂载应用到 #app DOM 元素上
app.mount('#app')
