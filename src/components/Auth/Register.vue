<template>
  <div class="register-box">
    <div class="register-logo">
      <a href="#"><b>Mini</b>Task</a>
    </div>

    <div class="card">
      <div class="card-body register-card-body">
        <p class="login-box-msg">Register a new membership</p>

        <form @submit.prevent="handleRegister">
          <div class="input-group mb-3">
            <input type="text" class="form-control" placeholder="Full name" v-model="form.name" required>
            <div class="input-group-text"><span class="bi bi-person"></span></div>
          </div>
          <div class="input-group mb-3">
            <input type="email" class="form-control" placeholder="Email" v-model="form.email" required>
            <div class="input-group-text"><span class="bi bi-envelope"></span></div>
          </div>
          <div class="input-group mb-3">
            <input type="password" class="form-control" placeholder="Password" v-model="form.password" required>
            <div class="input-group-text"><span class="bi bi-lock-fill"></span></div>
          </div>
          <div class="input-group mb-3">
            <input type="password" class="form-control" placeholder="Retype password" v-model="form.password_confirmation" required>
            <div class="input-group-text"><span class="bi bi-lock-fill"></span></div>
          </div>
          <div class="row">
            <div class="col-12">
              <button type="submit" class="btn btn-primary w-100" :disabled="loading">
                {{ loading ? 'Registering...' : 'Register' }}
              </button>
            </div>
          </div>
        </form>

        <p class="mb-0 mt-3 text-center">
          <RouterLink to="/login" class="text-center">I already have a membership</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { UserRegister } from '../../lib/api/AuthApi'
import { alertSuccess, alertError } from '../../lib/api/alert'

const router = useRouter()
const loading = ref(false)

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})

const handleRegister = async () => {
  if (form.password !== form.password_confirmation) {
    alertError("Passwords do not match")
    return
  }

  loading.value = true
  try {
    const res = await UserRegister(form)
    const data = await res.json()

    if (res.ok) {
      alertSuccess("Registration successful. Please login.")
      router.push('/login')
    } else {
      let errorMsg = data.message || "Registration failed"
      if (data.errors) {
        errorMsg = Object.values(data.errors).flat().join('\n')
      }
      alertError(errorMsg)
    }
  } catch (error) {
    alertError("Failed to connect to server")
  } finally {
    loading.value = false
  }
}
</script>