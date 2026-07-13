<script setup>
import { reactive, ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { token } from "../../lib/auth";
import {
  projectCreate,
  projectDetail,
  projectUpdate,
} from "../../lib/api/ProjectApi";
import { alertSuccess, alertError } from "../../lib/api/alert";

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => !!route.params.id);
const loading = ref(false);

const form = reactive({
  nama_project: "",
  deskripsi: "",
  deadline: "",
  status: "pending",
});

const fetchDetail = async () => {
  try {
    const res = await projectDetail(token.value, route.params.id);
    const data = await res.json();
    if (res.ok && data.data) {
      form.nama_project = data.data.nama_project;
      form.deskripsi = data.data.deskripsi || "";
      form.deadline = data.data.deadline;
      form.status = data.data.status;
    } else {
      alertError("Project not found");
      router.push("/dashboard");
    }
  } catch (error) {
    alertError(`Failed to fetch project detail: ${error.message}`);
  }
};

const handleSubmit = async () => {
  loading.value = true;
  try {
    const payload = {
      ...form,
    };

    let res;
    if (isEdit.value) {
      res = await projectUpdate(token.value, route.params.id, payload);
    } else {
      res = await projectCreate(token.value, payload);
    }

    const data = await res.json();

    if (res.ok) {
      alertSuccess(`${data.message || "Project saved successfully"}`);
      router.push("/dashboard");
    } else {
      let errorMsg = data.message || "Failed to save project";
      if (data.errors) {
        errorMsg = Object.values(data.errors).flat().join("\n");
      }
      alertError(errorMsg);
    }
  } catch (error) {
    alertError(`Gagal: ${error.message}`);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (isEdit.value) {
    fetchDetail();
  }
});
</script>

<template>
  <div class="app-content-header">
    <div class="container-fluid">
      <div class="row">
        <div class="col-sm-6">
          <h3 class="mb-0">{{ isEdit ? "Edit" : "Add" }} Project</h3>
        </div>
        <div class="col-sm-6">
          <RouterLink to="/dashboard" class="btn btn-secondary float-sm-end"
            >Back</RouterLink
          >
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
                  <label class="form-label">Project Name</label>
                  <input
                    type="text"
                    class="form-control"
                    v-model="form.nama_project"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">Description</label>
                  <textarea
                    class="form-control"
                    rows="3"
                    v-model="form.deskripsi"
                  ></textarea>
                </div>
                <div class="mb-3">
                  <label class="form-label">Deadline</label>
                  <input
                    type="datetime-local"
                    class="form-control"
                    v-model="form.deadline"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label">Status</label>
                  <select class="form-select" v-model="form.status">
                    <option value="pending">Pending</option>
                    <option value="on_progress">On Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              </div>
              <div class="card-footer">
                <button
                  type="submit"
                  class="btn btn-primary"
                  :disabled="loading"
                >
                  {{ loading ? "Saving..." : "Save" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
