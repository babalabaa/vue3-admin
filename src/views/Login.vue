<template>
  <div class="login-container">
    <!-- 登录表单卡片 -->
    <el-card class="login-card">
      <template #header>
        <h2 class="login-title">Vue3 后台管理系统</h2>
      </template>

      <!-- 登录表单 -->
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        status-icon
      >
        <!-- 账号输入框 -->
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入账号"
            prefix-icon="User"
            size="large"
            clearable
          />
        </el-form-item>

        <!-- 密码输入框 -->
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            size="large"
            show-password
            clearable
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <!-- 登录按钮 -->
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            class="login-button"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 提示信息 -->
      <div class="login-tips">
        <p>默认账号：admin / 密码：123456</p>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

// 获取 Vue Router 实例
const router = useRouter()

// 登录表单引用
const loginFormRef = ref(null)

// 加载状态
const loading = ref(false)

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
})

// 表单校验规则
const loginRules = {
  username: [
    { required: true, message: '请输入账号', trigger: 'blur' },
    { min: 3, max: 20, message: '账号长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

/**
 * 处理登录提交
 * 使用模拟网络请求，1秒后跳转首页
 */
const handleLogin = async () => {
  // 表单校验
  if (!loginFormRef.value) return

  await loginFormRef.value.validate((valid) => {
    if (valid) {
      // 显示加载状态
      loading.value = true

      // 模拟登录请求
      console.log('开始登录请求...', {
        username: loginForm.username,
        password: loginForm.password
      })

      // 使用 setTimeout 模拟 1 秒的网络请求延迟
      setTimeout(() => {
        // 登录成功
        console.log('登录成功！')

        // 存储模拟的 token 到 localStorage
        localStorage.setItem('token', 'mock-token-12345')
        localStorage.setItem('username', loginForm.username)

        // 成功后跳转到首页
        router.push('/home')

        // 关闭加载状态
        loading.value = false

        ElMessage.success('登录成功！')
      }, 1000)
    }
  })
}
</script>

<style scoped>
/* 登录容器样式：居中显示 */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 登录卡片样式 */
.login-card {
  width: 400px;
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

/* 标题样式 */
.login-title {
  text-align: center;
  color: #333;
  font-size: 24px;
  font-weight: 600;
  margin: 0;
}

/* 表单样式 */
.login-form {
  padding: 20px 0;
}

/* 登录按钮样式：宽度100% */
.login-button {
  width: 100%;
}

/* 提示信息样式 */
.login-tips {
  text-align: center;
  color: #999;
  font-size: 12px;
  margin-top: 10px;
}

.login-tips p {
  margin: 0;
}
</style>
