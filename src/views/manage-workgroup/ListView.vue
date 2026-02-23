<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { IconSearch, IconCirclePlus } from '@tabler/icons-vue';

const router = useRouter();

// Sample workgroup data (you can replace this with API call later)
const workgroups = ref([
   {
      id: 1,
      name: 'Development Team',
      description: 'Team for software development',
      memberCount: 12,
      createdDate: '2024-01-15',
      status: 'active',
   },
   {
      id: 2,
      name: 'QA Team',
      description: 'Quality assurance team',
      memberCount: 8,
      createdDate: '2024-01-20',
      status: 'active',
   },
   {
      id: 3,
      name: 'Design Team',
      description: 'UI/UX design team',
      memberCount: 5,
      createdDate: '2024-02-01',
      status: 'inactive',
   },
]);

const searchQuery = ref('');

const goToCreate = () => {
   router.push({ name: 'ManageWorkgroupCreate' });
};

const goToEdit = (id: number) => {
   router.push({ name: 'ManageWorkgroupEdit', params: { id } });
};

const deleteWorkgroup = (id: number) => {
   if (confirm('คุณแน่ใจหรือไม่ที่จะลบกลุ่มงานนี้?')) {
      workgroups.value = workgroups.value.filter((w) => w.id !== id);
      // You can add API call here
   }
};

const filteredWorkgroups = computed(() => {
   if (!searchQuery.value) return workgroups.value;
   return workgroups.value.filter(
      (w) =>
         w.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
         w.description.toLowerCase().includes(searchQuery.value.toLowerCase()),
   );
});
</script>

<template>
   <div class="space-y-6">
      <!-- Header -->
      <div class="flex justify-between items-center">
         <div>
            <h1 class="text-3xl font-bold text-base-content">จัดการกลุ่มงาน</h1>
            <p class="text-sm text-base-content/70 mt-1">จัดการและควบคุมกลุ่มงานทั้งหมดในระบบ</p>
         </div>
         <button @click="goToCreate" class="btn btn-primary gap-2">
            <IconCirclePlus />
            สร้างกลุ่มงานใหม่
         </button>
      </div>

      <!-- Search and Filter Card -->
      <div class="card bg-base-100 shadow-xl">
         <div class="card-body">
            <div class="flex gap-4 items-center">
               <div class="form-control flex-1">
                  <label class="input w-full">
                     <IconSearch class="h-[1em] opacity-50" />
                     <input type="search" class="grow" placeholder="ค้นหากลุ่มงาน..." />
                  </label>
               </div>
            </div>
         </div>
      </div>

      <!-- Workgroup List Card -->
      <div class="card bg-base-100 shadow-xl">
         <div class="card-body">
            <div class="overflow-x-auto">
               <table class="table table-zebra">
                  <thead>
                     <tr>
                        <th class="w-16">#</th>
                        <th>ชื่อกลุ่มงาน</th>
                        <th>รายละเอียด</th>
                        <th class="text-center">จำนวนสมาชิก</th>
                        <th>วันที่สร้าง</th>
                        <th class="text-center">สถานะ</th>
                        <th class="text-center w-32">จัดการ</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr v-for="(workgroup, index) in filteredWorkgroups" :key="workgroup.id">
                        <td>{{ index + 1 }}</td>
                        <td>
                           <div class="font-semibold">{{ workgroup.name }}</div>
                        </td>
                        <td>
                           <div class="text-sm text-base-content/70">
                              {{ workgroup.description }}
                           </div>
                        </td>
                        <td class="text-center">
                           <div class="badge badge-primary">{{ workgroup.memberCount }}</div>
                        </td>
                        <td>
                           <div class="text-sm">{{ workgroup.createdDate }}</div>
                        </td>
                        <td class="text-center">
                           <div
                              :class="[
                                 'badge',
                                 workgroup.status === 'active' ? 'badge-success' : 'badge-error',
                              ]"
                           >
                              {{ workgroup.status === 'active' ? 'ใช้งาน' : 'ไม่ใช้งาน' }}
                           </div>
                        </td>
                        <td>
                           <div class="flex gap-2 justify-center">
                              <button
                                 @click="goToEdit(workgroup.id)"
                                 class="btn btn-ghost btn-sm"
                                 title="แก้ไข"
                              >
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke-width="1.5"
                                    stroke="currentColor"
                                    class="w-4 h-4"
                                 >
                                    <path
                                       stroke-linecap="round"
                                       stroke-linejoin="round"
                                       d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10"
                                    />
                                 </svg>
                              </button>
                              <button
                                 @click="deleteWorkgroup(workgroup.id)"
                                 class="btn btn-ghost btn-sm text-error"
                                 title="ลบ"
                              >
                                 <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke-width="1.5"
                                    stroke="currentColor"
                                    class="w-4 h-4"
                                 >
                                    <path
                                       stroke-linecap="round"
                                       stroke-linejoin="round"
                                       d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                                    />
                                 </svg>
                              </button>
                           </div>
                        </td>
                     </tr>
                     <tr v-if="filteredWorkgroups.length === 0">
                        <td colspan="7" class="text-center py-8 text-base-content/50">
                           ไม่พบข้อมูลกลุ่มงาน
                        </td>
                     </tr>
                  </tbody>
               </table>
            </div>
         </div>
      </div>

      <!-- Stats Card -->
      <div class="stats shadow w-full">
         <div class="stat">
            <div class="stat-figure text-primary">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="w-8 h-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
                  />
               </svg>
            </div>
            <div class="stat-title">กลุ่มงานทั้งหมด</div>
            <div class="stat-value text-primary">{{ workgroups.length }}</div>
            <div class="stat-desc">จำนวนกลุ่มงานในระบบ</div>
         </div>

         <div class="stat">
            <div class="stat-figure text-success">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="w-8 h-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
               </svg>
            </div>
            <div class="stat-title">กลุ่มที่ใช้งาน</div>
            <div class="stat-value text-success">
               {{ workgroups.filter((w) => w.status === 'active').length }}
            </div>
            <div class="stat-desc">กลุ่มงานที่เปิดใช้งาน</div>
         </div>

         <div class="stat">
            <div class="stat-figure text-secondary">
               <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="w-8 h-8"
               >
                  <path
                     stroke-linecap="round"
                     stroke-linejoin="round"
                     d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  />
               </svg>
            </div>
            <div class="stat-title">สมาชิกทั้งหมด</div>
            <div class="stat-value text-secondary">
               {{ workgroups.reduce((sum, w) => sum + w.memberCount, 0) }}
            </div>
            <div class="stat-desc">จำนวนสมาชิกทั้งหมด</div>
         </div>
      </div>
   </div>
</template>

<style scoped>
/* Custom styles if needed */
</style>
