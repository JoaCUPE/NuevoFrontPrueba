<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import TopNav from "@/shared/presentation/components/TopNav.vue";

defineOptions({
  name: 'App'
});

const route = useRoute()


const isPublicRoute = computed(() => {
  const publicRoutes = ['/login', '/register']
  return publicRoutes.includes(route.path)
})
</script>

<template>
  <div id="app">

    <TopNav v-if="!isPublicRoute" />
    <router-view />
  </div>
</template>

<style>

body {
  margin: 0;
  font-family: sans-serif;
  background-color: white;
}

#app {
  min-height: 100vh;
  background-color: white;
}
</style>