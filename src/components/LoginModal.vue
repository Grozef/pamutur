<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  try {
    await auth.login(email.value, password.value)
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-overlay">
    <div class="login-box">
      <h2>Connexion PMU</h2>
      <form @submit.prevent="submit">
        <input type="email" v-model="email" placeholder="Email" required autocomplete="email" :disabled="loading" />
        <input type="password" v-model="password" placeholder="Mot de passe" required autocomplete="current-password" :disabled="loading" />
        <div v-if="error" class="error">{{ error }}</div>
        <button type="submit" :disabled="loading">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.login-box {
  background: white;
  padding: 32px;
  border-radius: 8px;
  width: 360px;
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
}
h2 {
  margin: 0 0 24px;
  text-align: center;
  color: #1565C0;
}
input {
  display: block;
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 14px;
}
input:focus {
  outline: none;
  border-color: #2196F3;
}
button {
  width: 100%;
  padding: 12px;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 4px;
}
button:hover:not(:disabled) {
  background: #1976D2;
}
button:disabled {
  background: #90CAF9;
  cursor: not-allowed;
}
.error {
  color: #c62828;
  margin-bottom: 12px;
  font-size: 14px;
  background: #FFEBEE;
  padding: 8px 12px;
  border-radius: 4px;
}
</style>
