<script setup lang="ts">
import { IconMenu2, IconSearch, IconBell, IconUser } from '@tabler/icons-vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';
import { computed, onMounted } from 'vue';

const emit = defineEmits<{
   toggleSidebar: [];
}>();

const authStore = useAuthStore();
const router = useRouter();

const getUserDisplayName = computed(() => {
   const currentUser = authStore.user;

   if (!currentUser) {
      console.log('No user data available');
      return 'User';
   }


   // ลองใช้ nickname ก่อน
   if (currentUser.nickname && currentUser.nickname.trim()) {
      return currentUser.nickname.trim();
   }

   // ถ้าไม่มี nickname ลองรวม firstName กับ lastName
   if (currentUser.firstName && currentUser.lastName) {
      return `${currentUser.firstName} ${currentUser.lastName}`.trim();
   }

   // ถ้ามีแค่ firstName
   if (currentUser.firstName && currentUser.firstName.trim()) {
      return currentUser.firstName.trim();
   }

   // ถ้าไม่มีอะไรเลย ใช้ username
   return currentUser.username || 'User';
});
const toggleSidebar = () => {
   emit('toggleSidebar');
};

const handleLogout = async () => {
   await authStore.logout();
   router.push({ name: 'login' });
};


</script>

<template>
   <div class="navbar bg-base-100 shadow-md sticky top-0 z-50">
      <div class="flex-none">
         <button
            class="btn btn-square btn-ghost"
            @click="toggleSidebar"
            aria-label="Toggle sidebar"
         >
            <IconMenu2 :size="24" />
         </button>
      </div>
      <div class="flex-1">
         <RouterLink to="/" class="btn btn-ghost text-xl"> BMS System </RouterLink>
      </div>
      <div class="flex gap-2 items-center">
         <!-- Mode Toggle -->

         <!-- Notifications -->
         <div class="dropdown dropdown-end">
            <div tabindex="0" role="button" class="btn btn-ghost btn-circle">
               <div class="indicator">
                  <span class="">
                     <IconBell />
                  </span>
                  <span class="badge badge-xs badge-soft badge-warning indicator-item">99</span>
               </div>
            </div>
            <div
               tabindex="0"
               class="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
            >
               <div class="card-body">
                  <span class="text-lg font-bold">8 Items</span>
                  <span class="text-info">Subtotal: $999</span>
                  <div class="card-actions">
                     <button class="btn btn-primary btn-block">View cart</button>
                  </div>
               </div>
            </div>
         </div>

         <!-- User Menu -->
         <div class="dropdown dropdown-end">
            <div tabindex="0" role="button" class="btn btn-ghost gap-2 h-auto py-2 px-3">
               <div class="avatar">
                  <div class="w-10 rounded-full">
                     <img alt="User avatar" src="https://github.com/shadcn.png" />
                  </div>
               </div>
               <div class="flex flex-col items-start">
                  <span class="font-bold text-sm">{{ getUserDisplayName }}</span>
                  <span v-if="authStore.user?.positionName" class="text-xs text-base-content/70">
                     {{ authStore.user.positionName }}
                  </span>
               </div>
            </div>

            <ul
               tabindex="-1"
               class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
               <li>
                  <a class="">
                     <span class="font-bold">👤</span>
                     <span> Profile </span>
                  </a>
               </li>
               <li>
                  <a><span>⚙️</span> <span>Settings</span></a>
               </li>
               <li>
                  <a @click="handleLogout" class="hover:bg-error/10 text-error font-medium">
                     <span class="">🚪</span>
                     <span class="">Logout</span></a
                  >
               </li>
            </ul>
         </div>
      </div>
   </div>
</template>
