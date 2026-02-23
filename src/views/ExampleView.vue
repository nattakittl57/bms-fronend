<!-- Example component showing how to use the layout in a new view -->
<template>
  <div>
    <!-- Page Header -->
    <div class="mb-6">
      <h1 class="text-3xl font-bold mb-2">ชื่อหน้า</h1>
      <p class="text-base-content/70">คำอธิบายหน้า</p>
    </div>

    <!-- Breadcrumbs (Optional) -->
    <div class="text-sm breadcrumbs mb-6">
      <ul>
        <li><a>หน้าหลัก</a></li>
        <li><a>เมนูหลัก</a></li>
        <li>หน้าปัจจุบัน</li>
      </ul>
    </div>

    <!-- Content -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Card Example -->
      <div class="card bg-base-200 shadow-xl">
        <div class="card-body">
          <h2 class="card-title">
            <IconSquare :size="24" />
            หัวข้อการ์ด
          </h2>
          <p>เนื้อหาของการ์ด</p>
          <div class="card-actions justify-end">
            <button class="btn btn-primary">ดำเนินการ</button>
          </div>
        </div>
      </div>

      <!-- Stats Example -->
      <div class="stats shadow">
        <div class="stat">
          <div class="stat-figure text-primary">
            <IconChartBar :size="32" />
          </div>
          <div class="stat-title">สถิติ</div>
          <div class="stat-value">1,234</div>
          <div class="stat-desc">คำอธิบาย</div>
        </div>
      </div>
    </div>

    <!-- Table Example -->
    <div class="card bg-base-200 shadow-xl mt-6">
      <div class="card-body">
        <h2 class="card-title">
          <IconTable :size="24" />
          ตารางข้อมูล
        </h2>
        <div class="overflow-x-auto">
          <table class="table">
            <thead>
              <tr>
                <th>#</th>
                <th>ชื่อ</th>
                <th>สถานะ</th>
                <th>การดำเนินการ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>ข้อมูล 1</td>
                <td><span class="badge badge-success">สำเร็จ</span></td>
                <td>
                  <button class="btn btn-sm btn-ghost">
                    <IconEdit :size="16" />
                  </button>
                  <button class="btn btn-sm btn-ghost">
                    <IconTrash :size="16" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  IconSquare,
  IconChartBar,
  IconTable,
  IconEdit,
  IconTrash,
} from '@tabler/icons-vue';

// Your component logic here
</script>

