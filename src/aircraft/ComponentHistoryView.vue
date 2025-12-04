<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
              Component Life Cycle History
            </h1>
            <div class="mt-2 flex items-center gap-4">
              <p class="text-gray-600">{{ componentInfo }}</p>
              <span :class="getStatusClass(component?.current_status)" class="px-3 py-1 rounded-full text-sm font-medium">
                {{ formatStatus(component?.current_status) }}
              </span>
            </div>
          </div>
          
          <button
            @click="handleBack"
            class="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </button>
        </div>
      </div>

      <!-- Component Summary Card -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div>
            <p class="text-sm text-gray-600">Product Code</p>
            <p class="font-semibold text-gray-900">{{ component?.product_code }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Serial Number</p>
            <p class="font-semibold text-gray-900">{{ component?.serial_number }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Manufacturer</p>
            <p class="font-semibold text-gray-900">{{ component?.manufacturer }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">TSN (FH / FC)</p>
            <p class="font-semibold text-gray-900">{{ component?.tsn_fh || '-' }} / {{ component?.tsn_fc || '-' }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Current Location</p>
            <p class="font-semibold text-gray-900">{{ component?.location }}</p>
          </div>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Events</p>
              <p class="text-2xl font-bold text-gray-900">{{ totalEvents }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Installations</p>
              <p class="text-2xl font-bold text-green-600">{{ installCount }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Removals</p>
              <p class="text-2xl font-bold text-orange-600">{{ removeCount }}</p>
            </div>
            <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Overhauls</p>
              <p class="text-2xl font-bold text-blue-600">{{ overhaulCount }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Repairs</p>
              <p class="text-2xl font-bold text-yellow-600">{{ repairCount }}</p>
            </div>
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <select
              v-model="filterEventType"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">All Event Types</option>
              <option value="install">Install</option>
              <option value="remove">Remove</option>
              <option value="overhaul">Overhaul</option>
              <option value="repair">Repair</option>
              <option value="inspection">Inspection</option>
              <option value="scrap">Scrap</option>
              <option value="send_out_for_repair">Send Out for Repair</option>
            </select>
          </div>

          <div>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search by WO, technician, or notes..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <select
              v-model.number="itemsPerPage"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option :value="10">10 per page</option>
              <option :value="25">25 per page</option>
              <option :value="50">50 per page</option>
              <option :value="100">100 per page</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Timeline View -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <h2 class="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Life Cycle Timeline
        </h2>

        <!-- Timeline Items -->
        <div class="relative">
          <!-- Vertical line -->
          <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>

          <div v-if="paginatedHistory.length === 0" class="text-center py-12">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p class="text-gray-600 font-medium">No history records found</p>
          </div>

          <div
            v-for="(event, index) in paginatedHistory"
            :key="event.id"
            class="relative pl-20 pb-8 last:pb-0"
          >
            <!-- Timeline dot -->
            <div :class="getEventDotClass(event.event_type)" class="absolute left-4 w-8 h-8 rounded-full flex items-center justify-center shadow-lg">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clip-rule="evenodd" />
              </svg>
            </div>

            <!-- Event card -->
            <div class="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-all">
              <div class="flex justify-between items-start mb-3">
                <div class="flex items-center gap-3">
                  <span :class="getEventTypeClass(event.event_type)" class="px-3 py-1 rounded-full text-sm font-medium">
                    {{ formatEventType(event.event_type) }}
                  </span>
                  <span class="text-gray-500 text-sm">{{ formatDateTime(event.event_date) }}</span>
                </div>
                <span v-if="event.wo_reference" class="text-sm font-medium text-purple-600 bg-purple-50 px-3 py-1 rounded-lg">
                  {{ event.wo_reference }}
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                <div>
                  <p class="text-xs text-gray-600">Aircraft</p>
                  <p class="font-medium text-gray-900">AC #{{ event.aircraft_id }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-600">Performed By</p>
                  <p class="font-medium text-gray-900">{{ event.performed_by }}</p>
                </div>
                <div>
                  <p class="text-xs text-gray-600">Usage at Event (FH / FC)</p>
                  <p class="font-medium text-gray-900">{{ event.fh_at_event || '-' }} / {{ event.fc_at_event || '-' }}</p>
                </div>
              </div>

              <div v-if="event.notes">
                <p class="text-xs text-gray-600 mb-1">Notes</p>
                <p class="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{{ event.notes }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
          <div class="text-sm text-gray-600">
            Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredHistory.length) }} of {{ filteredHistory.length }} events
          </div>
          <div class="flex gap-2">
            <button
              @click="goToPage(1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              First
            </button>
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <template v-for="page in visiblePages" :key="page">
              <button
                v-if="page !== '...'"
                @click="goToPage(page)"
                :class="[
                  'px-3 py-1 border rounded-lg',
                  currentPage === page
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'border-gray-300 hover:bg-gray-100'
                ]"
              >
                {{ page }}
              </button>
              <span v-else class="px-3 py-1">...</span>
            </template>

            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
            <button
              @click="goToPage(totalPages)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Last
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import componentData from '../assets/data/component_dummy_200.json';
import historyData from '../assets/data/component_history_dummy_300.json';
import lifecycleData from '../assets/data/component_lifecycle_dummy_300.json';

const router = useRouter();
const route = useRoute();

// Component ID from route
const componentId = computed(() => parseInt(route.params.id));

// Get component data
const component = computed(() => componentData.find(c => c.id === componentId.value));

const componentInfo = computed(() => 
  component.value 
    ? `${component.value.product_code} - ${component.value.serial_number}`
    : 'Unknown Component'
);

// Get history for this component (from component_history)
const componentHistoryRecords = computed(() => 
  historyData.filter(h => h.component_id === componentId.value)
    .map(h => ({
      id: `hist-${h.id}`,
      source: 'history',
      event_type: h.event_type,
      event_date: h.event_date,
      performed_by: h.performed_by,
      notes: h.notes,
      fh_at_event: h.fh_at_event,
      fc_at_event: h.fc_at_event,
      wo_reference: h.wo_reference,
      aircraft_id: h.aircraft_id
    }))
);

// Get lifecycle for this component (from component_lifecycle)
// Match by component serial_number or product_code
const componentLifecycleRecords = computed(() => {
  if (!component.value) return [];
  
  return lifecycleData.filter(l => 
    l.lot_id === componentId.value // Using lot_id as component reference
  ).map(l => ({
    id: `life-${l.id}`,
    source: 'lifecycle',
    event_type: l.action, // install, remove, repair, send_out_for_repair, etc
    event_date: l.removed_date || l.installed_date || new Date().toISOString(),
    performed_by: 'System', // lifecycle doesn't have performed_by
    notes: l.notes,
    fh_at_event: l.fh_at_action,
    fc_at_event: l.fc_at_action,
    wo_reference: null,
    aircraft_id: l.aircraft_id
  }));
});

// Combine both history and lifecycle records
const componentHistory = computed(() => 
  [...componentHistoryRecords.value, ...componentLifecycleRecords.value]
    .sort((a, b) => new Date(b.event_date) - new Date(a.event_date))
);

// Filters
const searchQuery = ref('');
const filterEventType = ref('');
const itemsPerPage = ref(10);
const currentPage = ref(1);

// Statistics
const totalEvents = computed(() => componentHistory.value.length);
const installCount = computed(() => componentHistory.value.filter(h => h.event_type === 'install').length);
const removeCount = computed(() => componentHistory.value.filter(h => h.event_type === 'remove').length);
const overhaulCount = computed(() => componentHistory.value.filter(h => h.event_type === 'overhaul').length);
const repairCount = computed(() => componentHistory.value.filter(h => h.event_type === 'repair').length);

// Filtered history
const filteredHistory = computed(() => {
  let result = componentHistory.value;

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(h =>
      h.performed_by.toLowerCase().includes(query) ||
      h.notes?.toLowerCase().includes(query) ||
      h.wo_reference?.toLowerCase().includes(query)
    );
  }

  if (filterEventType.value) {
    result = result.filter(h => h.event_type === filterEventType.value);
  }

  return result;
});

// Pagination
const totalPages = computed(() => Math.ceil(filteredHistory.value.length / itemsPerPage.value));
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value);
const endIndex = computed(() => startIndex.value + itemsPerPage.value);
const paginatedHistory = computed(() => filteredHistory.value.slice(startIndex.value, endIndex.value));

const visiblePages = computed(() => {
  const pages = [];
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    } else if (current >= total - 3) {
      pages.push(1);
      pages.push('...');
      for (let i = total - 4; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = current - 1; i <= current + 1; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    }
  }

  return pages;
});

// Helper functions
const formatEventType = (type) => {
  const types = {
    install: 'Installation',
    remove: 'Removal',
    overhaul: 'Overhaul',
    repair: 'Repair',
    inspection: 'Inspection',
    scrap: 'Scrap',
    send_out_for_repair: 'Send Out for Repair'
  };
  return types[type] || type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const formatStatus = (status) => {
  const statuses = {
    installed: 'Installed',
    in_stock: 'In Stock',
    in_maintenance: 'In Maintenance',
    serviceable: 'Serviceable',
    unserviceable: 'Unserviceable'
  };
  return statuses[status] || status;
};

const getStatusClass = (status) => {
  const classes = {
    installed: 'bg-green-100 text-green-800',
    in_stock: 'bg-blue-100 text-blue-800',
    in_maintenance: 'bg-orange-100 text-orange-800',
    serviceable: 'bg-purple-100 text-purple-800',
    unserviceable: 'bg-red-100 text-red-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const getEventTypeClass = (type) => {
  const classes = {
    install: 'bg-green-100 text-green-800',
    remove: 'bg-orange-100 text-orange-800',
    overhaul: 'bg-blue-100 text-blue-800',
    repair: 'bg-yellow-100 text-yellow-800',
    inspection: 'bg-purple-100 text-purple-800',
    scrap: 'bg-red-100 text-red-800',
    send_out_for_repair: 'bg-pink-100 text-pink-800'
  };
  return classes[type] || 'bg-gray-100 text-gray-800';
};

const getEventDotClass = (type) => {
  const classes = {
    install: 'bg-green-500',
    remove: 'bg-orange-500',
    overhaul: 'bg-blue-500',
    repair: 'bg-yellow-500',
    inspection: 'bg-purple-500',
    scrap: 'bg-red-500',
    send_out_for_repair: 'bg-pink-500'
  };
  return classes[type] || 'bg-gray-500';
};

const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

// Reset to first page when filters change
watch([searchQuery, filterEventType], () => {
  currentPage.value = 1;
});

const handleBack = () => {
  router.push('/aircraft/components');
};

onMounted(() => {
  if (!component.value) {
    alert('Component not found');
    router.push('/aircraft/components');
  }
});
</script>

<style scoped>
/* Smooth transitions */
.transition-all {
  transition: all 0.3s ease;
}
</style>
