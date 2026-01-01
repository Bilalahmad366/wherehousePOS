import axios from 'axios'
import { getLocalStorage, removeLocalStorage } from './localStorage'
import router from '@/router'

const local = getLocalStorage()

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
    Authorization: local.token ? `Bearer ${local.token}` : '',
  },
})

apiClient.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => Promise.reject(error),
)
apiClient.interceptors.request.use(
  (config) => {
    const local = getLocalStorage()
    if (local.token) {
      config.headers.Authorization = `Bearer ${local.token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response.status === 401) {
      removeLocalStorage()
      router.push('/')
    }
    return Promise.reject(error)
  },
)

export default apiClient
