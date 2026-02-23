<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth.ts';
import { IconInfoCircle } from '@tabler/icons-vue';
import { useForm, useField } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';
import http from '@/services/http';
import WorkgroupAccessDialog from './components/WorkgroupAccessDialog.vue';
import type { WorkgroupData } from './composables/useWorkgroupAccessDialog';

// Interface for dropdown options from API
interface DropdownOption {
   value: string;
   text: string;
}

// Interface for API request - SaveWorkgroup
interface WorkgroupViewMember {
   wgIdView: number;
}

interface SaveWorkgroupRequest {
   workgroupName: string;
   position: string;
   wgTypeId: number;
   teamGroupId: number;
   teamGroupReportId: number;
   description: string;
   wgViewMembers: WorkgroupViewMember[];
}

// Interface for validation error response
interface ValidationErrorResponse {
   errors: Record<string, string[]>;
}

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const isEditMode = ref(false);
const workgroupId = ref<number | null>(null);

// Validation Schema with Zod
const validationSchema = toTypedSchema(
   z.object({
      company: z.string(),
      workgroupName: z.string().min(1, 'กรุณากรอกชื่อกลุ่มผู้ใช้งาน'),
      position: z.string().optional(),
      wgTypeId: z.string().optional(),
      teamGroupId: z.string().optional(),
      teamGroupReportId: z.string().optional(),
      description: z.string(),
   }),
);

// Use vee-validate form
const {
   handleSubmit: handleFormSubmit,
   resetForm,
   setValues,
} = useForm({
   validationSchema,
   initialValues: {
      company: '',
      workgroupName: '',
      position: '',
      wgTypeId: '1',
      teamGroupId: '0',
      teamGroupReportId: '0',
      description: '',
   },
});

// Define fields with vee-validate
const { value: company } = useField<string>('company');
const { value: workgroupName, errorMessage: workgroupNameError } =
   useField<string>('workgroupName');
const { value: position, errorMessage: positionError } = useField<string>('position');
const { value: wgTypeId } = useField<string>('wgTypeId');
const { value: teamGroupId } = useField<string>('teamGroupId');
const { value: teamGroupReportId } = useField<string>('teamGroupReportId');
const { value: description, errorMessage: descriptionError } = useField<string>('description');

// API data state
const workgroups = ref<DropdownOption[]>([]);
const teamGroups = ref<DropdownOption[]>([]);
const teamGroupReports = ref<DropdownOption[]>([]);

// Loading and error states
const isLoading = ref(false);
const isSaving = ref(false);
const apiError = ref<string | null>(null);
const validationErrors = ref<Record<string, string[]>>({});

// User groups that can see this workgroup - using WorkgroupData
const parentSelectedWorkgroups = ref<WorkgroupData[]>([]);
const selectedGroupIds = ref<Set<number>>(new Set());

// Dialog state for WorkgroupAccessDialog
const isWorkgroupAccessDialogOpen = ref(false);

// Existing IDs for dialog filtering
const existingWgIds = computed(() => {
   return new Set(parentSelectedWorkgroups.value.map((w) => w.wgId));
});

// Dialog states
const isDeleteConfirmDialogOpen = ref(false);
const groupsToDelete = ref<WorkgroupData[]>([]);

// Fetch dropdown data from APIs
const fetchDropdownData = async () => {
   isLoading.value = true;
   apiError.value = null;

   try {
      const [workgroupRes, teamGroupRes, teamGroupReportRes] = await Promise.all([
         http.get<DropdownOption[]>('/ManageWorkgroup/GetWorkgroup'),
         http.get<DropdownOption[]>('/ManageWorkgroup/GetTeamGroup'),
         http.get<DropdownOption[]>('/ManageWorkgroup/GetTeamGroupReport'),
      ]);

      workgroups.value = workgroupRes.data;
      teamGroups.value = teamGroupRes.data;
      teamGroupReports.value = teamGroupReportRes.data;
   } catch (error) {
      apiError.value = 'ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง';
      console.error('Error fetching dropdown data:', error);
   } finally {
      isLoading.value = false;
   }
};

// Computed
const companyName = computed(() => authStore.user?.companyName || '');

onMounted(async () => {
   // Set company name from logged-in user
   company.value = companyName.value;

   // Fetch dropdown data from APIs
   await fetchDropdownData();

   // Check if we're in edit mode
   if (route.params.id) {
      isEditMode.value = true;
      workgroupId.value = Number(route.params.id);
      loadWorkgroup();
   }
});

const loadWorkgroup = () => {
   // Simulate loading data from API
   // Replace this with actual API call
   setValues({
      company: companyName.value,
      workgroupName: 'Admin Group',
      position: '2',
      wgTypeId: '1',
      teamGroupId: '1',
      teamGroupReportId: '1',
      description: 'Team for software development',
   });

   // Load visible user groups (workgroups that can see this data)
   parentSelectedWorkgroups.value = [
      {
         wgId: 1,
         cmpId: 1,
         workgroupName: 'Admin Group',
         parentWorkgroupName: '-',
         reportToWorkgroupName: '-',
      },
      {
         wgId: 3,
         cmpId: 1,
         workgroupName: 'Staff Group',
         parentWorkgroupName: 'Admin Group',
         reportToWorkgroupName: 'Admin Group',
      },
   ];
};

// Open WorkgroupAccessDialog
const openAddGroupDialog = () => {
   isWorkgroupAccessDialogOpen.value = true;
};

// Close WorkgroupAccessDialog
const closeWorkgroupAccessDialog = () => {
   isWorkgroupAccessDialogOpen.value = false;
};

// Handle confirm from WorkgroupAccessDialog
const handleWorkgroupAccessConfirm = (workgroups: WorkgroupData[]) => {
   // Add selected workgroups to parentSelectedWorkgroups (avoid duplicates by wgId)
   workgroups.forEach((workgroup) => {
      if (!parentSelectedWorkgroups.value.some((w) => w.wgId === workgroup.wgId)) {
         parentSelectedWorkgroups.value.push(workgroup);
      }
   });
   closeWorkgroupAccessDialog();
};

// Delete user group functions
const openDeleteConfirmDialog = () => {
   const checkedIds = Array.from(selectedGroupIds.value);
   groupsToDelete.value = parentSelectedWorkgroups.value.filter((g) => checkedIds.includes(g.wgId));

   if (groupsToDelete.value.length > 0) {
      isDeleteConfirmDialogOpen.value = true;
   }
};

const confirmDelete = () => {
   const idsToDelete = new Set(groupsToDelete.value.map((g) => g.wgId));
   parentSelectedWorkgroups.value = parentSelectedWorkgroups.value.filter(
      (g) => !idsToDelete.has(g.wgId),
   );
   selectedGroupIds.value.clear();
   isDeleteConfirmDialogOpen.value = false;
   groupsToDelete.value = [];
};

const closeDeleteConfirmDialog = () => {
   isDeleteConfirmDialogOpen.value = false;
   groupsToDelete.value = [];
};

const toggleGroupSelection = (groupId: number) => {
   if (selectedGroupIds.value.has(groupId)) {
      selectedGroupIds.value.delete(groupId);
   } else {
      selectedGroupIds.value.add(groupId);
   }
};

// Save workgroup function
const saveWorkgroup = async (values: {
   workgroupName: string;
   position?: string;
   wgTypeId?: string;
   teamGroupId?: string;
   teamGroupReportId?: string;
   description: string;
}) => {
   isSaving.value = true;
   validationErrors.value = {};
   apiError.value = null;

   try {
      // Build request payload
      const request: SaveWorkgroupRequest = {
         workgroupName: values.workgroupName,
         position: values.position || '',
         wgTypeId: parseInt(values.wgTypeId || '0', 10),
         teamGroupId: parseInt(values.teamGroupId || '0', 10),
         teamGroupReportId: parseInt(values.teamGroupReportId || '0', 10),
         description: values.description,
         wgViewMembers: parentSelectedWorkgroups.value.map((w) => ({
            wgIdView: w.wgId,
         })),
      };

      await http.post('/ManageWorkgroup/SaveWorkgroupData', request);

      // Success - show message and navigate back
      alert('บันทึกข้อมูลสำเร็จ');
      router.push({ name: 'ManageWorkgroup' });
   } catch (error: unknown) {
      if (
         error &&
         typeof error === 'object' &&
         'response' in error &&
         (error as { response?: { status?: number; data?: ValidationErrorResponse } }).response
      ) {
         const response = (error as { response: { status: number; data: ValidationErrorResponse } })
            .response;
         if (response.status === 400 && response.data?.errors) {
            // Handle validation errors from API
            validationErrors.value = response.data.errors;
            const errorMessages = Object.values(response.data.errors).flat().join('\n');
            alert(`ข้อมูลไม่ถูกต้อง:\n${errorMessages}`);
         } else {
            apiError.value = 'เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง';
            alert(apiError.value);
         }
      } else {
         apiError.value = 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง';
         alert(apiError.value);
      }
      console.error('Error saving workgroup:', error);
   } finally {
      isSaving.value = false;
   }
};

// Form submit with vee-validate
const handleSubmit = handleFormSubmit(async (values) => {
   await saveWorkgroup(values);
});

const handleCancel = () => {
   router.push({ name: 'ManageWorkgroup' });
};
</script>

<template>
   <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center gap-4">
         <button @click="handleCancel" class="btn btn-ghost btn-circle">
            <svg
               xmlns="http://www.w3.org/2000/svg"
               fill="none"
               viewBox="0 0 24 24"
               stroke-width="1.5"
               stroke="currentColor"
               class="w-6 h-6"
            >
               <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
               />
            </svg>
         </button>
         <div>
            <h1 class="text-3xl font-bold text-base-content">
               {{ isEditMode ? 'แก้ไขกลุ่มงาน' : 'สร้างกลุ่มงานใหม่' }}
            </h1>
            <p class="text-sm text-base-content/70 mt-1">
               {{ isEditMode ? 'แก้ไขข้อมูลกลุ่มงาน' : 'กรอกข้อมูลเพื่อสร้างกลุ่มงานใหม่' }}
            </p>
         </div>
      </div>

      <!-- Form Card -->
      <div class="card bg-base-100 shadow-xl">
         <div class="card-body">
            <form @submit.prevent="handleSubmit" class="space-y-6">
               <!-- Basic Information Section -->
               <div class="space-y-6">
                  <h2 class="text-xl font-semibold text-base-content flex items-center gap-2">
                     <IconInfoCircle class="w-5 h-5" />
                     ข้อมูลพื้นฐาน
                  </h2>

                  <!-- Grid Layout for Form Fields -->
                  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                     <!-- Company Field (Read-only) - Full width -->
                     <fieldset class="fieldset md:col-span-2 lg:col-span-3">
                        <legend class="fieldset-legend">บริษัท</legend>
                        <input
                           v-model="company"
                           type="text"
                           disabled
                           class="input input-sm w-full bg-base-200"
                        />
                     </fieldset>

                     <!-- User Group Field -->
                     <fieldset class="fieldset" :class="{ 'fieldset-error': workgroupNameError }">
                        <legend class="fieldset-legend">
                           กลุ่มผู้ใช้งาน <span class="text-error">*</span>
                        </legend>
                        <input
                           v-model="workgroupName"
                           type="text"
                           placeholder="กรอกชื่อกลุ่มผู้ใช้งาน"
                           class="input input-sm w-full"
                           :class="{ 'input-error': workgroupNameError }"
                        />
                        <div v-if="workgroupNameError" class="fieldset-helper-text text-error">
                           {{ workgroupNameError }}
                        </div>
                     </fieldset>

                     <!-- Position Field -->
                     <fieldset class="fieldset">
                        <legend class="fieldset-legend">ตำเหน่งผู้ใช้</legend>
                        <input
                           v-model="position"
                           type="text"
                           placeholder="กรอกตำเหน่งผู้ใช้"
                           class="input input-sm w-full"
                           :class="{ 'input-error': positionError }"
                        />
                     </fieldset>

                     <!-- Group Type Field -->
                     <fieldset class="fieldset">
                        <legend class="fieldset-legend">ประเภทกลุ่ม</legend>
                        <select
                           v-model="wgTypeId"
                           class="select select-sm w-full"
                           :disabled="isLoading"
                        >
                           <option v-for="type in workgroups" :key="type.value" :value="type.value">
                              {{ type.text }}
                           </option>
                        </select>
                     </fieldset>

                     <!-- Team Quota Field -->
                     <fieldset class="fieldset">
                        <legend class="fieldset-legend">กลุ่มทีมโควต้า</legend>
                        <select
                           v-model="teamGroupId"
                           class="select select-sm w-full"
                           :disabled="isLoading"
                        >
                           <option v-for="t in teamGroups" :key="t.value" :value="t.value">
                              {{ t.text }}
                           </option>

                        </select>
                     </fieldset>

                     <!-- Team Field -->
                     <fieldset class="fieldset">
                        <legend class="fieldset-legend">กลุ่มทีม</legend>
                        <select
                           v-model="teamGroupReportId"
                           class="select select-sm w-full"
                           :disabled="isLoading"
                        >
                           <option
                              v-for="quota in teamGroupReports"
                              :key="quota.value"
                              :value="quota.value"
                           >
                              {{ quota.text }}
                           </option>
                        </select>
                     </fieldset>

                     <!-- Description Field - Full width -->
                     <fieldset
                        class="fieldset md:col-span-2 lg:col-span-3"
                        :class="{ 'fieldset-error': descriptionError }"
                     >
                        <legend class="fieldset-legend">
                           รายละเอียด
                        </legend>
                        <textarea
                           v-model="description"
                           placeholder="กรอกรายละเอียดกลุ่มงาน"
                           class="textarea textarea-sm h-24 w-full"
                           :class="{ 'textarea-error': descriptionError }"
                        ></textarea>
                        <div v-if="descriptionError" class="fieldset-helper-text">
                           {{ descriptionError }}
                        </div>
                     </fieldset>
                  </div>
               </div>

               <div class="divider"></div>

               <!-- User Groups Access Section -->
               <div class="space-y-4">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                     <h2 class="text-xl font-semibold text-base-content flex items-center gap-2">
                        👥 กลุ่มผู้ใช้งานที่สามารถมองเห็น
                     </h2>

                     <!-- Action Buttons -->
                     <div class="flex gap-2 justify-end">
                        <button
                           v-if="selectedGroupIds.size > 0"
                           type="button"
                           @click="openDeleteConfirmDialog"
                           class="btn btn-sm btn-error gap-2"
                        >
                           🗑️ ลบ ({{ selectedGroupIds.size }})
                        </button>
                        <button
                           type="button"
                           @click="openAddGroupDialog"
                           class="btn btn-sm btn-primary"
                        >
                           ➕ เพิ่ม
                        </button>
                     </div>
                  </div>

                  <!-- Desktop Table View (hidden on mobile) -->
                  <div class="hidden md:block overflow-x-auto">
                     <table class="table table-zebra w-full">
                        <thead>
                           <tr class="bg-base-200">
                              <th class="w-12">
                                 <input
                                    type="checkbox"
                                    class="checkbox checkbox-sm"
                                    :checked="
                                       selectedGroupIds.size === parentSelectedWorkgroups.length &&
                                       parentSelectedWorkgroups.length > 0
                                    "
                                    @change="
                                       (e) => {
                                          if ((e.target as HTMLInputElement).checked) {
                                             parentSelectedWorkgroups.forEach((g) =>
                                                selectedGroupIds.add(g.wgId),
                                             );
                                          } else {
                                             selectedGroupIds.clear();
                                          }
                                       }
                                    "
                                 />
                              </th>
                              <th>รหัส</th>
                              <th>ชื่อกลุ่มงาน</th>
                              <th>กลุ่มงานหลัก</th>
                              <th>รายงานต่อ</th>
                           </tr>
                        </thead>
                        <tbody>
                           <tr v-if="parentSelectedWorkgroups.length === 0">
                              <td colspan="5" class="text-center text-base-content/50 py-8">
                                 ยังไม่มีกลุ่มผู้ใช้งาน
                              </td>
                           </tr>
                           <tr v-for="group in parentSelectedWorkgroups" :key="group.wgId">
                              <td>
                                 <input
                                    type="checkbox"
                                    class="checkbox checkbox-sm"
                                    :checked="selectedGroupIds.has(group.wgId)"
                                    @change="toggleGroupSelection(group.wgId)"
                                 />
                              </td>
                              <td>{{ group.wgId }}</td>
                              <td>{{ group.workgroupName }}</td>
                              <td>{{ group.parentWorkgroupName || '-' }}</td>
                              <td>{{ group.reportToWorkgroupName || '-' }}</td>
                           </tr>
                        </tbody>
                     </table>
                  </div>

                  <!-- Mobile Card View (visible on mobile only) -->
                  <div class="md:hidden space-y-2">
                     <div
                        v-if="parentSelectedWorkgroups.length === 0"
                        class="text-center text-base-content/50 py-8 bg-base-200 rounded-lg"
                     >
                        ยังไม่มีกลุ่มผู้ใช้งาน
                     </div>
                     <div
                        v-for="group in parentSelectedWorkgroups"
                        :key="group.wgId"
                        class="card bg-base-200 shadow-sm"
                        :class="{ 'ring-2 ring-primary': selectedGroupIds.has(group.wgId) }"
                     >
                        <div class="card-body p-4">
                           <div class="flex items-start gap-3">
                              <input
                                 type="checkbox"
                                 class="checkbox checkbox-sm mt-1"
                                 :checked="selectedGroupIds.has(group.wgId)"
                                 @change="toggleGroupSelection(group.wgId)"
                              />
                              <div class="flex-1 space-y-1">
                                 <div class="font-medium">{{ group.workgroupName }}</div>
                                 <div class="text-sm text-base-content/70">
                                    <span class="font-medium">รหัส:</span> {{ group.wgId }}
                                 </div>
                                 <div class="text-sm text-base-content/70">
                                    <span class="font-medium">กลุ่มงานหลัก:</span>
                                    {{ group.parentWorkgroupName || '-' }}
                                 </div>
                                 <div class="text-sm text-base-content/70">
                                    <span class="font-medium">รายงานต่อ:</span>
                                    {{ group.reportToWorkgroupName || '-' }}
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               <div class="divider"></div>

               <!-- Action Buttons -->
               <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-end">
                  <button
                     type="button"
                     @click="handleCancel"
                     class="btn btn-ghost order-2 sm:order-1"
                  >
                     ยกเลิก
                  </button>
                  <button type="submit" class="btn btn-primary gap-2 order-1 sm:order-2">
                     <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="w-5 h-5"
                     >
                        <path
                           stroke-linecap="round"
                           stroke-linejoin="round"
                           d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                     </svg>
                     {{ isEditMode ? 'บันทึกการแก้ไข' : 'สร้างกลุ่มงาน' }}
                  </button>
               </div>
            </form>
         </div>
      </div>

      <!-- Dialog: Add User Group -->
      <WorkgroupAccessDialog
         :visible="isWorkgroupAccessDialogOpen"
         :existing-wg-ids="existingWgIds"
         @close="closeWorkgroupAccessDialog"
         @confirm="handleWorkgroupAccessConfirm"
      />

      <!-- Dialog: Confirm Delete -->
      <div v-if="isDeleteConfirmDialogOpen" class="modal modal-open">
         <div class="modal-box w-full max-w-md">
            <h3 class="font-bold text-lg mb-4">ยืนยันการลบ</h3>
            <p class="mb-4">
               คุณต้องการลบกลุ่มผู้ใช้งาน {{ groupsToDelete.length }} รายการหรือไม่?
            </p>
            <ul class="space-y-2 mb-6">
               <li
                  v-for="group in groupsToDelete"
                  :key="group.wgId"
                  class="text-sm text-base-content/70"
               >
                  • {{ group.workgroupName }}
               </li>
            </ul>
            <div class="modal-action gap-2">
               <button @click="closeDeleteConfirmDialog" class="btn btn-ghost">ยกเลิก</button>
               <button @click="confirmDelete" class="btn btn-error">ลบ</button>
            </div>
         </div>
         <form method="dialog" class="modal-backdrop">
            <button @click="closeDeleteConfirmDialog">close</button>
         </form>
      </div>
   </div>
</template>

<style scoped>
/* Custom styles if needed */
</style>
