<template>
   <div class="flex items-center justify-center min-h-[70vh]">
      <div class="text-center">
         <h1 class="text-9xl font-bold text-primary">404</h1>
         <p class="text-2xl font-semibold mt-4">ไม่พบหน้าที่คุณต้องการ</p>
         <p class="text-base-content/70 mt-2">ขอโทษด้วย หน้าที่คุณกำลังมองหาไม่มีอยู่ในระบบ</p>
         <div class="mt-8 flex gap-4 justify-center">
            <RouterLink to="/" class="btn btn-primary">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     stroke-width="2"
                     d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
               </svg>
               กลับหน้าหลัก
            </RouterLink>
            <button class="btn btn-ghost" @click="$router.back()">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  class="h-5 w-5 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     stroke-width="2"
                     d="M10 19l-7-7m0 0l7-7m-7 7h18"
                  />
               </svg>
               ย้อนกลับ
            </button>
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
