<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 p-6">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Maintenance Program (MPD/AMP)
          </h1>
          <p class="text-gray-600 mt-1">{{ aircraftInfo }}</p>
        </div>
        
        <div class="flex gap-3">
          <button
            @click="handleMaintenanceRequest"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Maintenance Request
          </button>
          
          <router-link
            to="/aircraft/list"
            class="flex items-center gap-2 px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </router-link>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Total Tasks</p>
            <p class="text-2xl font-bold text-gray-900">{{ filteredTasks.length }}</p>
          </div>
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Active Tasks</p>
            <p class="text-2xl font-bold text-green-600">{{ activeTasksCount }}</p>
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
            <p class="text-sm text-gray-600">Due Soon</p>
            <p class="text-2xl font-bold text-orange-600">{{ dueSoonCount }}</p>
          </div>
          <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Overdue</p>
            <p class="text-2xl font-bold text-red-600">{{ overdueCount }}</p>
          </div>
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <!-- Search -->
        <div class="md:col-span-2">
          <div class="relative">
            <svg xmlns="http://www.w3.org/2000/svg" class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search by task name, code, or ATA chapter..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        <!-- Interval Type Filter -->
        <select
          v-model="filterIntervalType"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="all">All Interval Types</option>
          <option value="calendar">Calendar</option>
          <option value="fh">Flight Hours (FH)</option>
          <option value="fc">Flight Cycles (FC)</option>
        </select>

        <!-- Status Filter -->
        <select
          v-model="filterStatus"
          class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="overdue">Overdue</option>
          <option value="due_soon">Due Soon</option>
        </select>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gradient-to-r from-purple-50 to-indigo-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Task Code</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Task Name</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">ATA</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Interval Type</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Interval Value</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Last Performed</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Next Due</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
              <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="task in paginatedTasks" :key="task.id" class="hover:bg-purple-50 transition-colors">
              <!-- Task Code -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm font-semibold text-purple-600">{{ task.code }}</div>
              </td>

              <!-- Task Name -->
              <td class="px-4 py-3">
                <div class="text-sm font-medium text-gray-900">{{ task.name }}</div>
                <div class="text-xs text-gray-500 truncate max-w-xs">{{ task.task_description }}</div>
              </td>

              <!-- ATA Chapter -->
              <td class="px-4 py-3 whitespace-nowrap">
                <span class="px-2 py-1 text-xs font-medium bg-indigo-100 text-indigo-800 rounded">
                  {{ task.ata_chapter }}
                </span>
              </td>

              <!-- Interval Type -->
              <td class="px-4 py-3 whitespace-nowrap">
                <span :class="getIntervalTypeClass(task.interval_type)" class="px-2 py-1 text-xs font-medium rounded uppercase">
                  {{ task.interval_type }}
                </span>
              </td>

              <!-- Interval Value -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ task.interval_value }}</div>
              </td>

              <!-- Last Performed -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ formatDate(task.last_performed_date) }}</div>
                <div class="text-xs text-gray-500">
                  <span v-if="task.last_performed_fh">FH: {{ task.last_performed_fh.toLocaleString() }}</span>
                  <span v-if="task.last_performed_fc"> / FC: {{ task.last_performed_fc.toLocaleString() }}</span>
                </div>
              </td>

              <!-- Next Due -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div :class="getDueClass(task)" class="text-sm font-medium">
                  {{ getNextDue(task) }}
                </div>
              </td>

              <!-- Status -->
              <td class="px-4 py-3 whitespace-nowrap">
                <span :class="getStatusClass(task)" class="px-2 py-1 text-xs font-medium rounded">
                  {{ getTaskStatus(task) }}
                </span>
              </td>

              <!-- Actions -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="flex gap-2">
                  <button
                    @click.stop="handleViewTask(task.id)"
                    class="p-1 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    title="View Details"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button
                    @click.stop="handleEditTask(task.id)"
                    class="p-1 text-green-600 hover:bg-green-50 rounded transition-colors"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredTasks.length === 0" class="text-center py-12">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">No Maintenance Tasks Found</h3>
        <p class="text-gray-500">{{ searchQuery ? 'Try adjusting your search or filter criteria.' : 'No maintenance program data available for this aircraft.' }}</p>
      </div>

      <!-- Pagination -->
      <div v-if="filteredTasks.length > 0" class="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-700">Items per page:</span>
            <select
              v-model.number="itemsPerPage"
              class="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option :value="10">10</option>
              <option :value="25">25</option>
              <option :value="50">50</option>
              <option :value="100">100</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-sm text-gray-700">
              Page {{ currentPage }} of {{ totalPages }} ({{ filteredTasks.length }} total)
            </span>
          </div>

          <div class="flex gap-1">
            <button
              @click="goToPage(1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              First
            </button>
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <template v-for="page in displayedPages" :key="page">
              <button
                v-if="page !== '...'"
                @click="goToPage(page)"
                :class="[
                  'px-3 py-1 text-sm border rounded-lg',
                  currentPage === page
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'border-gray-300 hover:bg-gray-100'
                ]"
              >
                {{ page }}
              </button>
              <span v-else class="px-3 py-1 text-sm text-gray-500">...</span>
            </template>

            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
            <button
              @click="goToPage(totalPages)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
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
import { computed, ref, watch, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';
import maintenanceProgramData from '../assets/data/maintenance_program_dummy_50.json';

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

const aircraftId = computed(() => parseInt(route.params.id));
const aircraft = computed(() => aircraftStore.getAircraftById(aircraftId.value));
const aircraftInfo = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'Unknown Aircraft'
);

// Get maintenance tasks for this aircraft
const maintenanceTasks = computed(() => {
  return maintenanceProgramData.filter(task => task.aircraft_id === aircraftId.value);
});

// Search and filter state
const searchQuery = ref('');
const filterIntervalType = ref('all');
const filterStatus = ref('all');
const currentPage = ref(1);
const itemsPerPage = ref(10);

// Filtered tasks
const filteredTasks = computed(() => {
  let result = maintenanceTasks.value;

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(task => 
      task.name.toLowerCase().includes(query) ||
      task.code.toLowerCase().includes(query) ||
      task.ata_chapter.toLowerCase().includes(query) ||
      task.task_description.toLowerCase().includes(query)
    );
  }

  // Apply interval type filter
  if (filterIntervalType.value && filterIntervalType.value !== 'all') {
    result = result.filter(task => task.interval_type === filterIntervalType.value);
  }

  // Apply status filter
  if (filterStatus.value && filterStatus.value !== 'all') {
    result = result.filter(task => {
      const status = getTaskStatus(task);
      if (filterStatus.value === 'active') return task.active;
      if (filterStatus.value === 'inactive') return !task.active;
      if (filterStatus.value === 'overdue') return status === 'Overdue';
      if (filterStatus.value === 'due_soon') return status === 'Due Soon';
      return true;
    });
  }

  return result;
});

// Paginated tasks
const paginatedTasks = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredTasks.value.slice(start, end);
});

// Total pages
const totalPages = computed(() => {
  return Math.ceil(filteredTasks.value.length / itemsPerPage.value);
});

// Displayed page numbers
const displayedPages = computed(() => {
  const pages = [];
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 7) {
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    pages.push(1);
    if (current > 3) pages.push('...');
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (current < total - 2) pages.push('...');
    pages.push(total);
  }

  return pages;
});

// Statistics
const activeTasksCount = computed(() => {
  return maintenanceTasks.value.filter(task => task.active).length;
});

const dueSoonCount = computed(() => {
  return maintenanceTasks.value.filter(task => getTaskStatus(task) === 'Due Soon').length;
});

const overdueCount = computed(() => {
  return maintenanceTasks.value.filter(task => getTaskStatus(task) === 'Overdue').length;
});

// Helper functions
const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const getNextDue = (task) => {
  if (task.next_due_date) return formatDate(task.next_due_date);
  if (task.next_due_fh) return `FH: ${task.next_due_fh.toLocaleString()}`;
  if (task.next_due_fc) return `FC: ${task.next_due_fc.toLocaleString()}`;
  return '-';
};

const getTaskStatus = (task) => {
  if (!task.active) return 'Inactive';
  
  if (task.next_due_date) {
    const today = new Date();
    const dueDate = new Date(task.next_due_date);
    const diffTime = dueDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays <= 30) return 'Due Soon';
    return 'Active';
  }
  
  return 'Active';
};

const getDueClass = (task) => {
  const status = getTaskStatus(task);
  if (status === 'Overdue') return 'text-red-600';
  if (status === 'Due Soon') return 'text-orange-600';
  return 'text-green-600';
};

const getStatusClass = (task) => {
  const status = getTaskStatus(task);
  if (status === 'Inactive') return 'bg-gray-100 text-gray-800';
  if (status === 'Overdue') return 'bg-red-100 text-red-800';
  if (status === 'Due Soon') return 'bg-orange-100 text-orange-800';
  return 'bg-green-100 text-green-800';
};

const getIntervalTypeClass = (type) => {
  const classes = {
    calendar: 'bg-blue-100 text-blue-800',
    fh: 'bg-purple-100 text-purple-800',
    fc: 'bg-pink-100 text-pink-800'
  };
  return classes[type] || 'bg-gray-100 text-gray-800';
};

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

// Reset to first page when filters change
watch([searchQuery, filterIntervalType, filterStatus], () => {
  currentPage.value = 1;
});

// Action handlers
const handleMaintenanceRequest = () => {
  router.push({ name: 'maintenance_request_new', query: { aircraft_id: aircraftId.value, from: route.fullPath } });
};

const handleViewTask = (taskId) => {
  alert(`View details for task ID: ${taskId}`);
};

const handleEditTask = (taskId) => {
  alert(`Edit task ID: ${taskId}`);
};

onMounted(() => {
  if (!aircraft.value) {
    alert('Aircraft not found');
    router.push('/aircraft/list');
  }
});
</script>

<style scoped>
/* Custom scrollbar for table */
.overflow-x-auto::-webkit-scrollbar {
  height: 8px;
}

.overflow-x-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

.overflow-x-auto::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

.overflow-x-auto::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
