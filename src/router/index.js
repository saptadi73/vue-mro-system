import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("../views/MainMRODashboard.vue"),
      meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
    },
    {
      path: "/mro-dashboard",
      name: "mro_dashboard",
      component: () => import("../views/MainMRODashboard.vue"),
      meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
    },
    {
      path: "/chart",
      name: "chart",
      component: () => import("../components/IncomeExpenseChart.vue")
    },
    {
      path: "/main",
      name: "main",
      component: () => import("../views/MainLayoutView.vue"),
       meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
    },
    {
      path: "/menu",
      name: "menu",
      component: () => import("../views/MainPageLayout.vue"),
    },
    {
      path: "/form",
      name: "form",
      component: () => import("../views/MainFormSample.vue"),
    },
    {
      path: "/error",
      name: "error",
      component: () => import("../views/MainPageErrorView.vue"),
      children: [
        {
          name: "unauthorized",
          path: "unauthorized",
          component: () => import("../user/UnauthPage.vue"),
        },
        {
          name: "notfound",
          path: "notfound",
          component: () => import("../user/PageNotFaound.vue")
        },
        {
          path: "logout",
          name: "logout",
          component: () => import("../user/LogoutUser.vue"),
        },
        {
          path: "aktivasi/:id",
          name: "aktivasi",
          component: () => import("../profile/AktivasiUser.vue")
        },
      ],
    },
    {
      path: "/profile",
      name: "profile",
      component: () => import("../views/MainProfilePageView.vue"),
      children: [
        {
          path: "input",
          name: "input",
          component: () => import("../profile/IsiProfileEntity.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "input/polygon",
          name: "input_polygon",
          component: () => import("../profile/IsiDataPolygon.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "register/user",
          name: "register_user",
          component: () => import("../profile/RegisterUser.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
      ],
    },
    {
      path: "/warga",
      name: "warga",
      component: () => import("../views/MainWargaPageView.vue"),
      children: [
        {
          path: "input/blok",
          name: "input_blok",
          component: () => import("../warga/InputBlokWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "input/warga",
          name: "input_warga",
          component: () => import("../warga/IsiDataWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "input/type",
          name: "input_type",
          component: () => import("../warga/InputTypeWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "input/pekerjaan",
          name: "input_pekerjaan",
          component: () => import("../warga/InputPekerjaanWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "input/status",
          name: "input_status",
          component: () => import("../warga/InputStatusWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "modal",
          name: "modal",
          component: () => import("../components/ToastCard.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "daftar/kk",
          name: "daftar_kk",
          component: () => import("../warga/DaftarKkWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "daftar/table",
          name: "daftar_table",
          component: () => import("../warga/TabelBlokWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "tambah/warga/:nik/:kk",
          name: "tambah_warga",
          component: () => import("../warga/TambahWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "list/kk",
          name: "table_kk",
          component: () => import("../warga/TableKkWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "list/warga/kk/:id",
          name: "table_warga_per_kk",
          component: () => import("../warga/TableWargaKk.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "edit/warga/:nik/:kk",
          name: "edit_warga",
          component: () => import("../warga/EditWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "edit/kk/:nik/:kk",
          name: "edit_rumah",
          component: () => import("../warga/EditRumahKk.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "del/kk/:nik/:kk",
          name: "del_rumah",
          component: () => import("../warga/DelRumahWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "upload/fotokk/:id/:nama",
          name: "upload_fotokk",
          component: () => import("../warga/UploadFotoKK.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "upload/fotoktp/:id/:nama",
          name: "upload_fotoktp",
          component: () => import("../warga/UploadFotoKTP.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
      ],
    },
    {
      path: "/login",
      name: "login",
      component: () => import("../user/loginUser.vue"),
    },
    {
      path: "/aircraft",
      name: "aircraft",
      redirect: "/aircraft/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "aircraft_list",
          component: () => import("../aircraft/AircraftTableView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "aircraft_new",
          component: () => import("../aircraft/AircraftFormInput.vue"),
        },
        {
          path: "calendar",
          name: "aircraft_calendar",
          component: () => import("../aircraft/MaintenanceCalendarDashboard.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "components",
          name: "aircraft_components",
          component: () => import("../aircraft/ComponentTableView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "components/new",
          name: "aircraft_component_new",
          component: () => import("../aircraft/ComponentFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "components/edit/:id",
          name: "aircraft_component_edit",
          component: () => import("../aircraft/ComponentFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "components/:id/history",
          name: "aircraft_component_history",
          component: () => import("../aircraft/ComponentHistoryView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "profile/:id?",
          name: "aircraft_profile",
          component: () => import("../aircraft/AircraftProfileView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "aircraft_new",
          component: () => import("../aircraft/AircraftFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "edit/:id",
          name: "aircraft_edit",
          component: () => import("../aircraft/AircraftFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: ":id/mpd",
          name: "aircraft_mpd",
          component: () => import("../aircraft/MaintenanceProgramView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/pirep",
          name: "aircraft_pirep",
          component: () => import("../aircraft/PilotReportView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/pirep/:reportId",
          name: "aircraft_pirep_form",
          component: () => import("../aircraft/PilotReportFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/maintenance-report",
          name: "aircraft_maintenance_report",
          component: () => import("../aircraft/MaintenanceReportView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/maintenance-report/:reportId",
          name: "aircraft_maintenance_report_form",
          component: () => import("../aircraft/MaintenanceReportFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/maintenance-schedule",
          name: "aircraft_maintenance_schedule",
          component: () => import("../aircraft/MaintenanceScheduleView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/maintenance-request",
      name: "maintenance_request",
      redirect: "/maintenance-request/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "maintenance_request_list",
          component: () => import("../maintenance-request/MaintenanceRequestView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "maintenance_request_new",
          component: () => import("../maintenance-request/NewMaintenanceRequestForm.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "edit/:id",
          name: "maintenance_request_edit",
          component: () => import("../maintenance-request/MaintenanceRequestFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/purchase-order",
      name: "purchase_order",
      redirect: "/purchase-order/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "purchase_order_list",
          component: () => import("../views/MainPurchaseOrderPageView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "purchase_order_new",
          component: () => import("../purchase-order/PurchaseOrderForm.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/view",
          name: "purchase_order_view",
          component: () => import("../purchase-order/PurchaseOrderForm.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: ":id/bill",
          name: "purchase_order_bill",
          component: () => import("../purchase-order/PurchaseOrderBillView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/expense",
      name: "expense",
      redirect: "/expense/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "expense_list",
          component: () => import("../expense/ExpenseTableView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "expense_new",
          component: () => import("../expense/ExpenseFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "edit/:id",
          name: "expense_edit",
          component: () => import("../expense/ExpenseFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/financial",
      name: "financial",
      redirect: "/financial/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "financial_reports",
          component: () => import("../financial/FinancialReportView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/budget-management",
      name: "budget_management",
      component: () => import("../views/MainAircraftView.vue"),
      meta: {
        requiresAuth: true,
        allowedRoles: ["admin", "officer"],
      },
      children: [
        {
          path: "view",
          name: "budget_management_view",
          component: () => import("../views/MainBudgetManagementView.vue"),
        },
      ],
    },
    {
      path: "/marep",
      name: "marep",
      redirect: "/marep/new",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "new",
          name: "marep_from_workorder",
          component: () => import("../aircraft/MaintenanceReportFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/workorder",
      name: "workorder",
      redirect: "/workorder/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "workorder_list",
          component: () => import("../workorder/WorkOrderTableView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
        {
          path: "new",
          name: "workorder_new",
          component: () => import("../workorder/WorkOrderFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: "edit/:id",
          name: "workorder_edit",
          component: () => import("../workorder/WorkOrderFormInput.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
        },
        {
          path: ":id/invoice",
          name: "workorder_invoice",
          component: () => import("../workorder/WorkOrderInvoiceView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
    {
      path: "/anggaran",
      name: "anggaran",
      component: () => import("../views/MainAnggaranPageView.vue"),
      children: [
        {
          path: "input/type",
          name: "input_type_anggaran",
          component: () => import("../anggaran/InputTypeAnggaran.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "input/anggaran",
          name: "input_anggaran",
          component: () => import("../anggaran/InputAnggaranWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "input/jenis/anggaran/masuk",
          name: "input_jenis_anggaran_masuk",
          component: () => import("../anggaran/IsiJenisAnggaranMasuk.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "edit/jenis/anggaran/masuk/:id",
          name: "edit_jenis_anggaran_masuk",
          component: () => import("../anggaran/EditJenisAnggaranMasuk.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "input/jenis/anggaran/keluar",
          name: "input_jenis_anggaran_keluar",
          component: () => import("../anggaran/IsiJenisAnggaranKeluar.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "edit/jenis/anggaran/keluar/:id",
          name: "edit_jenis_anggaran_keluar",
          component: () => import("../anggaran/EditJenisAnggaranKeluar.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "upload/bukti/:id/:nama",
          name: "upload_bukti_anggaran",
          component: () => import("../anggaran/InputFileBuktiSetor.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
      ],
    },
    {
      path: "/iuran",
      name: "iuran",
      component: () => import("../views/MainIuranPageView.vue"),
      children: [
        {
          path: "input/iuran",
          name: "input_iuran",
          component: () => import("../iuran/IsiIuranWarga.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "input/jenis",
          name: "input_jenis_iuran",
          component: () => import("../iuran/IsiJenisIuran.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "edit/jenis/:id",
          name: "edit_jenis_iuran",
          component: () => import("../iuran/EditJenisIuran.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "bayar/iuran",
          name: "bayar_iuran",
          component: () => import("../warga/TableKKBayarIuran.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: "bayar/kk/:id/:nama",
          name: "bayar_iuran_kk",
          component: () => import("../iuran/BayarIuranKK.vue"),
           meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
        },
        {
          path: 'warga/sudah',
          name: 'sudah_bayar_iuran',
          component: () => import("../warga/LaporanSudahIuran.vue")
        },
        {
          path: 'warga/belum',
          name: 'belum_bayar_iuran',
          component: () => import("../warga/LaporanBelumIuran.vue")
        }
      ],
    },
    {
      name: 'laporan',
      path: '/laporan',
      component: () => import("../views/MainLaporanView.vue")
    },
    {
      path: "/cobasidebar",
      name: "cobasidebar",
      component: () => import("../components/CobaSidebar.vue"),
    },
    {
      path: "/dashboard",
      name: "dashboard",
      component: () => import("../views/MainMRODashboard.vue"),
      meta: { requiresAuth: true },
    },
    {
      path: "/polygon",
      name: "polygon",
      component: () => import("../profile/GetPolygonData.vue"),
    },
    {
      path: "/daftarkk",
      name: "daftarkk",
      component: () => import("../components/DaftarKK.vue"),
       meta: {
            requiresAuth: true,
            allowedRoles: ["admin","officer"],
          },
    },

    {
      path: "/daftarkk/update",
      name: "updatekk",
      component: () => import("../components/UpdateTabelKK.vue"),
       meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
    },
    {
      path: "/status",
      name: "status",
      component: () => import("../warga/TabelStatusWarga.vue"),
       meta: {
            requiresAuth: true,
            allowedRoles: ["admin"],
          },
    },
    {
      path: "/vendor",
      name: "vendor",
      redirect: "/vendor/list",
      component: () => import("../views/MainAircraftView.vue"),
      children: [
        {
          path: "list",
          name: "vendor_list",
          component: () => import("../vendor/VendorListView.vue"),
          meta: {
            requiresAuth: true,
            allowedRoles: ["admin", "officer"],
          },
        },
      ],
    },
  ],
  scrollBehavior() {
    return { top: 0 }; // scroll ke atas setiap ganti halaman
  },
});

// Authorization check DISABLED for development/testing
router.beforeEach((to, from, next) => {
  // Bypass semua pengecekan authorization
  return next(); // lanjutkan ke route yang dituju tanpa validasi
  
  /* ORIGINAL CODE - Uncomment untuk enable authorization
  const isAuthenticated = !!localStorage.getItem("access_token");
  const userRole = localStorage.getItem("level"); // misalnya: "admin"

  if (to.meta.requiresAuth) {
    if (!isAuthenticated) {
      return next("/login");
    }

    if (to.meta.allowedRoles && !to.meta.allowedRoles.includes(userRole)) {
      return next("/error/unauthorized"); // atau tampilkan pesan akses ditolak
    }
  }

  return next(); // lanjutkan ke route yang dituju
  */
});

export default router;
