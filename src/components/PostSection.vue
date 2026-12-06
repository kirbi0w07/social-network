<template lang="">
  <section class="bg-white mb-1 flex flex-col items-center max-w-7xl">
    <div class="w-full p-4 text-sm text-slate-600 bg-slate-100 border-b border-slate-300">
      📢 **Aviso importante**

Esta plataforma es un proyecto de prueba y actualmente se encuentra en fase de desarrollo. No es una versión terminada ni está abierta oficialmente al público.

El contenido que pueda aparecer publicado por usuarios de prueba no representa el contenido oficial de la aplicación ni necesariamente cuenta con mi autorización.

Estoy trabajando en mejoras, correcciones y nuevas funcionalidades.

¡Gracias por visitar y probar el proyecto! 🚀
    </div>
    <div
      v-if="showCreating && postStore.isCreatingPost"
      class="relative border border-dashed border-slate-400 rounded-lg"
    >
      <div class="group animate-pulse opacity-30">
        <PostCard :post="postStore.tempPost" />
      </div>

      <p
        class="font-semibold text-slate-600 absolute inset-0 flex items-center justify-center"
      >
        Posting...
      </p>
    </div>
<!-- TODO: Add loading state for posts -->
    <p v-if="postStore.isLoading">LOADING POSTS...</p>

    <PostCard
      v-for="post in posts"
      :key="post.id"
      :post="post"
    />

  </section>
</template>
<script lang="ts" setup>
import { usePostStore } from '@/stores/post';
import PostCard from './PostCard.vue';
import type { Post } from '@/types/post';

const postStore = usePostStore()


defineProps<{
  posts: Post[],
  showCreating?: boolean
}>()
</script>
<style lang="">

</style>
