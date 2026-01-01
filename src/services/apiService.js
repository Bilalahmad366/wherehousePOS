import apiClient from './apiClient'
import { ref } from 'vue'

export function useApi() {
  const loading = ref(false)
  const error = ref(null)
  const baseUrl = import.meta.env.VITE_API_URL

  const request = async (url, method, data = null, config = {}) => {
    loading.value = true
    error.value = null

    try {
      // Build the Axios config object.
      const axiosConfig = {
        url: `${baseUrl}${url}`,
        method,
        ...config,
      }

      // Only add the data property if data is not null.
      if (data !== null) {
        axiosConfig.data = data
      }

      const response = await apiClient(axiosConfig)
      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Request failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  return { request, loading, error }
}
