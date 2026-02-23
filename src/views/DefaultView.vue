<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const pageName = computed(() => {
   const name = route.name?.toString() || 'Page';
   // Convert CamelCase to Title Case with spaces
   return name.replace(/([A-Z])/g, ' $1').trim();
});
</script>

<template>
   <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">{{ pageName }}</h1>
      <div class="card bg-base-100 shadow-xl">
         <div class="card-body">
            <p>{{ pageName }} Management Page</p>
            <p class="text-sm text-base-content/70">This page is under development.</p>
         </div>
      </div>
   </div>
</template>

