<template>
  <div class="
      layout
      flex
      flex-col
      h-screen
      min-h-0
      w-full
      xl:w-[90%]
      lg:w-3/4
      xl:max-w-[1400px]
      mx-auto
    ">

    <!-- NAVBAR SUPERIOR -->
    <NavbarHome @toggle-sidebar="showSidebar = !showSidebar" />

    <!-- SIDEBAR + CONTENIDO -->
    <main class="flex flex-1 min-h-0">

      <!-- SIDEBAR -->
      <SidebarHome v-if="shouldShowSidebar" @close="showSidebar = false" />

      <!-- CONTENIDO DE LAS RUTAS -->
      <section class="flex-1 min-w-0 overflow-y-auto">
        <RouterView />
      </section>

    </main>

    <!-- NAVBAR INFERIOR MOBILE -->
    <NavbarMain />

  </div>

  <RealtimeNotification />
  <AlertNotification />
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'

import NavbarHome from '@/components/layout/NavbarHome.vue'
import NavbarMain from '@/components/layout/NavbarMain.vue'
import SidebarHome from '@/components/layout/SidebarHome.vue'

import RealtimeNotification from '@/components/RealtimeNotification.vue'
import AlertNotification from '@/components/AlertNotification.vue'

import { useNotificationStore } from '@/stores/notifications'
import { listenForNotifications } from '@/services/Realtime'

import { useWindowSize } from '@/components/composables/useWindowSize'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'

const { user } = storeToRefs(useAuthStore())

const { windowWidth } = useWindowSize()

const showSidebar = ref(false)

const notificationStore = useNotificationStore()

onMounted(() => {
  notificationStore.getNotifications()
  listenForNotifications()
})

const isTabletOrDesktop = computed(() => windowWidth.value >= 768)

const shouldShowSidebar = computed(() => {
  return !!user.value && (isTabletOrDesktop.value || showSidebar.value)
})
</script>

<style scoped></style>
