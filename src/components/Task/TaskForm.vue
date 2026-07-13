<template>
  <div class="app-content-header">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-6"><h3 class="mb-0">{{ isEdit ? 'Edit' : 'Add' }} Task</h3></div>
        <div class="col-sm-6">
          <RouterLink :to="`/dashboard/project/${projectId}/tasks`" class="btn btn-secondary float-sm-end">Back</RouterLink>
        </div>
      </div>
    </div>
  </div>

  <div class="app-content">
    <div class="container-fluid">
      <div class="row">
        <div class="col-md-6">
          <div class="card card-primary card-outline mb-4">
            <form @submit.prevent="handleSubmit">
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Task Title</label>
                  <input type="text" class="form-control" v-model="form.judul_task" required>
                </div>
                <div class="mb-3">
                  <label class="form-label">Description</label>
                  <textarea class="form-control" rows="3" v-model="form.deskripsi_task"></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">Status</label>
                  <select class="form-select" v-model="form.status">
                    <option value="todo">To Do</option>
                    <option value="progress">Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
              <div class="card-footer">
                <button type="submit" class="btn btn-primary" :disabled="loading">
                  {{ loading ? 'Saving...' : 'Save' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalStorage } from '@vueuse/core'
import { taskCreate, taskDetail, taskUpdate } from '../../lib/api/TaskApi'
import { alertSuccess, alertError } from '../../lib/api/alert'

const route = useRoute()
const router = useRouter()
const token = useLocalStorage('token', '')

const projectId = route.params.projectId
const taskId = route.params.id
const isEdit = computed(() => !!taskId)
const loading = ref(false)

const form = reactive({
  judul_task: '',
  deskripsi_task: '',
  status: 'todo'
})

const fetchDetail = async () => {
  try {
    const res = await taskDetail(token.value, taskId)
    const data = await res.json()
    if (res.ok && data.data) {
      form.judul_task = data.data.judul_task
      form.deskripsi_task = data.data.deskripsi_task || ''
      form.status = data.data.status
    } else {
      alertError("Task not found")
      router.push(`/dashboard/project/${projectId}/tasks`)
    }
  } catch (error) {
    alertError("Failed to fetch task detail")
  }
}

const handleSubmit = async () => {
  loading.value = true
  try {
    let res
    if (isEdit.value) {
      res = await taskUpdate(token.value, taskId, form)
    } else {
      res = await taskCreate(token.value, projectId, form)
    }

    const data = await res.json()

    if (res.ok) {
      alertSuccess(`${data.message || "Task saved successfully"}`)
      router.push(`/dashboard/project/${projectId}/tasks`)
    } else {
      let errorMsg = data.message || "Failed to save task"
      if (data.errors) {
        errorMsg = Object.values(data.errors).flat().join('\n')
      }
      alertError(errorMsg)
    }
  } catch (error) {
    alertError(`Gagal: ${error.message}`)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (isEdit.value) {
    fetchDetail()
  }
})
</script>