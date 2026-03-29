import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('pmu_token') || null)
  const isAuthenticated = computed(() => !!token.value)

  async function login(email, password) {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      throw new Error(data.errors?.email?.[0] || data.message || 'Identifiants invalides')
    }
    const data = await response.json()
    token.value = data.token
    localStorage.setItem('pmu_token', data.token)
  }

  async function logout() {
    if (token.value) {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token.value}` }
      }).catch(() => {})
    }
    token.value = null
    localStorage.removeItem('pmu_token')
  }

  return { token, isAuthenticated, login, logout }
})
