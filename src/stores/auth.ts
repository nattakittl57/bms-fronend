import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService, type LoginRequest, type UserInfo, type MenuWithPermissionDto } from '@/services/auth';

export const useAuthStore = defineStore('auth', () => {
   // โหลด user data และ token จาก localStorage ตั้งแต่ตอนสร้าง store
   // localStorage จะไม่หายเมื่อปิด tab (ต่างจาก sessionStorage)
   const storedUser = localStorage.getItem('user');
   const storedToken = localStorage.getItem('token');
   const storedMenus = localStorage.getItem('menus');

   // ตรวจสอบและ parse ค่าอย่างปลอดภัย
   let initialUser: UserInfo | null = null;
   let initialToken: string | null = null;
   let initialMenus: MenuWithPermissionDto[] = [];

   if (storedToken && storedToken !== 'undefined' && storedToken !== 'null') {
      initialToken = storedToken;
   }

   if (storedUser && storedUser !== 'undefined' && storedUser !== 'null') {
      try {
         initialUser = JSON.parse(storedUser);
      } catch (error) {
         console.error('Failed to parse stored user:', error);
         // ถ้า parse ไม่ได้ ให้ลบข้อมูลเก่าออก
         localStorage.removeItem('user');
      }
   }

   if (storedMenus && storedMenus !== 'undefined' && storedMenus !== 'null') {
      try {
         initialMenus = JSON.parse(storedMenus);
      } catch (error) {
         console.error('Failed to parse stored menus:', error);
         localStorage.removeItem('menus');
      }
   }

   const user = ref<UserInfo | null>(initialUser);
   const token = ref<string | null>(initialToken);
   const isTokenVerified = ref<boolean>(false);
   const menus = ref<MenuWithPermissionDto[]>(initialMenus);

   // ตรวจสอบว่ามี token และ user หรือไม่
   const isLoggedIn = ref(!!initialToken && !!initialUser);

   // ใช้ isLoggedIn เป็นหลักในการตรวจสอบ auth
   const isAuthenticated = computed(() => isLoggedIn.value && !!token.value);

   async function login(credentials: LoginRequest) {
      try {
         const response = await authService.login(credentials);

         // เก็บ user data และ JWT token ใน localStorage
         user.value = {
            pbmsUserId: response.data.userId,
            cmpId: response.data.cmpId,
            companyName: response.data.companyName,
            usertypeId: response.data.usertypeId,
            username: response.data.username,
            firstName: response.data.firstName,
            lastName: response.data.lastName,
            nickname: response.data.nickname,
            email: response.data.email,
            positionName: response.data.positionName,
         };
         token.value = response.data.token;
         isLoggedIn.value = true;
         isTokenVerified.value = true; // token ใหม่จาก login ถือว่า verified แล้ว

         localStorage.setItem('user', JSON.stringify(user.value));
         localStorage.setItem('token', response.data.token);

         return response.data;
      } catch (error) {
         console.error('Login error:', error);
         throw error;
      }
   }

   async function logout() {
      try {
         await authService.logout();
      } catch (error) {
         console.error('Logout error:', error);
      } finally {
         clearAuth();
      }
   }

   function clearAuth() {
      // ลบ state ใน memory และ localStorage
      user.value = null;
      token.value = null;
      menus.value = [];
      isLoggedIn.value = false;
      isTokenVerified.value = false;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      localStorage.removeItem('menus');
   }

   async function verifyToken() {
      try {
         if (!token.value) {
            clearAuth();
            throw new Error('No token available');
         }
         const response = await authService.verifyToken();
         isTokenVerified.value = true;
         return response.data;
      } catch (error) {
         console.error('Token verification error:', error);
         clearAuth();
         throw error;
      }
   }

   async function getProfile() {
      try {
         const response = await authService.getProfile();
         // อัปเดต user data จาก backend
         if (response.data) {
            user.value = {
               pbmsUserId: response.data.userId,
               cmpId: response.data.cmpId,
               usertypeId: response.data.usertypeId,
               username: response.data.username,
               firstName: response.data.firstName,
               lastName: response.data.lastName,
               nickname: response.data.nickname,
               email: response.data.email,
               positionName: response.data.positionName,
            };
            localStorage.setItem('user', JSON.stringify(user.value));
         }
         return response.data;
      } catch (error) {
         console.error('Get profile error:', error);
         throw error;
      }
   }

   async function getMenus() {
      try {
         const response = await authService.getMenus();
         menus.value = response.data;
         // บันทึกเมนูลง localStorage เพื่อ cache
         localStorage.setItem('menus', JSON.stringify(response.data));
         return response.data;
      } catch (error) {
         console.error('Get menus error:', error);
         menus.value = [];
         throw error;
      }
   }

   return {
      user,
      token,
      isLoggedIn,
      isAuthenticated,
      isTokenVerified,
      menus,
      login,
      logout,
      clearAuth,
      verifyToken,
      getProfile,
      getMenus,
   };
});
