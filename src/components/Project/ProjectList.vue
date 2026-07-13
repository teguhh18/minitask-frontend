<script setup>
import { computed, ref, onMounted } from "vue";
import { token, user } from "../../lib/auth";
import { projectList, projectDelete } from "../../lib/api/ProjectApi";
import { alertError, alertConfirm, alertSuccess } from "../../lib/api/alert";

const projects = ref([]);
const loading = ref(true);
const isDeveloper = computed(() => user.value?.role === "developer");

const fetchProjects = async () => {
  loading.value = true;
  try {
    const res = await projectList(token.value);
    const data = await res.json();
    if (res.ok && data.data) {
      projects.value = data.data;
    }
  } catch (error) {
    alertError("Failed to fetch projects");
  } finally {
    loading.value = false;
  }
};

const statusBadge = (status) => {
  switch (status) {
    case "pending":
      return "text-bg-warning";
    case "on_progress":
      return "text-bg-primary";
    case "done":
      return "text-bg-success";
    default:
      return "text-bg-secondary";
  }
};

const handleDelete = async (id) => {
  const confirmed = await alertConfirm(
    "Are you sure you want to delete this project?",
  );
  if (!confirmed) return;

  try {
    const res = await projectDelete(token.value, id);
    if (res.ok) {
      alertSuccess("Project deleted");
      fetchProjects();
    } else {
      const data = await res.json();
      alertError(data.message || "Failed to delete project");
    }
  } catch (error) {
    alertError("Server error");
  }
};

onMounted(() => {
  fetchProjects();
});
</script>

<template>
  <div class="app-content-header">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-6"><h3 class="mb-0">Projects</h3></div>
        <div class="col-sm-6">
          <RouterLink
            v-if="!isDeveloper"
            to="/dashboard/project/create"
            class="btn btn-primary float-sm-end"
          >
            <i class="bi bi-plus-lg"></i> Add Project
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
                    <th>Name</th>
                    <th>Description</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th style="width: 250px">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-if="loading">
                    <td colspan="6" class="text-center">Loading...</td>
                  </tr>
                  <tr v-else-if="projects.length === 0">
                    <td colspan="6" class="text-center">No projects found.</td>
                  </tr>
                  <tr
                    v-else
                    v-for="(project, index) in projects"
                    :key="project.id"
                  >
                    <td>{{ index + 1 }}</td>
                    <td>{{ project.nama_project }}</td>
                    <td>{{ project.deskripsi }}</td>
                    <td>{{ project.deadline }}</td>
                    <td>
                      <span class="badge" :class="statusBadge(project.status)">
                        {{ project.status }}
                      </span>
                    </td>
                    <td>
                      <RouterLink
                        :to="`/dashboard/project/${project.id}/tasks`"
                        class="btn btn-sm btn-info me-1"
                      >
                        <i class="bi bi-list-task"></i> Tasks
                      </RouterLink>
                      <RouterLink
                        v-if="!isDeveloper"
                        :to="`/dashboard/project/${project.id}/edit`"
                        class="btn btn-sm btn-warning me-1"
                      >
                        <i class="bi bi-pencil"></i>
                      </RouterLink>
                      <button
                        v-if="!isDeveloper"
                        class="btn btn-sm btn-danger"
                        @click="handleDelete(project.id)"
                      >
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
