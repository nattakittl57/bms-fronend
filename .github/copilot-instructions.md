
# Frontend Project Instructions

เอกสารนี้ใช้กำหนดแนวทางการพัฒนา frontend ของโปรเจกต์  
เพื่อให้โค้ดมีทิศทางเดียวกัน อ่านง่าย และให้ Copilot สร้างโค้ดได้ตรงตามมาตรฐานของโปรเจกต์

---

## Technology Stack

Frontend พัฒนาโดยใช้ Vue 3 ร่วมกับ Vite และ Tailwind CSS  
สำหรับการจัดการ state ใช้ Pinia, routing ใช้ Vue Router  
การสื่อสารกับ API ใช้ Axios  
การจัดการ form และ validation ใช้ Vee-Validate  
ควบคุมคุณภาพโค้ดด้วย ESLint และ Prettier

UI Framework ใช้ daisyUI เวอร์ชัน 5.5.18

หากมี package ที่จำเป็นต่อการพัฒนาแต่ไม่ได้อยู่ในรายการข้างต้น
สามารถติดตั้งเพิ่มเติมได้ตามความเหมาะสมของงาน

Backend พัฒนาโดยใช้ .NET Core 10 (Web API)  
เชื่อมต่อฐานข้อมูลด้วย Entity Framework Core และใช้ SQL Server เป็นฐานข้อมูลหลัก

---

## UI & Design

### Layout & Responsive
- ใช้ Tailwind CSS ร่วมกับ daisyUI ในการออกแบบหน้าเว็บ
- หน้าเว็บต้องรองรับการแสดงผลทั้งบนมือถือและเดสก์ท็อป
- ใช้ component ของ daisyUI ให้มากที่สุดเพื่อความรวดเร็วในการพัฒนา

### Theme
- ใช้ daisyUI theme: `retro` (light) และ `night` (dark)
- รองรับ dark mode โดยใช้ `data-theme`

---

## Form & Validation
- รูปแบบฟอร์มต้องสอดคล้องกับ daisyUI
- ใช้ vee-validate ร่วมกับ Zod ในการตรวจสอบความถูกต้องของข้อมูล
- แสดงข้อความ error ใต้ input ด้วย class `text-error text-sm`
- ห้ามใช้ validation library อื่นนอกจาก vee-validate และ Zod
- ห้ามสร้าง validation logic เองใน component ให้ใช้ vee-validate และ Zod เท่านั้น
- layout ของฟอร์มต้องเป็นไปตามมาตรฐานของ daisyUI เช่น ใช้ `fieldset` หรือ `form-control` หรือ `label` อย่างถูกต้อง
- layout ขนาดจอคอมพิวเตอร์และมือถือต้องเหมาะสม เช่น ใช้ `grid` หรือ `flex` เพื่อจัดวาง input ให้สวยงาม

### Input Style
- ใช้ class ของ daisyUI ในการสร้าง form input เช่น `input`, `select`, `textarea`

### Validation Rules
- ใช้ vee-validate ร่วมกับ Zod
- ใช้ `<Form>`, `<Field>` และ `<ErrorMessage>`
- แสดงข้อความ error ใต้ input ด้วย class `text-error text-sm`

---

## Project structure
- src/
    - components/        # reusable components
    - views/             # page-level components
    - layouts/           # layout components
    - stores/            # pinia stores
    - services/          # axios api services
    - composables/       # reusable composables
    - utils/             # helper functions
    - libs/              # third-party libraries wrappers

---

## View Structure Rule

- ทุกครั้งที่สร้างไฟล์ประเภท View (เช่น xxxView.vue)
- ให้สร้างเป็นโฟลเดอร์ ไม่ใช่ไฟล์เดี่ยว

### Rules
1. ไฟล์ View หลักทำหน้าที่เฉพาะ layout และ orchestration เท่านั้น
2. ห้ามใส่ dialog / modal / popup logic ไว้ใน View หลัก
3. Dialog ทุกตัวต้องแยกเป็น component ในโฟลเดอร์ `components/`
4. State และ business logic ของ dialog ให้แยกไปไว้ใน `composables/`
5. View หลัก import และเรียกใช้งาน dialog เท่านั้น ห้ามมี logic ซ้ำ

### Example
If creating `UserManagementView.vue`

- Create folder `UserManagement/`
- Place main view file inside the folder
- Separate manage dialog into its own component

---

## API & Axios (Proxy-based)
- Frontend ต้องเรียก API ผ่าน proxy server เท่านั้น
- ห้ามเรียก .NET Core API โดยตรงจาก frontend
- ใช้ axios instance กลางใน `services/http.ts`
- Base URL ของ axios ต้องชี้ไปที่ proxy เช่น `/api`
- Proxy เป็นผู้ forward request ไปยัง backend (.NET Core)
- จัดการ authorization header และ error handling ที่ proxy เป็นหลัก

## Axios usage rules
- ใช้ axios instance เดียวเท่านั้น
- ห้ามสร้าง axios ใหม่ใน component
- API แต่ละ feature ต้องแยกเป็น service file
- component เรียกได้เฉพาะ service เท่านั้น

## State management
- ใช้ Pinia สำหรับ global state เท่านั้น
- ห้ามเก็บ form state ระยะสั้นไว้ใน Pinia
- Store หนึ่งรับผิดชอบหนึ่ง domain

## Code quality
- โค้ดต้องผ่าน ESLint โดยไม่มี error
- Format ตาม Prettier
- ห้ามใช้ any ถ้าไม่จำเป็น

---

## Output Rules (Strict)

### Required
- แก้ไขหรือสร้างได้เฉพาะไฟล์ที่ผู้ใช้ระบุเท่านั้น
- หากผู้ใช้ไม่ได้ระบุไฟล์ ห้ามสร้างไฟล์ใหม่ทุกชนิด
- หากจำเป็นต้องอธิบาย ให้ใช้ comment สั้น ๆ ในไฟล์เดิมเท่านั้น

### Forbidden
- ห้ามสร้างไฟล์ใหม่ทุกชนิด (รวมถึง `.md`)
- ห้ามสร้างเอกสารประกอบ เช่น README, docs, notes
- ห้ามอธิบายนอกไฟล์โค้ด

## File Modification Rules

- อนุญาตให้แก้ไขเฉพาะไฟล์:
  - `.vue`
  - `.ts`
  - `.js`
  - `.css`
- นอกเหนือจากนี้ถือว่า forbidden

## Absolute Rules
- หาก rule ใดขัดแย้งกัน ให้ยึด Output Rules เป็นหลัก

---

## Import Path Rules
- ให้ใช้ path alias (@/) สำหรับ import ทุกกรณี
- ห้ามใช้ relative path เช่น ../ หรือ ../../

---

## Client Storage Rules

### Forbidden
- ห้ามเก็บ token หรือข้อมูลลับใน localStorage

### Allowed
- เก็บเฉพาะ UI state และข้อมูลที่ไม่ sensitive

### Preferred
- ใช้ HttpOnly cookie สำหรับ auth
- เก็บ user data ใน memory (Pinia)

---

## Icon โปรเจกต์ใช้ไอคอนจาก tabler/icons-vue
- ใช้ไอคอนจากไลบรารี tabler/icons-vue เท่านั้น
- ห้ามใช้ไอคอนจากแหล่งอื่น
- ติดตั้งไอคอนที่จำเป็นผ่าน npm
- ไม่สร้างไฟล์ไอคอนเอง
- ตัวอย่างเช่น:
```typescript
import { IconHome } from '@tabler/icons-vue';
```

### อนุญาตให้ใช้ไอคอนที่เป็น imoji ได้
- หากต้องการใช้ไอคอนที่ไม่อยู่ใน tabler/icons-vue
- ต้องเป็น imoji ที่เป็น Unicode เท่านั้น
- ห้ามใช้ไอคอนจากไลบรารีอื่นที่ไม่ใช่ imoji

---