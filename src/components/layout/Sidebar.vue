<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { getIconComponent } from '@/utils/iconMapper';
import type { MenuWithPermissionDto } from '@/services/auth';

interface TransformedMenu {
   title: string;
   route: string;
   icon: ReturnType<typeof getIconComponent>;
   open?: boolean;
   children?: TransformedMenu[];
   [key: string]: unknown;
}

interface Props {
   isOpen: boolean;
}

defineProps<Props>();

const authStore = useAuthStore();
const route = useRoute();

// ฟังก์ชันตรวจสอบว่า current route ตรงกับ menu route (รองรับ route ย่อย)
const isExactOrChildRoute = (menuRoute: string): boolean => {
   if (!menuRoute || menuRoute === '#') return false;

   const currentPath = route.path;

   // ตรวจสอบ exact match
   if (currentPath === menuRoute) return true;

   // ตรวจสอบว่าเป็น child route หรือไม่
   // เช่น /program/create หรือ /program/edit ต้องทำให้ /program เป็น Active
   // ใช้ menuRoute + '/' เพื่อป้องกัน false positive เช่น /program-entry ไม่ควร match กับ /program
   return currentPath.startsWith(menuRoute + '/');
};

// ฟังก์ชันตรวจสอบว่า menu นี้หรือ children ใดๆ มี Active route หรือไม่ (recursive)
const isActiveOrHasActiveChild = (menuItem: TransformedMenu): boolean => {
   // ตรวจสอบ menu ปัจจุบัน
   if (isExactOrChildRoute(menuItem.route)) return true;

   // ตรวจสอบ children แบบ recursive
   if (menuItem.children && menuItem.children.length > 0) {
      return menuItem.children.some((child) => isActiveOrHasActiveChild(child));
   }

   return false;
};

// ฟังก์ชัน recursive สำหรับแปลง menu และ children ทุกระดับ
const transformMenu = (menu: MenuWithPermissionDto): TransformedMenu => {
   // แปลง menuCode เป็น route path ถ้าไม่มี route
   const menuRoute =
      menu.route ||
      (menu.menuCode
         ? `/${menu.menuCode
              .replace(/([A-Z])/g, '-$1')
              .toLowerCase()
              .replace(/^-/, '')}`
         : '#');

   return {
      ...menu,
      route: menuRoute, // เพิ่ม route property
      icon: getIconComponent(menu.icon),
      children: menu.children
         ?.filter((child) => child.canview > 0)
         .map((child) => transformMenu(child)), // เรียกซ้ำเพื่อรองรับหลายระดับ
   };
};

// แปลง MenuWithPermissionDto จาก backend เป็น MenuItem สำหรับ template
const menuItems = computed(() => {
   const menus = authStore.menus
      .filter((menu) => menu.canview > 0) // แสดงเฉพาะเมนูที่มีสิทธิ์ดู
      .map((menu) => transformMenu(menu));

   return menus;
});
</script>

<template>
   <aside
      :class="[
         'fixed left-0 top-16 h-[calc(100vh-4rem)] bg-base-100 shadow-lg transition-all duration-300 z-40',
         isOpen ? 'w-64' : 'w-0',
      ]"
      style="overflow: hidden"
   >
      <div class="w-64 h-full flex flex-col overflow-hidden">
         <!-- Menu List with Vertical Scrollbar -->
         <ul class="flex-1 menu menu-xs p-4 gap-1 w-full overflow-y-auto overflow-x-hidden">
            <template v-for="item in menuItems" :key="item.title">
               <!-- Menu item with children (collapsible) -->
               <li v-if="item.children && item.children.length > 0">
                  <details :open="item.open || isActiveOrHasActiveChild(item)">
                     <summary
                        :class="{
                           'bg-primary text-primary-content': isActiveOrHasActiveChild(item),
                        }"
                     >
                        <component :is="item.icon" :size="18" />
                        {{ item.title }}
                     </summary>
                     <ul>
                        <template v-for="child in item.children" :key="child.title">
                           <!-- Level 2: Menu item with children (3rd level) -->
                           <li v-if="child.children && child.children.length > 0">
                              <details :open="child.open || isActiveOrHasActiveChild(child)">
                                 <summary
                                    :class="{
                                       'bg-primary/80 text-primary-content':
                                          isActiveOrHasActiveChild(child),
                                    }"
                                 >
                                    <component :is="child.icon" :size="18" />
                                    {{ child.title }}
                                 </summary>
                                 <ul>
                                    <li
                                       v-for="grandchild in child.children"
                                       :key="grandchild.title"
                                    >
                                       <router-link
                                          :to="grandchild.route || '#'"
                                          :class="{
                                             'bg-primary/60 text-primary-content':
                                                isExactOrChildRoute(grandchild.route),
                                          }"
                                       >
                                          <component :is="grandchild.icon" :size="18" />
                                          {{ grandchild.title }}
                                       </router-link>
                                    </li>
                                 </ul>
                              </details>
                           </li>

                           <!-- Level 2: Menu item without children -->
                           <li v-else>
                              <router-link
                                 :to="child.route || '#'"
                                 :class="{
                                    'bg-primary/80 text-primary-content': isExactOrChildRoute(
                                       child.route,
                                    ),
                                 }"
                              >
                                 <component :is="child.icon" :size="18" />
                                 {{ child.title }}
                              </router-link>
                           </li>
                        </template>
                     </ul>
                  </details>
               </li>

               <!-- Menu item without children -->
               <li v-else>
                  <router-link
                     :to="item.route || '#'"
                     class="whitespace-nowrap"
                     :class="{
                        'bg-primary text-primary-content': isExactOrChildRoute(item.route),
                     }"
                  >
                     <component :is="item.icon" :size="18" />
                     {{ item.title }}
                  </router-link>
               </li>
            </template>
         </ul>

         <!-- Sidebar Footer -->
         <div class="p-4 border-t border-base-300 shrink-0">
            <div class="text-xs text-base-content/70">
               <p>Version 1.0.0</p>
               <p>© 2025 BMS System</p>
            </div>
         </div>
      </div>
   </aside>
</template>

<style scoped>
/* Override DaisyUI menu to always display vertically and prevent horizontal shift */
.menu {
   display: flex !important;
   flex-direction: column !important;
   flex-wrap: nowrap !important;
   width: 100% !important;
}

/* Force all list items to be vertical and not wrap */
.menu :deep(li) {
   display: flex !important;
   flex-direction: column !important;
   flex-wrap: nowrap !important;
   flex-shrink: 0 !important;
   width: 100% !important;
}

/* Force nested ul to be vertical (not flyout/dropdown) */
.menu :deep(li > ul),
.menu :deep(li ul) {
   position: relative !important;
   display: flex !important;
   flex-direction: column !important;
   flex-wrap: nowrap !important;
   white-space: normal !important;
   margin-inline-start: 1rem !important;
   padding-inline-start: 0.5rem !important;
   width: auto !important;
}

/* Prevent horizontal overflow from details */
.menu :deep(details) {
   width: 100% !important;
   overflow: visible !important;
}

.menu :deep(details > summary) {
   width: 100% !important;
}

.menu :deep(details[open] > summary) {
   margin-bottom: 0.25rem;
}

/* Custom Scrollbar Styling */
.menu::-webkit-scrollbar {
   width: 6px;
}

.menu::-webkit-scrollbar-track {
   background: transparent;
}

.menu::-webkit-scrollbar-thumb {
   background-color: oklch(var(--bc) / 0.2);
   border-radius: 3px;
}

.menu::-webkit-scrollbar-thumb:hover {
   background-color: oklch(var(--bc) / 0.3);
}

/* Firefox */
.menu {
   scrollbar-width: thin;
   scrollbar-color: oklch(var(--bc) / 0.2) transparent;
}
</style>
