<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
    <div class="flex">
      <SidebarMain />
      <div class="flex-1">
        <NavbarMain />
        <div class="p-6">
          <!-- Page Header -->
          <div class="mb-6">
            <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              MRO Dashboard
            </h1>
            <p class="text-gray-600 mt-1">Maintenance, Repair & Overhaul Operations Overview</p>
          </div>
          
          <!-- Dashboard Component -->
          <AircraftDashboard />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import NavbarMain from '../components/NavBarPreline.vue';
import SidebarMain from '../components/SidebarJoss.vue';
import AircraftDashboard from '../components/AircraftDashboard.vue';
</script>

<style scoped>
/* Additional styles if needed */
</style>
