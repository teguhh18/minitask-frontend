<template>
  <div class="app-content-header">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-6">
          <h3 class="mb-0">Tasks {{ projectName ? `- ${projectName}` : '' }}</h3>
        </div>
        <div class="col-sm-6">
          <RouterLink :to="`/dashboard/project/${projectId}/tasks/create`" class="btn btn-primary float-sm-end me-2">
            <i class="bi bi-plus-lg"></i> Add Task
          </RouterLink>
          <RouterLink to="/dashboard" class="btn btn-secondary float-sm-end me-2">
            Back to Projects
          </RouterLink>
        </div>
      </div>
    </div>
  </div>

  <div class="app-content">
    <div class="container-fluid">
      <div class="row">
        <div class="col-12">
          <div class="card mb-4">
            <div class="card-body p-0">
              <table class="table table-striped">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Project</th>
                    <th>Title</th>
                    <th>Description</th>
                    <th>Assigned To</th>
                    <th>Status</th>
                    <th style="width: 200px">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="loading">
                    <td colspan="6" class="text-center">Loading...</td>
                  </tr>
                  <tr v-else-if="tasks.length === 0">
                    <td colspan="5" class="text-center">No tasks found.</td>
                  </tr>
                  <tr v-else v-for="(task, index) in tasks" :key="task.id">
                    <td>{{ index + 1 }}</td>
                    <td>{{ task.project?.nama_project || '-' }}</td>
                    <td>{{ task.judul_task }}</td>
                    <td>{{ task.deskripsi_task }}</td>
                    <td>{{ task.user?.name || '-' }}</td>
                    <td>
                      <span class="badge" :class="statusBadge(task.status)">
                        {{ task.status }}
                      </span>
                    </td>
                    <td>
                      <RouterLink :to="`/dashboard/project/${projectId}/tasks/${task.id}`" class="btn btn-sm btn-info me-1">
                        <i class="bi bi-eye"></i>
                      </RouterLink>
                      <RouterLink v-if="canManageTask(task)" :to="`/dashboard/project/${projectId}/tasks/${task.id}/edit`" class="btn btn-sm btn-warning me-1">
                        <i class="bi bi-pencil"></i>
                      </RouterLink>
                      <button v-if="canManageTask(task)" class="btn btn-sm btn-danger" @click="handleDelete(task.id)">
                        <i class="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { token, user } from '../../lib/auth'
import { taskListByProject, taskDelete } from '../../lib/api/TaskApi'
import { alertError, alertConfirm, alertSuccess } from '../../lib/api/alert'

const route = useRoute()
const tasks = ref([])
const loading = ref(true)

const projectId = route.params.projectId
const projectName = computed(() => tasks.value[0]?.project?.nama_project || '')
const canManageTask = (task) => user.value?.id === task.assigned_to

const fetchTasks = async () => {
  loading.value = true
  try {
    const res = await taskListByProject(token.value, projectId)
    const data = await res.json()
    if (res.ok && data.data) {
      tasks.value = data.data
    } else {
      tasks.value = [] // some APIs return 404 or empty if no tasks
    }
  } catch (error) {
    alertError("Failed to fetch tasks")
  } finally {
    loading.value = false
  }
}

const statusBadge = (status) => {
  switch(status) {
    case 'todo': return 'text-bg-secondary'
    case 'progress': return 'text-bg-primary'
    case 'done': return 'text-bg-success'
    default: return 'text-bg-light'
  }
}

const handleDelete = async (id) => {
  const confirmed = await alertConfirm("Are you sure you want to delete this task?")
  if (!confirmed) return

  try {
    const res = await taskDelete(token.value, id)
    if (res.ok) {
      alertSuccess("Task deleted")
      fetchTasks()
    } else {
      const data = await res.json()
      alertError(data.message || "Failed to delete task")
    }
  } catch (error) {
    alertError("Server error")
  }
}

onMounted(() => {
  fetchTasks()
})
</script>