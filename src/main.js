import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { loadUserOnce, token } from './lib/auth'

// Layouts
import AuthLayout from './components/Layout/AuthLayout.vue'
import AdminLayout from './components/Layout/AdminLayout.vue'

// Auth Pages
import Login from './components/Auth/Login.vue'
import Register from './components/Auth/Register.vue'

// Project Pages
import ProjectList from './components/Project/ProjectList.vue'
import ProjectForm from './components/Project/ProjectForm.vue'

// Task Pages
import TaskList from './components/Task/TaskList.vue'
import TaskDetail from './components/Task/TaskDetail.vue'
import TaskForm from './components/Task/TaskForm.vue'

const routes = [
  { path: '/', redirect: '/dashboard' },
  {
    path: '/',
    component: AuthLayout,
    children: [
      { path: 'login', component: Login, name: 'login' },
      { path: 'register', component: Register, name: 'register' }
    ]
  },
  {
    path: '/dashboard',
    component: AdminLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', component: ProjectList, name: 'dashboard' },
      { path: 'project/create', component: ProjectForm, name: 'project.create' },
      { path: 'project/:id/edit', component: ProjectForm, name: 'project.edit' },
      { path: 'project/:projectId/tasks', component: TaskList, name: 'task.list' },
      { path: 'project/:projectId/tasks/create', component: TaskForm, name: 'task.create' },
      { path: 'project/:projectId/tasks/:id', component: TaskDetail, name: 'task.detail' },
      { path: 'project/:projectId/tasks/:id/edit', component: TaskForm, name: 'task.edit' }
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach(async (to) => {
  if (!to.matched.some((route) => route.meta.requiresAuth)) return true

  if (!token.value) return '/login'

  const profile = await loadUserOnce()
  return profile ? true : '/login'
})

const app = createApp(App)
app.use(router)
app.mount('#app')