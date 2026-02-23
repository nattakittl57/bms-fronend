<template>
   <div class="flex flex-col h-screen overflow-hidden">
      <!-- Navbar -->
      <Navbar @toggle-sidebar="toggleSidebar" />

      <!-- Main Content Area -->
      <div class="flex flex-1 overflow-hidden">
         <!-- Sidebar -->
         <Sidebar :is-open="sidebarOpen" />

         <!-- Main Content -->
         <main :class="['flex-1 overflow-y-auto transition-all duration-300', sidebarOpen ? 'ml-64' : 'ml-0']">
            <div class="container mx-auto p-6">
               <router-view />
            </div>
         </main>
      </div>
   </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Navbar from './Navbar.vue';
import Sidebar from './Sidebar.vue';

const sidebarOpen = ref(true);

const toggleSidebar = () => {
   sidebarOpen.value = !sidebarOpen.value;
};
</script>

<style scoped>
/* Optional: Add smooth scrolling */
main {
   scroll-behavior: smooth;
}
</style>
