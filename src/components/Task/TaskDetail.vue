<template>
  <div class="app-content-header">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-6"><h3 class="mb-0">Task Detail</h3></div>
        <div class="col-sm-6">
          <RouterLink :to="`/dashboard/project/${projectId}/tasks`" class="btn btn-secondary float-sm-end">Back</RouterLink>
        </div>
      </div>
    </div>
  </div>

  <div class="app-content">
    <div class="container-fluid">
      <div class="card card-primary card-outline" v-if="task">
        <div class="card-header">
          <h3 class="card-title">{{ task.judul_task }}</h3>
        </div>
        <div class="card-body">
          <dl class="row mb-0">
            <dt class="col-sm-3">Project</dt>
            <dd class="col-sm-9">{{ task.project?.nama_project || '-' }}</dd>

            <dt class="col-sm-3">Assigned To</dt>
            <dd class="col-sm-9">{{ task.user?.name || '-' }}</dd>

            <dt class="col-sm-3">Status</dt>
            <dd class="col-sm-9">
              <span class="badge" :class="statusBadge(task.status)">{{ task.status }}</span>
            </dd>

            <dt class="col-sm-3">Description</dt>
            <dd class="col-sm-9">{{ task.deskripsi_task || '-' }}</dd>
          </dl>
        </div>
        <div class="card-footer" v-if="canManageTask">
          <RouterLink :to="`/dashboard/project/${projectId}/tasks/${task.id}/edit`" class="btn btn-warning me-2">
            <i class="bi bi-pencil"></i> Edit
          </RouterLink>
          <button class="btn btn-danger" @click="handleDelete">
            <i class="bi bi-trash"></i> Delete
          </button>
        </div>
      </div>
      <div v-else class="text-center py-4">Loading...</div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { token, user } from '../../lib/auth'
import { taskDelete, taskDetail } from '../../lib/api/TaskApi'
import { alertConfirm, alertError, alertSuccess } from '../../lib/api/alert'

const route = useRoute()
const router = useRouter()
const task = ref(null)

const projectId = route.params.projectId
const taskId = route.params.id
const canManageTask = computed(() => user.value?.id === task.value?.assigned_to)

const statusBadge = (status) => {
  switch(status) {
    case 'todo': return 'text-bg-secondary'
    case 'progress': return 'text-bg-primary'
    case 'done': return 'text-bg-success'
    default: return 'text-bg-light'
  }
}

const fetchDetail = async () => {
  try {
    const res = await taskDetail(token.value, taskId)
    const data = await res.json()
    if (res.ok && data.data) {
      task.value = Array.isArray(data.data) ? data.data[0] : data.data
    } else {
      alertError(data.message || 'Task not found')
      router.push(`/dashboard/project/${projectId}/tasks`)
    }
  } catch (error) {
    alertError('Failed to fetch task detail')
  }
}

const handleDelete = async () => {
  const confirmed = await alertConfirm('Are you sure you want to delete this task?')
  if (!confirmed) return

  try {
    const res = await taskDelete(token.value, taskId)
    if (res.ok) {
      alertSuccess('Task deleted')
      router.push(`/dashboard/project/${projectId}/tasks`)
    } else {
      const data = await res.json()
      alertError(data.message || 'Failed to delete task')
    }
  } catch (error) {
    alertError('Server error')
  }
}

onMounted(fetchDetail)
</script>