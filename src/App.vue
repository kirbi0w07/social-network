<script setup lang="ts">
import { onMounted } from 'vue';
import NotifyAlert from './components/NotifyAlert.vue';
import LoadingAnimation from './components/ui/LoadingAnimation.vue';
import { useAuthStore } from './stores/auth';

const authStore = useAuthStore();

onMounted(() => {
  authStore.getUser();
});
</script>

<template>
  <LoadingAnimation />
  <NotifyAlert />
  <RouterView />
</template>

<style scoped></style>
