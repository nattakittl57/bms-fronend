<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import * as z from 'zod';
import { calcMD5 } from '@/utils/md5';

const router = useRouter();
const authStore = useAuthStore();

const isLoading = ref(false);
const errorMessage = ref('');

// Validation schema
const loginSchema = toTypedSchema(
   z.object({
      username: z.string().min(1, 'กรุณากรอก Username'),
      password: z.string().min(1, 'กรุณากรอก Password'),
   }),
);

const { defineField, handleSubmit, errors } = useForm({
   validationSchema: loginSchema,
   initialValues: {
      username: 'adminclicknext',
      password: '123456',
   },
});

const [username, usernameAttrs] = defineField('username');
const [password, passwordAttrs] = defineField('password');

const onSubmit = handleSubmit(async (values) => {
   isLoading.value = true;
   errorMessage.value = '';

   try {
      // เข้ารหัสรหัสผ่านด้วย MD5 ก่อนส่งไปหลังบ้าน
      const hashedPassword = calcMD5(values.password);

      await authStore.login({
         username: values.username,
         password: hashedPassword,
      });

      // โหลดเมนูหลังจาก login สำเร็จ
      try {
         await authStore.getMenus();
      } catch (menuError) {
         console.error('Failed to load menus after login:', menuError);
         // ไม่ block การเข้าสู่ระบบถึงแม้โหลดเมนูไม่สำเร็จ
      }

      router.push('/');
   } catch (error: any) {
      errorMessage.value =
         error.response?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง';
   } finally {
      isLoading.value = false;
   }
});
</script>

<template>
   <div
      class="flex min-h-screen items-center justify-center bg-base-200 px-4 py-12 sm:px-6 lg:px-8"
   >
      <div class="w-full max-w-md">
         <div class="card bg-base-100 shadow-xl">
            <div class="card-body">
               <h2 class="card-title mb-6 justify-center text-3xl font-bold">เข้าสู่ระบบ</h2>

               <!-- Error Alert -->
               <div v-if="errorMessage" class="alert alert-error mb-4">
                  <svg
                     xmlns="http://www.w3.org/2000/svg"
                     class="h-6 w-6 shrink-0 stroke-current"
                     fill="none"
                     viewBox="0 0 24 24"
                  >
                     <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                     />
                  </svg>
                  <span>{{ errorMessage }}</span>
               </div>

               <form @submit.prevent="onSubmit" class="space-y-4">
                  <!-- Username Field -->
                  <div class="form-control">
                     <label class="label" for="username">
                        <span class="label-text">Username</span>
                     </label>
                     <input
                        id="username"
                        v-model="username"
                        v-bind="usernameAttrs"
                        type="text"
                        placeholder="กรอก Username"
                        class="input input-bordered w-full"
                        :class="{ 'input-error': errors.username }"
                        :disabled="isLoading"
                     />
                     <label v-if="errors.username" class="label">
                        <span class="label-text-alt text-error">{{ errors.username }}</span>
                     </label>
                  </div>

                  <!-- Password Field -->
                  <div class="form-control">
                     <label class="label" for="password">
                        <span class="label-text">Password</span>
                     </label>
                     <input
                        id="password"
                        v-model="password"
                        v-bind="passwordAttrs"
                        type="password"
                        placeholder="กรอก Password"
                        class="input input-bordered w-full"
                        :class="{ 'input-error': errors.password }"
                        :disabled="isLoading"
                     />
                     <label v-if="errors.password" class="label">
                        <span class="label-text-alt text-error">{{ errors.password }}</span>
                     </label>
                  </div>

                  <!-- Submit Button -->
                  <div class="form-control mt-6">
                     <button type="submit" class="btn btn-primary w-full" :disabled="isLoading">
                        <span v-if="isLoading" class="loading loading-spinner"></span>
                        {{ isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ' }}
                     </button>
                  </div>
               </form>
            </div>
         </div>
      </div>
   </div>
</template>
