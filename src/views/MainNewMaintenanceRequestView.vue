<template>
  <div class="flex h-screen bg-gray-50">
    <SidebarJoss />
    <div class="flex-1 flex flex-col overflow-hidden">
      <NavbarMain />
      <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gradient-to-br from-slate-50 via-red-50 to-pink-50">
        <NewMaintenanceRequestForm />
      </main>
    </div>
  </div>
</template>

<script setup>
import SidebarJoss from '../components/SidebarJoss.vue';
import NavbarMain from '../components/NavbarMain.vue';
import NewMaintenanceRequestForm from '../maintenance-request/NewMaintenanceRequestForm.vue';
</script>
