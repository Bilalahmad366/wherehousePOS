import { defineStore } from 'pinia'
export const useAppStore = defineStore('app', {
  state: () => ({
    mainLayout: 'app',
    isAuthenticated: localStorage.getItem('token') !== null,
  }),

  actions: {
    setIsAuthenticated(payload) {
      this.isAuthenticated = payload
    },
    setMainLayout(payload) {
      this.mainLayout = payload //app , auth
    },
  },
  getters: {},
})
