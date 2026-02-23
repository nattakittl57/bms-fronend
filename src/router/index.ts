import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import { useAuthStore } from '@/stores/auth.ts';
import MainLayout from '@/components/layout/MainLayout.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import type { MenuWithPermissionDto } from '@/services/auth';


// Helper function to register dynamic routes from menus
function registerDynamicRoutes(menus: MenuWithPermissionDto[]) {
   const mainLayoutRoute = router.getRoutes().find(r => r.name === 'MainLayout');
   if (!mainLayoutRoute) return;

   menus.forEach(module => {
      // Register module route if it has menuCode
      if (module.menuCode && !router.hasRoute(module.menuCode)) {
         router.addRoute('MainLayout', {
            path: module.menuCode.toLowerCase().replace(/([A-Z])/g, '-$1').replace(/^-/, ''),
            name: module.menuCode,
            component: () => import('../views/DefaultView.vue'),
         });
      }

      // Register child routes
      if (module.children && module.children.length > 0) {
         module.children.forEach(child => {
            if (child.menuCode && !router.hasRoute(child.menuCode)) {
               router.addRoute('MainLayout', {
                  path: child.menuCode.toLowerCase().replace(/([A-Z])/g, '-$1').replace(/^-/, ''),
                  name: child.menuCode,
                  component: () => import('../views/DefaultView.vue'),
               });
            }
         });
      }
   });
}

const router = createRouter({
   history: createWebHistory(import.meta.env.BASE_URL),
   routes: [
      {
         path: '/login',
         name: 'login',
         component: () => import('../views/auth/LoginView.vue'),
         meta: { requiresGuest: true },
      },
      {
         path: '/',
         name: 'MainLayout',
         component: MainLayout,
         meta: { requiresAuth: true },
         children: [
            {
               path: '',
               name: 'home',
               component: HomeView,
            },
            {
               path: 'about',
               name: 'about',
               // route level code-splitting
               // this generates a separate chunk (About.[hash].js) for this route
               // which is lazy-loaded when the route is visited.
               component: () => import('../views/AboutView.vue'),
            },
            {
               path: 'program-group',
               name: 'ProgramGroup',
               component: () => import('../views/ProgramGroupView.vue'),
            },
            {
               path: 'program-entry',
               name: 'ProgramEntry',
               component: () => import('../views/ProgramEntryView.vue'),
            },
            {
               path: 'manage-workgroup',
               name: 'ManageWorkgroup',
               component: () => import('@/views/manage-workgroup/ListView.vue'),
            },
            {
               path: 'manage-workgroup/create',
               name: 'ManageWorkgroupCreate',
               component: () => import('@/views/manage-workgroup/ManageView.vue'),
            },
            {
               path: 'manage-workgroup/edit/:id',
               name: 'ManageWorkgroupEdit',
               component: () => import('@/views/manage-workgroup/ManageView.vue'),
            },
            {
               path: ':pathMatch(.*)*',
               name: 'not-found',
               component: NotFoundView,
            },
         ],
      },
   ],
});

// Navigation guard
router.beforeEach(async (to, from, next) => {
   const authStore = useAuthStore();

   // ถ้าหน้าต้องการให้เป็น guest เท่านั้น (เช่น login page)
   if (to.meta.requiresGuest && authStore.isAuthenticated) {
      // ถ้า login แล้วพยายามเข้าหน้า login ให้ redirect ไปหน้า home
      next({ name: 'home' });
      return;
   }

   // ถ้าหน้าต้องการ authentication
   if (to.meta.requiresAuth) {
      // ตรวจสอบว่ามี token หรือไม่
      if (!authStore.token) {
         next({ name: 'login' });
         return;
      }

      // ถ้ามี token แต่ยังไม่ได้ verify (เช่นตอน refresh หน้า) ให้ verify ก่อน
      if (!authStore.isTokenVerified) {
         try {
            await authStore.verifyToken();
            // โหลดเมนูถ้ายังไม่มี
            if (authStore.menus.length === 0) {
               try {
                  await authStore.getMenus();
                  // Register dynamic routes from menus
                  registerDynamicRoutes(authStore.menus);
               } catch (menuError) {
                  console.error('Failed to load menus:', menuError);
               }
            } else {
               // Register dynamic routes from cached menus
               registerDynamicRoutes(authStore.menus);
            }
            next();
         } catch (error) {
            // ถ้า token ไม่ valid หรือหมดอายุ จะถูก clear ใน verifyToken แล้ว
            next({ name: 'login' });
         }
         return;
      }

      next();
      return;
   }

   next();
});

export { registerDynamicRoutes };
export default router;
