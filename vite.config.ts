import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
   plugins: [tailwindcss(), vue(), vueDevTools()],
   resolve: {
      alias: {
         '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
   },
   build: {
      outDir: '../deploy/wwwroot', // ตั้งค่าโฟลเดอร์ปลายทางที่ต้องการ
   },
   server: {
      proxy: {
         '/api': {
            target: 'http://localhost:5126',
            changeOrigin: true,
            secure: false,
            // ไม่ rewrite เพราะ backend มี /api prefix อยู่แล้ว
         },
      },
   },
});
