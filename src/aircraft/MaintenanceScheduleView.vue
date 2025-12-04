<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Maintenance Schedule
            </h1>
            <p class="text-gray-600 mt-1">{{ aircraftInfo }}</p>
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

      <!-- Statistics Cards -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div class="bg-white rounded-xl shadow-lg border border-orange-100 p-4">
          <div class="text-orange-600 text-2xl font-bold">{{ totalSchedules }}</div>
          <div class="text-gray-600 text-sm mt-1">Total Schedules</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-blue-100 p-4">
          <div class="text-blue-600 text-2xl font-bold">{{ plannedCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Planned</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-yellow-100 p-4">
          <div class="text-yellow-600 text-2xl font-bold">{{ inProgressCount }}</div>
          <div class="text-gray-600 text-sm mt-1">In Progress</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-green-100 p-4">
          <div class="text-green-600 text-2xl font-bold">{{ completedCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Completed</div>
        </div>
      </div>

      <!-- Action Buttons & Filters -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6">
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <!-- Left: Buttons -->
          <div class="flex gap-3">
            <button
              @click="handleAddSchedule"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
              </svg>
              Add Schedule
            </button>
            <button
              @click="handleMaintenanceRequest"
              class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2.5 3A1.5 1.5 0 001 4.5v.006c0 .564.224 1.077.586 1.457L8 12.88l6.414-6.414A1.5 1.5 0 1017 7.5h-.006A1.5 1.5 0 0015.5 6h-.006l-5 5-5-5h-.006A1.5 1.5 0 002.5 3z" />
              </svg>
              Maintenance Request
            </button>
          </div>

          <!-- Right: Filters -->
          <div class="flex gap-3 w-full md:w-auto">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search schedule..."
              class="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <select
              v-model="filterStatus"
              class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="planned">Planned</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              v-model="filterCheckType"
              class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">All Check Types</option>
              <option value="a_check">A Check</option>
              <option value="b_check">B Check</option>
              <option value="c_check">C Check</option>
              <option value="d_check">D Check</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-orange-600 to-amber-600 text-white">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold">Schedule Name</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Check Type</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Start Date</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">End Date</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Items</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-if="paginatedSchedules.length === 0" class="hover:bg-gray-50">
                <td colspan="7" class="px-6 py-8 text-center text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {{ searchQuery ? 'No schedules found matching your search' : 'No schedules available' }}
                </td>
              </tr>

              <tr v-for="schedule in paginatedSchedules" :key="schedule.id" class="hover:bg-orange-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="font-medium text-gray-900">{{ schedule.name }}</div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" :class="getCheckTypeClass(schedule.check_type)">
                    {{ formatCheckType(schedule.check_type) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">
                  {{ formatDate(schedule.start_date) }}
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">
                  {{ formatDate(schedule.end_date) }}
                </td>
                <td class="px-6 py-4 text-center">
                  <span class="inline-flex items-center justify-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                    {{ schedule.program_item_ids?.length || 0 }} items
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" :class="getStatusClass(schedule.status)">
                    {{ formatStatus(schedule.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm">
                  <div class="flex gap-2">
                    <button
                      @click="handleViewSchedule(schedule.id)"
                      class="text-blue-600 hover:text-blue-900 font-medium transition-colors"
                      title="View"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    <button
                      @click="handleEditSchedule(schedule.id)"
                      class="text-amber-600 hover:text-amber-900 font-medium transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="bg-gray-50 border-t border-gray-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div class="text-sm text-gray-600">
            Showing <strong>{{ ((currentPage - 1) * itemsPerPage) + 1 }}</strong> to 
            <strong>{{ Math.min(currentPage * itemsPerPage, filteredSchedules.length) }}</strong> of 
            <strong>{{ filteredSchedules.length }}</strong> schedules
          </div>

          <div class="flex items-center gap-2">
            <!-- Items Per Page -->
            <select
              v-model.number="itemsPerPage"
              class="px-3 py-1 border border-gray-300 rounded-lg text-sm"
            >
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>

            <!-- Pagination Controls -->
            <div class="flex gap-1">
              <button
                @click="currentPage = 1"
                :disabled="currentPage === 1"
                class="px-2 py-1 text-gray-600 hover:bg-gray-200 disabled:text-gray-300 rounded-lg transition-colors"
              >
                First
              </button>
              <button
                @click="currentPage--"
                :disabled="currentPage === 1"
                class="px-2 py-1 text-gray-600 hover:bg-gray-200 disabled:text-gray-300 rounded-lg transition-colors"
              >
                ← Prev
              </button>

              <!-- Page Numbers -->
              <template v-for="page in displayedPages" :key="page">
                <button
                  v-if="page === '...'"
                  disabled
                  class="px-2 py-1 text-gray-400"
                >
                  ...
                </button>
                <button
                  v-else
                  @click="currentPage = page"
                  :class="currentPage === page 
                    ? 'px-3 py-1 bg-orange-600 text-white rounded-lg' 
                    : 'px-3 py-1 text-gray-600 hover:bg-gray-200 rounded-lg'"
                  class="transition-colors"
                >
                  {{ page }}
                </button>
              </template>

              <button
                @click="currentPage++"
                :disabled="currentPage === totalPages"
                class="px-2 py-1 text-gray-600 hover:bg-gray-200 disabled:text-gray-300 rounded-lg transition-colors"
              >
                Next →
              </button>
              <button
                @click="currentPage = totalPages"
                :disabled="currentPage === totalPages"
                class="px-2 py-1 text-gray-600 hover:bg-gray-200 disabled:text-gray-300 rounded-lg transition-colors"
              >
                Last
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';
import maintenanceScheduleData from '../assets/data/maintenance_schedule_dummy_50.json';

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

const aircraftId = computed(() => parseInt(route.params.id));
const aircraft = computed(() => aircraftStore.getAircraftById(aircraftId.value));
const aircraftInfo = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'Unknown Aircraft'
);

// Data
const allSchedules = computed(() => 
  maintenanceScheduleData.filter(s => s.aircraft_id === aircraftId.value)
);

// Filters & Search
const searchQuery = ref('');
const filterStatus = ref('');
const filterCheckType = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);

// Computed for statistics
const totalSchedules = computed(() => allSchedules.value.length);
const plannedCount = computed(() => allSchedules.value.filter(s => s.status === 'planned').length);
const inProgressCount = computed(() => allSchedules.value.filter(s => s.status === 'in_progress').length);
const completedCount = computed(() => allSchedules.value.filter(s => s.status === 'completed').length);

// Filtered schedules
const filteredSchedules = computed(() => {
  let filtered = allSchedules.value;

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(s => 
      s.name.toLowerCase().includes(query)
    );
  }

  if (filterStatus.value) {
    filtered = filtered.filter(s => s.status === filterStatus.value);
  }

  if (filterCheckType.value) {
    filtered = filtered.filter(s => s.check_type === filterCheckType.value);
  }

  return filtered;
});

// Pagination
const totalPages = computed(() => Math.ceil(filteredSchedules.value.length / itemsPerPage.value));

const paginatedSchedules = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return filteredSchedules.value.slice(start, start + itemsPerPage.value);
});

const displayedPages = computed(() => {
  const pages = [];
  const maxPagesToShow = 5;
  const halfWay = Math.ceil(maxPagesToShow / 2);

  if (totalPages.value <= maxPagesToShow) {
    for (let i = 1; i <= totalPages.value; i++) {
      pages.push(i);
    }
  } else {
    if (currentPage.value <= halfWay) {
      for (let i = 1; i <= maxPagesToShow; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(totalPages.value);
    } else if (currentPage.value >= totalPages.value - halfWay + 1) {
      pages.push(1);
      pages.push('...');
      for (let i = totalPages.value - maxPagesToShow + 1; i <= totalPages.value; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = currentPage.value - halfWay + 2; i <= currentPage.value + halfWay - 2; i++) {
        pages.push(i);
      }
      pages.push('...');
      pages.push(totalPages.value);
    }
  }

  return pages;
});

// Helper functions
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatStatus = (status) => {
  const map = {
    'planned': 'Planned',
    'in_progress': 'In Progress',
    'completed': 'Completed'
  };
  return map[status] || status;
};

const formatCheckType = (checkType) => {
  const map = {
    'a_check': 'A Check',
    'b_check': 'B Check',
    'c_check': 'C Check',
    'd_check': 'D Check'
  };
  return map[checkType] || checkType;
};

const getStatusClass = (status) => {
  const classes = {
    'planned': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'completed': 'bg-green-100 text-green-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const getCheckTypeClass = (checkType) => {
  const classes = {
    'a_check': 'bg-purple-100 text-purple-800',
    'b_check': 'bg-indigo-100 text-indigo-800',
    'c_check': 'bg-cyan-100 text-cyan-800',
    'd_check': 'bg-rose-100 text-rose-800'
  };
  return classes[checkType] || 'bg-gray-100 text-gray-800';
};

// Action handlers
const handleAddSchedule = () => {
  alert('Add new maintenance schedule feature coming soon!');
};

const handleMaintenanceRequest = () => {
  alert('Maintenance request submitted for aircraft!');
};

const handleViewSchedule = (scheduleId) => {
  alert(`View schedule ${scheduleId} details - Feature coming soon!`);
};

const handleEditSchedule = (scheduleId) => {
  alert(`Edit schedule ${scheduleId} - Feature coming soon!`);
};

const handleBack = () => {
  router.push('/aircraft/list');
};

onMounted(() => {
  if (!aircraft.value) {
    alert('Aircraft not found');
    router.push('/aircraft/list');
  }
});
</script>

<style scoped>
table tbody tr:nth-child(odd) {
  background-color: rgba(255, 245, 237, 0.3);
}
</style>
