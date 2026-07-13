<template>
  <div class="login-page bg-body-secondary">
    <RouterView />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  document.body.classList.add('login-page', 'bg-body-secondary');
});

onUnmounted(() => {
  document.body.classList.remove('login-page', 'bg-body-secondary');
});
</script>