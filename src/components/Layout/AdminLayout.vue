<template>
  <div class="app-wrapper">
    <!-- Header -->
    <nav class="app-header navbar navbar-expand bg-body">
      <div class="container-fluid">
        <ul class="navbar-nav">
          <li class="nav-item">
            <a
              class="nav-link"
              data-lte-toggle="sidebar"
              href="#"
              role="button"
            >
              <i class="bi bi-list"></i>
            </a>
          </li>
        </ul>
        <ul class="navbar-nav ms-auto">
          <li class="nav-item d-flex align-items-center me-3" v-if="user">
            <span class="navbar-text">
              {{ user.name }}
              <span class="badge text-bg-secondary">{{ user.role }}</span>
            </span>
          </li>
          <li class="nav-item">
            <a href="#" class="nav-link" @click.prevent="doLogout">Logout</a>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Sidebar -->
    <aside class="app-sidebar bg-body-secondary shadow" data-bs-theme="dark">
      <div class="sidebar-brand">
        <RouterLink to="/dashboard" class="brand-link">
          <span class="brand-text fw-light">Mini Task</span>
        </RouterLink>
      </div>
      <div class="sidebar-wrapper">
        <nav class="mt-2">
          <ul
            class="nav sidebar-menu flex-column"
            data-lte-toggle="treeview"
            role="menu"
            data-accordion="false"
          >
            <li class="nav-item">
              <RouterLink
                to="/dashboard"
                class="nav-link"
                active-class="active"
              >
                <i class="nav-icon bi bi-speedometer"></i>
                <p>Projects</p>
              </RouterLink>
            </li>
          </ul>
        </nav>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="app-main">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="app-footer">
      <strong>Copyright &copy; 2026 Mini Task Management.</strong> All rights
      reserved.
    </footer>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { UserLogout } from "../../lib/api/AuthApi";
import { clearAuth, token, user } from "../../lib/auth";
import { alertSuccess } from "../../lib/api/alert";

const router = useRouter();

onMounted(() => {
  document.body.classList.add(
    "layout-fixed",
    "sidebar-expand-lg",
    "bg-body-tertiary",
  );
  if (!token.value) {
    router.push("/login");
  }
});

onUnmounted(() => {
  document.body.classList.remove(
    "layout-fixed",
    "sidebar-expand-lg",
    "bg-body-tertiary",
  );
});

const doLogout = async () => {
  try {
    if (token.value) {
      await UserLogout(token.value);
    }
  } catch (err) {
    console.error(err);
  } finally {
    clearAuth();
    alertSuccess("Logged out successfully");
    router.push("/login");
  }
};
</script>
