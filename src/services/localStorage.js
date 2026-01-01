import { useAppStore } from '@/store'
const store = useAppStore()

export const setLocalStorage = (data) => {
  localStorage.setItem('token', data?.token)
  localStorage.setItem('user', JSON.stringify(data?.user))
  store.setIsAuthenticated(true)
}

export const removeLocalStorage = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  store.setIsAuthenticated(false)
}

export const getLocalStorage = () => {
  const user = localStorage.getItem('user')

  return {
    token: localStorage.getItem('token'),
    user: user ? JSON.parse(user) : null,
  }
}
