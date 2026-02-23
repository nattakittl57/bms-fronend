<script setup lang="ts">
import { computed, watch } from 'vue';
import { IconSearch, IconX } from '@tabler/icons-vue';
import type { WorkgroupData } from '../composables/useWorkgroupAccessDialog';
import { useWorkgroupAccessDialog } from '../composables/useWorkgroupAccessDialog';

// Props
interface Props {
   visible: boolean;
   existingWgIds?: Set<number>; // IDs ที่มีอยู่แล้วในหน้าแม่
}

const props = withDefaults(defineProps<Props>(), {
   existingWgIds: () => new Set<number>(),
});

// Emits
const emit = defineEmits<{
   (e: 'close'): void;
   (e: 'confirm', workgroups: WorkgroupData[]): void;
}>();

// Use composable
const {
   searchText,
   workgroupList,
   selectedWgIds,
   isSearching,
   searchError,
   searchWorkgroups,
   toggleSelection,
   isSelected,
   getSelectedWorkgroups,
   resetDialogState,
} = useWorkgroupAccessDialog();

// Reset state and fetch data when dialog opens
watch(
   () => props.visible,
   async (newVal) => {
      if (newVal) {
         resetDialogState();
         // ดึงข้อมูลอัตโนมัติเมื่อเปิด dialog
         await searchWorkgroups();
      }
   },
);

// Filter out existing workgroups from list
const filteredWorkgroupList = computed(() => {
   return workgroupList.value.filter((w) => !props.existingWgIds.has(w.wgId));
});

// Handle search
const handleSearch = async () => {
   await searchWorkgroups();
};

// Handle search on enter key
const handleKeydown = (event: KeyboardEvent) => {
   if (event.key === 'Enter') {
      handleSearch();
   }
};

// Handle confirm
const handleConfirm = () => {
   const selected = getSelectedWorkgroups();
   emit('confirm', selected);
   emit('close');
};

// Handle cancel
const handleCancel = () => {
   emit('close');
};

// Check if all filtered items are selected
const isAllFilteredSelected = computed(() => {
   return (
      filteredWorkgroupList.value.length > 0 &&
      filteredWorkgroupList.value.every((w) => selectedWgIds.value.has(w.wgId))
   );
});

// Toggle select all for filtered list
const handleToggleSelectAll = () => {
   if (isAllFilteredSelected.value) {
      // Deselect all from filtered list
      filteredWorkgroupList.value.forEach((w) => {
         if (selectedWgIds.value.has(w.wgId)) {
            toggleSelection(w);
         }
      });
   } else {
      // Select all from filtered list
      filteredWorkgroupList.value.forEach((w) => {
         if (!selectedWgIds.value.has(w.wgId)) {
            toggleSelection(w);
         }
      });
   }
};
</script>

<template>
   <div v-if="visible" class="modal modal-open">
      <div class="modal-box w-full max-w-4xl">
         <!-- Header -->
         <div class="flex items-center justify-between mb-4">
            <h3 class="font-bold text-lg">เพิ่มกลุ่มผู้ใช้งานที่สามารถมองเห็นข้อมูล</h3>
            <button @click="handleCancel" class="btn btn-ghost btn-sm btn-circle">
               <IconX class="w-5 h-5" />
            </button>
         </div>

         <!-- Search Section -->
         <div class="flex flex-col sm:flex-row gap-2 mb-4">
            <fieldset class="fieldset flex-1">
               <legend class="fieldset-legend">ชื่อกลุ่มงาน</legend>

               <div class="flex items-center gap-2">
                  <input
                     v-model="searchText"
                     type="text"
                     placeholder="กรอกชื่อกลุ่มงานเพื่อค้นหา"
                     class="input input-sm w-full"
                     @keydown="handleKeydown"
                  />
                  <button
                     @click="handleSearch"
                     class="btn btn-primary btn-sm gap-2"
                     :disabled="isSearching"
                  >
                     <span v-if="isSearching" class="loading loading-spinner loading-xs"></span>
                     <IconSearch v-else class="w-4 h-4" />
                     ค้นหา
                  </button>
               </div>
            </fieldset>
         </div>

         <!-- Error Message -->
         <div v-if="searchError" class="alert alert-error mb-4">
            <span>{{ searchError }}</span>
         </div>

         <!-- Results Table - Desktop -->
         <div class="hidden md:block overflow-x-auto max-h-96">
            <table class="table table-zebra table-pin-rows w-full">
               <thead>
                  <tr class="bg-base-200">
                     <th class="w-12">
                        <input
                           type="checkbox"
                           class="checkbox checkbox-sm"
                           :checked="isAllFilteredSelected"
                           :disabled="filteredWorkgroupList.length === 0"
                           @change="handleToggleSelectAll"
                        />
                     </th>
                     <th>ชื่อกลุ่มงาน</th>
                     <th>กลุ่มงานหลัก</th>
                     <th>รายงานต่อ</th>
                  </tr>
               </thead>
               <tbody>
                  <tr v-if="filteredWorkgroupList.length === 0 && !isSearching">
                     <td colspan="5" class="text-center text-base-content/50 py-8">
                        {{
                           workgroupList.length > 0
                              ? 'ไม่มีข้อมูลที่ยังไม่ได้เพิ่ม'
                              : 'กรุณาค้นหากลุ่มงาน'
                        }}
                     </td>
                  </tr>
                  <tr v-if="isSearching">
                     <td colspan="5" class="text-center py-8">
                        <span class="loading loading-spinner loading-md"></span>
                        <span class="ml-2">กำลังค้นหา...</span>
                     </td>
                  </tr>
                  <tr v-for="workgroup in filteredWorkgroupList" :key="workgroup.wgId">
                     <td>
                        <input
                           type="checkbox"
                           class="checkbox checkbox-sm"
                           :checked="isSelected(workgroup.wgId)"
                           @change="toggleSelection(workgroup)"
                        />
                     </td>
                     <td>{{ workgroup.workgroupName }}</td>
                     <td>{{ workgroup.parentWorkgroupName || '-' }}</td>
                     <td>{{ workgroup.reportToWorkgroupName || '-' }}</td>
                  </tr>
               </tbody>
            </table>
         </div>

         <!-- Results Cards - Mobile -->
         <div class="md:hidden space-y-2 max-h-96 overflow-y-auto">
            <div
               v-if="filteredWorkgroupList.length === 0 && !isSearching"
               class="text-center text-base-content/50 py-8 bg-base-200 rounded-lg"
            >
               {{
                  workgroupList.length > 0 ? 'ไม่มีข้อมูลที่ยังไม่ได้เพิ่ม' : 'กรุณาค้นหากลุ่มงาน'
               }}
            </div>
            <div v-if="isSearching" class="text-center py-8 bg-base-200 rounded-lg">
               <span class="loading loading-spinner loading-md"></span>
               <span class="ml-2">กำลังค้นหา...</span>
            </div>
            <div
               v-for="workgroup in filteredWorkgroupList"
               :key="workgroup.wgId"
               class="card bg-base-200 shadow-sm cursor-pointer"
               :class="{ 'ring-2 ring-primary': isSelected(workgroup.wgId) }"
               @click="toggleSelection(workgroup)"
            >
               <div class="card-body p-4">
                  <div class="flex items-start gap-3">
                     <input
                        type="checkbox"
                        class="checkbox checkbox-sm mt-1"
                        :checked="isSelected(workgroup.wgId)"
                        @click.stop
                        @change="toggleSelection(workgroup)"
                     />
                     <div class="flex-1 space-y-1">
                        <div class="font-medium">{{ workgroup.workgroupName }}</div>
                        <div class="text-sm text-base-content/70">
                           <span class="font-medium">รหัส:</span> {{ workgroup.wgId }}
                        </div>
                        <div class="text-sm text-base-content/70">
                           <span class="font-medium">กลุ่มงานหลัก:</span>
                           {{ workgroup.parentWorkgroupName || '-' }}
                        </div>
                        <div class="text-sm text-base-content/70">
                           <span class="font-medium">รายงานต่อ:</span>
                           {{ workgroup.reportToWorkgroupName || '-' }}
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <!-- Selected Count -->
         <div class="mt-4 text-sm text-base-content/70">
            จำนวนข้อมูล {{ filteredWorkgroupList.length }} รายการ
            <span v-if="selectedWgIds.size > 0" class="text-primary"
               >เลือกแล้ว {{ selectedWgIds.size }} รายการ</span
            >
         </div>

         <!-- Action Buttons -->
         <div class="modal-action gap-2">
            <button @click="handleCancel" class="btn btn-ghost">ยกเลิก</button>
            <button
               @click="handleConfirm"
               class="btn btn-primary"
               :disabled="selectedWgIds.size === 0"
            >
               ตกลง
            </button>
         </div>
      </div>
   </div>
</template>
