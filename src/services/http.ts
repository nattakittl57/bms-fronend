import axios, { type AxiosError, type InternalAxiosRequestConfig, type AxiosResponse } from 'axios'
import router from '@/router'

const http = axios.create({
   baseURL: '/api',
   timeout: 10000,
   headers: {
      'Content-Type': 'application/json',
   },
})

// Request interceptor
http.interceptors.request.use(
   (config: InternalAxiosRequestConfig) => {
      // ดึง JWT token จาก localStorage และเพิ่มใน Authorization header
      const token = localStorage.getItem('token')
      if (token && token !== 'undefined' && token !== 'null') {
         config.headers.Authorization = `Bearer ${token}`
      }
      return config
   },
   (error: AxiosError) => {
      return Promise.reject(error)
   },
)

// Response interceptor
http.interceptors.response.use(
   (response: AxiosResponse) => {
      return response
   },
   async (error: AxiosError) => {
      // ถ้าเป็น 401 Unauthorized - JWT token หมดอายุหรือไม่ valid
      if (error.response?.status === 401) {
         // ลบ token และ redirect ไป login
         localStorage.removeItem('token')
         localStorage.removeItem('user')

         // เช็คว่าไม่ได้อยู่ที่หน้า login แล้ว
         if (router.currentRoute.value.name !== 'login') {
            router.push({ name: 'login' })
         }
      }

      return Promise.reject(error)
   },
)

export default http
