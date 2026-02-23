<template>
   <div>
      <h1 class="text-3xl font-bold mb-6">เกี่ยวกับระบบ</h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <!-- System Info Card -->
         <div class="card bg-base-200 shadow-xl">
            <div class="card-body">
               <h2 class="card-title">
                  <IconInfoCircle :size="24" />
                  ข้อมูลระบบ
               </h2>
               <div class="space-y-4">
                  <div class="flex items-center gap-3">
                     <IconVersion :size="20" class="text-primary" />
                     <div>
                        <p class="font-semibold">เวอร์ชัน</p>
                        <p class="text-sm opacity-70">1.0.0</p>
                     </div>
                  </div>
                  <div class="flex items-center gap-3">
                     <IconCalendar :size="20" class="text-secondary" />
                     <div>
                        <p class="font-semibold">วันที่อัปเดตล่าสุด</p>
                        <p class="text-sm opacity-70">11 กุมภาพันธ์ 2569</p>
                     </div>
                  </div>
                  <div class="flex items-center gap-3">
                     <IconCode :size="20" class="text-accent" />
                     <div>
                        <p class="font-semibold">เทคโนโลยี</p>
                        <p class="text-sm opacity-70">Vue 3 + TypeScript + Tailwind CSS</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Features Card -->
         <div class="card bg-base-200 shadow-xl">
            <div class="card-body">
               <h2 class="card-title">
                  <IconSparkles :size="24" />
                  ฟีเจอร์หลัก
               </h2>
               <ul class="space-y-2">
                  <li class="flex items-center gap-2">
                     <IconCheck :size="20" class="text-success" />
                     <span>ระบบจัดการผู้ใช้งาน</span>
                  </li>
                  <li class="flex items-center gap-2">
                     <IconCheck :size="20" class="text-success" />
                     <span>ระบบจัดการสินค้า</span>
                  </li>
                  <li class="flex items-center gap-2">
                     <IconCheck :size="20" class="text-success" />
                     <span>ระบบรายงาน</span>
                  </li>
                  <li class="flex items-center gap-2">
                     <IconCheck :size="20" class="text-success" />
                     <span>ระบบการแจ้งเตือน</span>
                  </li>
                  <li class="flex items-center gap-2">
                     <IconCheck :size="20" class="text-success" />
                     <span>รองรับหลายภาษา</span>
                  </li>
               </ul>
            </div>
         </div>

         <!-- Contact Card -->
         <div class="card bg-base-200 shadow-xl lg:col-span-2">
            <div class="card-body">
               <h2 class="card-title">
                  <IconMail :size="24" />
                  ติดต่อเรา
               </h2>
               <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div class="flex items-center gap-3">
                     <IconPhone :size="20" class="text-primary" />
                     <div>
                        <p class="font-semibold">โทรศัพท์</p>
                        <p class="text-sm opacity-70">02-123-4567</p>
                     </div>
                  </div>
                  <div class="flex items-center gap-3">
                     <IconMail :size="20" class="text-secondary" />
                     <div>
                        <p class="font-semibold">อีเมล</p>
                        <p class="text-sm opacity-70">support@bms.com</p>
                     </div>
                  </div>
                  <div class="flex items-center gap-3">
                     <IconMapPin :size="20" class="text-accent" />
                     <div>
                        <p class="font-semibold">ที่อยู่</p>
                        <p class="text-sm opacity-70">กรุงเทพมหานคร, ไทย</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   </div>
</template>

<script setup lang="ts">
import {
   IconInfoCircle,
   IconVersions as IconVersion,
   IconCalendar,
   IconCode,
   IconSparkles,
   IconCheck,
   IconMail,
   IconPhone,
   IconMapPin,
} from '@tabler/icons-vue';
</script>
