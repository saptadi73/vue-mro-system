<template>
  <div>
    <!-- Start Side Bar -->
    <div
      :class="{
        'w-14': !isiSidebar,
        'w-60': isiSidebar,
      }"
      class="z-10 bg-gradient-to-r font-Poppins from-purple-200 to-slate-100 pl-3 h-[100vh] w-14 transition-transform duration-500 relative"
    >
      <span
        @click="openSidebar"
        class="material-icons transition-transform duration-500 cursor-pointer bg-purple-700 text-white border border-purple-800 rounded-full absolute -right-3 top-9"
        :class="{
          'rotate-180': !isiSidebar,
          'rotate-0': isiSidebar,
        }"
        >arrow_back</span
      >
      <div
        class="flex items-center bg-gradient-to-r from-purple-200 to-white rounded-r-lg space-x-2"
      >
        <img src="../assets/images/logo/logo_mro.png" class="w-10 h-10" />
        <h1 v-if="isiSidebar" class="font-Poppins ml-5 text-xl">
          <span class="font-semibold text-[#033b3c]">MRO</span
          ><span class="font-semibold text-[#2b94f1]">SYSTEM</span>
        </h1>
      </div>
      <div class="flex items-center cursor-pointer ml-3 mt-6">
        <router-link to="/dashboard">
          <span class="material-icons text-[#033b3c] w-12 h-12">dashboard</span>
          <span v-if="isiSidebar" class="text-blue-600 text-base"
            >Dashboard</span
          ></router-link
        >
      </div>
      <div v-for="menu in menus" :key="menu.title" class="mt-4">
        <div class="flex justify-between hover:bg-slate-100 rounded-md">
          <div
            @click="toggleSubmenu(menu)"
            class="flex items-center cursor-pointer ml-3 mt-4"
          >
            <span class="material-icons text-[#033b3c]">{{ menu.icon }}</span>
            <span v-if="isiSidebar" class="ml-2 text-blue-600">{{
              menu.title
            }}</span>
          </div>
          <span
            v-if="isiSidebar && menu.submenu"
            :class="{
              'rotate-180': menu.submenu && menu.open,
              'rotate-0': !menu.submenu && menu.open,
            }"
            class="material-icons text-blue-600 right-2 mt-4"
            >arrow_drop_down</span
          >
        </div>

        <ul
          v-if="menu.open && menu.submenu && isiSidebar"
          class="text-[#0824a1] bg-yellow-200 rounded-md ml-6 z-10"
        >
          <li
            v-for="sub in menu.submenu"
            :key="sub.name"
            class="hover:bg-slate-100 hover:font-semibold p-1"
          >
            <RouterLink :to="sub.path" class="block">{{ sub.name }}</RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { RouterLink } from "vue-router";

export default {
  data() {
    return {
      isiSidebar: false,
      menus: [
        {
          title: "Aircraft",
          icon: "flight",
          submenu: [
            {
              name: "Aircraft List",
              path: "/aircraft/list",
            },
            {
              name: "Aircraft Registration",
              path: "/aircraft/new",
            },
          ],
          open: false,
        },
        {
          title: "Maintenance",
          path: "/maintenance-request",
          icon: "settings",
          submenu: [
            {
              name: "List",
              path: "/maintenance-request/list",
            },
             {
              name: "Maintenance Calendar",
              path: "/aircraft/calendar",
            },
            {
              name: "New Request",
              path: "/maintenance-request/new",
            },
          ],
          open: false,
        },
        {
          title: "Work Orders",
          path: "/workorder",
          icon: "receipt",
          submenu: [
            {
              path: "/workorder/list",
              name: "Work Order List",
            },
            {
              name: "Component",
              path: "/aircraft/components",
            },
          ],
          open: false,
        },
        {
          title: "Purchase Orders",
          path: "/purchase-order",
          icon: "shopping_cart",
          submenu: [
            {
              path: "/purchase-order/list",
              name: "PO List",
            },
            {
              name: "New PO",
              path: "/purchase-order/new",
            },
            {
              name: "Vendor List",
              path: "/vendor/list",
            },
          ],
          open: false,
        },
        {
          title: "Expenses",
          path: "/expense",
          icon: "account_balance_wallet",
          submenu: [
            {
              path: "/expense/list",
              name: "Expense List",
            },
            {
              name: "New Expense",
              path: "/expense/new",
            },
          ],
          open: false,
        },
        {
          title: "Financial Reports",
          path: "/financial",
          icon: "assessment",
          submenu: [
            {
              path: "/financial/list",
              name: "View Reports",
            },
             {
              path: "/budget-management/view",
              name: "Budget & Forecasting",
            },
          ],
          open: false,
        },
      ],
    };
  },
  methods: {
    openSidebar() {
      this.isiSidebar = !this.isiSidebar;
    },

    toggleSubmenu(menu) {
      menu.open = !menu.open;
    },
  },
};
</script>

<style scoped>
@media (max-width: 768px) {
  .w-64 {
    width: 100%;
  }
}
</style>
