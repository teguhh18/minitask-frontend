<template>
  <div class="login-box">
    <div class="login-logo">
      <a href="#"><b>Mini</b>Task</a>
    </div>
    <div class="card">
      <div class="card-body login-card-body">
        <p class="login-box-msg">Sign in to start your session</p>

        <form @submit.prevent="handleLogin">
          <div class="input-group mb-3">
            <input type="email" class="form-control" placeholder="Email" v-model="form.email" required>
            <div class="input-group-text"><span class="bi bi-envelope"></span></div>
          </div>
          <div class="input-group mb-3">
            <input type="password" class="form-control" placeholder="Password" v-model="form.password" required>
            <div class="input-group-text"><span class="bi bi-lock-fill"></span></div>
          </div>
          <div class="row">
            <div class="col-12">
              <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                {{ loading ? 'Signing in...' : 'Sign In' }}
              </button>
            </div>
          </div>
        </form>

        <p class="mb-0 mt-3 text-center">
          <RouterLink to="/register" class="text-center">Register a new membership</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { UserLogin } from '../../lib/api/AuthApi'
import { setAuth } from '../../lib/auth'
import { alertSuccess, alertError } from '../../lib/api/alert'

const router = useRouter()

const form = reactive({
  email: '',
  password: ''
})
const loading = ref(false)

const handleLogin = async () => {
  loading.value = true
  try {
    const res = await UserLogin(form)
    const data = await res.json()

    if (res.ok && data.success) {
      setAuth({
        token: data.data.token,
        user: data.data.user || data.data
      })
      alertSuccess("Login successful")
      router.push('/dashboard')
    } else {
      alertError(data.message || "Login failed")
    }
  } catch (error) {
    alertError("Failed to connect to server")
  } finally {
    loading.value = false
  }
}
</script>