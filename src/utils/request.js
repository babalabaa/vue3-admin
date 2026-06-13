import axios from 'axios'
import { ElMessage } from 'element-plus'

// 创建 axios 实例，配置基础参数
const request = axios.create({
  // API 基础地址，根据实际项目修改
  baseURL: '/api',
  // 请求超时时间（毫秒）
  timeout: 10000,
  // 请求头配置
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器：在请求发送之前进行处理
request.interceptors.request.use(
  (config) => {
    // 示例：添加 token 到请求头
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    // 请求错误处理
    console.error('请求错误:', error)
    return Promise.reject(error)
  }
)

// 响应拦截器：在接收到响应数据之后进行处理
request.interceptors.response.use(
  (response) => {
    // 判断响应状态码
    const { code, message, data } = response.data

    // 如果响应状态码为 200 或 0，表示成功
    if (code === 200 || code === 0) {
      return data
    }

    // 其他情况视为业务错误
    ElMessage.error(message || '请求失败')
    return Promise.reject(new Error(message || '请求失败'))
  },
  (error) => {
    // HTTP 错误处理
    if (error.response) {
      const { status } = error.response

      // 根据不同的 HTTP 状态码进行错误提示
      switch (status) {
        case 401:
          ElMessage.error('未授权，请重新登录')
          // 可以在这里添加跳转到登录页的逻辑
          break
        case 403:
          ElMessage.error('拒绝访问')
          break
        case 404:
          ElMessage.error('请求的资源不存在')
          break
        case 500:
          ElMessage.error('服务器内部错误')
          break
        default:
          ElMessage.error(`请求失败: ${status}`)
      }
    } else {
      // 网络错误或请求被取消
      ElMessage.error('网络连接异常，请检查网络')
    }

    return Promise.reject(error)
  }
)

// 导出封装好的 request 实例
export default request
