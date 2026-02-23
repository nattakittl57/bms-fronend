<script setup lang="ts">
import { ref } from 'vue';

const title = ref('Program Group');
</script>

<template>
   <div class="p-6">
      <h1 class="text-2xl font-bold mb-4">{{ title }}</h1>
      <div class="card bg-base-100 shadow-xl">
         <div class="card-body">
            <p>Program Group Management Page</p>
            <p class="text-sm text-base-content/70">This page is under development.</p>
         </div>
      </div>
   </div>
</template>

