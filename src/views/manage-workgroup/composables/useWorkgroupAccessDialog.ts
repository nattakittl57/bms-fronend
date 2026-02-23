import { ref } from 'vue';
import http from '@/services/http';

// Interface for workgroup data from API
export interface WorkgroupData {
   wgId: number;
   cmpId: number;
   workgroupName: string;
   parentWorkgroupName: string;
   reportToWorkgroupName: string;
}

// Search request interface
interface SearchRequest {
   workgroupName: string;
}

export function useWorkgroupAccessDialog() {
   // Dialog state
   const dialogVisible = ref(false);
   const searchText = ref('');
   const workgroupList = ref<WorkgroupData[]>([]);
   const selectedWorkgroups = ref<WorkgroupData[]>([]);
   const selectedWgIds = ref<Set<number>>(new Set());

   // Loading and error states
   const isSearching = ref(false);
   const searchError = ref<string | null>(null);

   // Open dialog
   const openDialog = () => {
      dialogVisible.value = true;
      resetDialogState();
   };

   // Close dialog
   const closeDialog = () => {
      dialogVisible.value = false;
      resetDialogState();
   };

   // Reset dialog state
   const resetDialogState = () => {
      searchText.value = '';
      workgroupList.value = [];
      selectedWorkgroups.value = [];
      selectedWgIds.value.clear();
      searchError.value = null;
   };

   // Search workgroups via API
   const searchWorkgroups = async () => {
      isSearching.value = true;
      searchError.value = null;

      try {
         const request: SearchRequest = {
            workgroupName: searchText.value,
         };

         const response = await http.post<WorkgroupData[]>(
            '/ManageWorkgroup/SearchWorkgroupData',
            request,
         );
         workgroupList.value = response.data;
      } catch (error) {
         searchError.value = 'ไม่สามารถค้นหาข้อมูลได้ กรุณาลองใหม่อีกครั้ง';
         console.error('Error searching workgroups:', error);
         workgroupList.value = [];
      } finally {
         isSearching.value = false;
      }
   };

   // Toggle workgroup selection
   const toggleSelection = (workgroup: WorkgroupData) => {
      if (selectedWgIds.value.has(workgroup.wgId)) {
         selectedWgIds.value.delete(workgroup.wgId);
         selectedWorkgroups.value = selectedWorkgroups.value.filter(
            (w) => w.wgId !== workgroup.wgId
         );
      } else {
         selectedWgIds.value.add(workgroup.wgId);
         selectedWorkgroups.value.push(workgroup);
      }
   };

   // Check if workgroup is selected
   const isSelected = (wgId: number): boolean => {
      return selectedWgIds.value.has(wgId);
   };

   // Select all workgroups
   const selectAll = () => {
      workgroupList.value.forEach((workgroup) => {
         if (!selectedWgIds.value.has(workgroup.wgId)) {
            selectedWgIds.value.add(workgroup.wgId);
            selectedWorkgroups.value.push(workgroup);
         }
      });
   };

   // Deselect all workgroups
   const deselectAll = () => {
      selectedWgIds.value.clear();
      selectedWorkgroups.value = [];
   };

   // Check if all are selected
   const isAllSelected = (): boolean => {
      return (
         workgroupList.value.length > 0 &&
         workgroupList.value.every((w) => selectedWgIds.value.has(w.wgId))
      );
   };

   // Toggle select all
   const toggleSelectAll = () => {
      if (isAllSelected()) {
         deselectAll();
      } else {
         selectAll();
      }
   };

   // Get selected workgroups for confirmation
   const getSelectedWorkgroups = (): WorkgroupData[] => {
      return [...selectedWorkgroups.value];
   };

   return {
      // State
      dialogVisible,
      searchText,
      workgroupList,
      selectedWorkgroups,
      selectedWgIds,
      isSearching,
      searchError,

      // Methods
      openDialog,
      closeDialog,
      resetDialogState,
      searchWorkgroups,
      toggleSelection,
      isSelected,
      selectAll,
      deselectAll,
      isAllSelected,
      toggleSelectAll,
      getSelectedWorkgroups,
   };
}


