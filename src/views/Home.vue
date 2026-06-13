<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <div class="header">
      <div class="header-left">
        <!-- 折叠菜单按钮 -->
        <el-icon class="menu-icon" @click="toggleSidebar">
          <Fold v-if="!isCollapse" />
          <Expand v-else />
        </el-icon>
        <span class="system-title">Vue3 后台管理系统</span>
      </div>
      <div class="header-right">
        <!-- 用户信息 -->
        <el-dropdown @command="handleCommand">
          <span class="user-info">
            <el-avatar :size="32" icon="User" />
            <span class="username">{{ username }}</span>
            <el-icon class="arrow-icon"><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">个人中心</el-dropdown-item>
              <el-dropdown-item command="settings">设置</el-dropdown-item>
              <el-dropdown-item divided command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>

    <!-- 主体区域 -->
    <div class="main-container">
      <!-- 左侧侧边栏 -->
      <div class="sidebar" :class="{ collapse: isCollapse }">
        <el-menu
          :default-active="activeMenu"
          class="sidebar-menu"
          :collapse="isCollapse"
          :router="true"
        >
          <el-menu-item index="/home">
            <el-icon><HomeFilled /></el-icon>
            <template #title>首页</template>
          </el-menu-item>
          <el-sub-menu index="user">
            <template #title>
              <el-icon><User /></el-icon>
              <span>用户管理</span>
            </template>
            <el-menu-item index="/home/user-list">用户列表</el-menu-item>
            <el-menu-item index="/home/user-add">新增用户</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="order">
            <template #title>
              <el-icon><Document /></el-icon>
              <span>订单管理</span>
            </template>
            <el-menu-item index="/home/order-list">订单列表</el-menu-item>
            <el-menu-item index="/home/order-detail">订单详情</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="system">
            <template #title>
              <el-icon><Setting /></el-icon>
              <span>系统设置</span>
            </template>
            <el-menu-item index="/home/system-config">配置管理</el-menu-item>
            <el-menu-item index="/home/system-log">操作日志</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </div>

      <!-- 右侧内容区域 -->
      <div class="content" :class="{ expand: isCollapse }">
        <!-- 用户资料卡片 -->
        <el-row :gutter="20" class="dashboard">
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-card class="user-card">
              <div class="user-card-header">
                <el-avatar :size="64" icon="User" class="user-avatar" />
              </div>
              <div class="user-card-body">
                <h3 class="user-name">{{ username }}</h3>
                <p class="user-role">超级管理员</p>
                <div class="user-stats">
                  <div class="stat-item">
                    <span class="stat-value">128</span>
                    <span class="stat-label">订单数</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">56</span>
                    <span class="stat-label">关注</span>
                  </div>
                  <div class="stat-item">
                    <span class="stat-value">32</span>
                    <span class="stat-label">收藏</span>
                  </div>
                </div>
              </div>
            </el-card>
          </el-col>

          <!-- 快捷统计卡片 -->
          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-card class="stat-card stat-card-blue">
              <div class="stat-card-content">
                <el-icon class="stat-icon"><Document /></el-icon>
                <div class="stat-info">
                  <p class="stat-number">1,234</p>
                  <p class="stat-desc">总订单数</p>
                </div>
              </div>
            </el-card>
          </el-col>

          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-card class="stat-card stat-card-green">
              <div class="stat-card-content">
                <el-icon class="stat-icon"><User /></el-icon>
                <div class="stat-info">
                  <p class="stat-number">5,678</p>
                  <p class="stat-desc">总用户数</p>
                </div>
              </div>
            </el-card>
          </el-col>

          <el-col :xs="24" :sm="12" :md="8" :lg="6">
            <el-card class="stat-card stat-card-orange">
              <div class="stat-card-content">
                <el-icon class="stat-icon"><Money /></el-icon>
                <div class="stat-info">
                  <p class="stat-number">¥98,765</p>
                  <p class="stat-desc">总销售额</p>
                </div>
              </div>
            </el-card>
          </el-col>
        </el-row>

        <!-- 欢迎信息 -->
        <el-card class="welcome-card">
          <template #header>
            <span>欢迎使用 Vue3 后台管理系统</span>
          </template>
          <div class="welcome-content">
            <p>当前版本：v1.0.0</p>
            <p>技术栈：Vue 3 + Vite + Element Plus + Vue Router</p>
            <p>登录时间：{{ loginTime }}</p>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Fold, Expand, HomeFilled, User, Document, Setting, ArrowDown, Money } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 获取 Vue Router 实例
const router = useRouter()

// 侧边栏折叠状态
const isCollapse = ref(false)

// 当前激活的菜单项
const activeMenu = ref('/home')

// 用户名
const username = ref('admin')

// 登录时间
const loginTime = ref('')

/**
 * 切换侧边栏折叠状态
 */
const toggleSidebar = () => {
  isCollapse.value = !isCollapse.value
}

/**
 * 处理下拉菜单命令
 * @param {string} command - 菜单项对应的命令标识
 */
const handleCommand = (command) => {
  switch (command) {
    case 'profile':
      ElMessage.info('个人中心功能开发中...')
      break
    case 'settings':
      ElMessage.info('设置功能开发中...')
      break
    case 'logout':
      // 退出登录确认
      ElMessageBox.confirm('确定要退出登录吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 清除本地存储的登录信息
        localStorage.removeItem('token')
        localStorage.removeItem('username')
        // 跳转到登录页
        router.push('/login')
        ElMessage.success('已退出登录')
      }).catch(() => {})
      break
  }
}

// 页面加载时获取用户信息和登录时间
onMounted(() => {
  // 从 localStorage 获取用户名
  const storedUsername = localStorage.getItem('username')
  if (storedUsername) {
    username.value = storedUsername
  }

  // 设置当前登录时间
  const now = new Date()
  loginTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
})
</script>

<style scoped>
/* 外层容器：全屏布局 */
.home-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

/* 顶部导航栏样式 */
.header {
  height: 60px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
}

.header-left {
  display: flex;
  align-items: center;
}

.menu-icon {
  font-size: 20px;
  cursor: pointer;
  margin-right: 15px;
  color: #606266;
}

.menu-icon:hover {
  color: #409eff;
}

.system-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 4px;
}

.user-info:hover {
  background-color: #f5f7fa;
}

.username {
  margin-left: 8px;
  font-size: 14px;
  color: #303133;
}

.arrow-icon {
  margin-left: 5px;
  font-size: 12px;
  color: #909399;
}

/* 主体区域容器 */
.main-container {
  display: flex;
  flex: 1;
  overflow: hidden;
}

/* 侧边栏样式 */
.sidebar {
  width: 200px;
  background-color: #fff;
  transition: width 0.3s;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
  overflow-y: auto;
}

.sidebar.collapse {
  width: 64px;
}

.sidebar-menu {
  border-right: none;
  height: 100%;
}

/* 右侧内容区域样式 */
.content {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  transition: margin-left 0.3s;
  margin-left: 0;
}

.content.expand {
  margin-left: 0;
}

/* 用户资料卡片样式 */
.user-card {
  margin-bottom: 20px;
}

.user-card-header {
  text-align: center;
  padding: 20px 0 10px;
}

.user-avatar {
  background-color: #409eff;
}

.user-card-body {
  text-align: center;
  padding: 10px 0 20px;
}

.user-name {
  margin: 10px 0 5px;
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.user-role {
  margin: 0;
  font-size: 14px;
  color: #909399;
}

.user-stats {
  display: flex;
  justify-content: space-around;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ebeef5;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 18px;
  font-weight: 600;
  color: #409eff;
}

.stat-label {
  font-size: 12px;
  color: #909399;
  margin-top: 5px;
}

/* 统计卡片通用样式 */
.stat-card {
  margin-bottom: 20px;
}

.stat-card-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  font-size: 48px;
  margin-right: 15px;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 24px;
  font-weight: 600;
  margin: 0;
  color: #303133;
}

.stat-desc {
  font-size: 14px;
  margin: 5px 0 0;
  color: #909399;
}

/* 不同颜色的统计卡片 */
.stat-card-blue .stat-icon {
  color: #409eff;
}

.stat-card-green .stat-icon {
  color: #67c23a;
}

.stat-card-orange .stat-icon {
  color: #e6a23c;
}

/* 欢迎卡片样式 */
.welcome-card {
  margin-bottom: 20px;
}

.welcome-content p {
  margin: 10px 0;
  color: #606266;
  font-size: 14px;
}
</style>
