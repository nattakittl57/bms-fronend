<template>
  <div>
    <h1 class="text-3xl font-bold mb-6">แดชบอร์ด</h1>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <div class="stats shadow">
        <div class="stat">
          <div class="stat-figure text-primary">
            <IconUsers :size="32" />
          </div>
          <div class="stat-title">ผู้ใช้งาน</div>
          <div class="stat-value text-primary">2,586</div>
          <div class="stat-desc">เพิ่มขึ้น 21% จากเดือนที่แล้ว</div>
        </div>
      </div>

      <div class="stats shadow">
        <div class="stat">
          <div class="stat-figure text-secondary">
            <IconShoppingCart :size="32" />
          </div>
          <div class="stat-title">คำสั่งซื้อ</div>
          <div class="stat-value text-secondary">4,200</div>
          <div class="stat-desc">เพิ่มขึ้น 12% จากเดือนที่แล้ว</div>
        </div>
      </div>

      <div class="stats shadow">
        <div class="stat">
          <div class="stat-figure text-accent">
            <IconCurrencyDollar :size="32" />
          </div>
          <div class="stat-title">รายได้</div>
          <div class="stat-value text-accent">89,400</div>
          <div class="stat-desc">เพิ่มขึ้น 14% จากเดือนที่แล้ว</div>
        </div>
      </div>

      <div class="stats shadow">
        <div class="stat">
          <div class="stat-figure text-info">
            <IconPackage :size="32" />
          </div>
          <div class="stat-title">สินค้า</div>
          <div class="stat-value text-info">1,200</div>
          <div class="stat-desc">มีสินค้าใหม่ 89 รายการ</div>
        </div>
      </div>
    </div>

    <!-- Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Recent Activity -->
      <div class="lg:col-span-2">
        <div class="card bg-base-200 shadow-xl">
          <div class="card-body">
            <h2 class="card-title">
              <IconActivity :size="24" />
              กิจกรรมล่าสุด
            </h2>
            <div class="overflow-x-auto">
              <table class="table">
                <thead>
                  <tr>
                    <th>เวลา</th>
                    <th>ผู้ใช้งาน</th>
                    <th>กิจกรรม</th>
                    <th>สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>10:30</td>
                    <td>สมชาย</td>
                    <td>สร้างคำสั่งซื้อ #1234</td>
                    <td><span class="badge badge-success">สำเร็จ</span></td>
                  </tr>
                  <tr>
                    <td>10:15</td>
                    <td>สมหญิง</td>
                    <td>แก้ไขข้อมูลสินค้า</td>
                    <td><span class="badge badge-info">กำลังดำเนินการ</span></td>
                  </tr>
                  <tr>
                    <td>09:45</td>
                    <td>บุญมา</td>
                    <td>เพิ่มผู้ใช้งานใหม่</td>
                    <td><span class="badge badge-success">สำเร็จ</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div>
        <div class="card bg-base-200 shadow-xl">
          <div class="card-body">
            <h2 class="card-title">
              <IconBolt :size="24" />
              การดำเนินการด่วน
            </h2>
            <div class="flex flex-col gap-2">
              <button class="btn btn-primary">
                <IconPlus :size="20" />
                สร้างคำสั่งซื้อ
              </button>
              <button class="btn btn-secondary">
                <IconUserPlus :size="20" />
                เพิ่มผู้ใช้งาน
              </button>
              <button class="btn btn-accent">
                <IconFileText :size="20" />
                สร้างรายงาน
              </button>
              <button class="btn btn-info">
                <IconSettings :size="20" />
                ตั้งค่าระบบ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconUsers,
  IconShoppingCart,
  IconCurrencyDollar,
  IconPackage,
  IconActivity,
  IconBolt,
  IconPlus,
  IconUserPlus,
  IconFileText,
  IconSettings,
} from '@tabler/icons-vue';
</script>

