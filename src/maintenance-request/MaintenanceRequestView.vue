<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-pink-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Maintenance Request Management
            </h1>
            <p class="text-gray-600 mt-1">Track and manage all maintenance requests across your fleet</p>
          </div>
          
          <button
            @click="handleAddRequest"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            New Request
          </button>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div class="bg-white rounded-xl shadow-lg border border-red-100 p-4">
          <div class="text-red-600 text-2xl font-bold">{{ totalRequests }}</div>
          <div class="text-gray-600 text-sm mt-1">Total Requests</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-blue-100 p-4">
          <div class="text-blue-600 text-2xl font-bold">{{ openCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Open</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-yellow-100 p-4">
          <div class="text-yellow-600 text-2xl font-bold">{{ inProgressCount }}</div>
          <div class="text-gray-600 text-sm mt-1">In Progress</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-purple-100 p-4">
          <div class="text-purple-600 text-2xl font-bold">{{ aogCount }}</div>
          <div class="text-gray-600 text-sm mt-1">AOG</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-green-100 p-4">
          <div class="text-green-600 text-2xl font-bold">{{ closedCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Closed</div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-4 mb-6">
        <div class="flex flex-col md:flex-row gap-3 flex-wrap">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by aircraft, defect, or request #..."
            class="flex-1 min-w-48 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
          />
          <select
            v-model="filterStatus"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          <select
            v-model="filterPriority"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">All Priority</option>
            <option value="AOG">AOG</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
          <select
            v-model="filterSeverity"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
          >
            <option value="">All Severity</option>
            <option value="critical">Critical</option>
            <option value="major">Major</option>
            <option value="minor">Minor</option>
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-red-600 to-pink-600 text-white">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold">Request #</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Aircraft</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Defect</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Reported By</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Severity</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Priority</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Due Date</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-if="paginatedRequests.length === 0" class="hover:bg-gray-50">
                <td colspan="9" class="px-6 py-8 text-center text-gray-500">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-300 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {{ searchQuery ? 'No requests found matching your search' : 'No requests available' }}
                </td>
              </tr>

              <tr v-for="request in paginatedRequests" :key="request.id" class="hover:bg-red-50 transition-colors">
                <td class="px-6 py-4">
                  <div class="font-medium text-red-600">{{ request.request_number }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="font-medium text-gray-900">{{ getAircraftName(request.aircraft_id) }}</div>
                </td>
                <td class="px-6 py-4">
                  <div class="text-sm text-gray-900 max-w-xs truncate">{{ request.defect_description }}</div>
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">{{ request.reported_by }}</td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium" :class="getSeverityClass(request.severity)">
                    {{ formatSeverity(request.severity) }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium" :class="getPriorityClass(request.priority)">
                    {{ request.priority }}
                  </span>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium" :class="getStatusClass(request.status)">
                    {{ formatStatus(request.status) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-600">
                  {{ formatDate(request.due_date) }}
                </td>
                <td class="px-6 py-4 text-sm">
                  <div class="flex gap-2">
                    <button
                      @click="handleViewRequest(request.id)"
                      class="text-blue-600 hover:text-blue-900 font-medium transition-colors"
                      title="View"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    <button
                      @click="handleEditRequest(request.id)"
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
            <strong>{{ Math.min(currentPage * itemsPerPage, filteredRequests.length) }}</strong> of 
            <strong>{{ filteredRequests.length }}</strong> requests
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
                    ? 'px-3 py-1 bg-red-600 text-white rounded-lg' 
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
import { useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';
import maintenanceRequestData from '../assets/data/maintenance_request_dummy_50.json';

const router = useRouter();
const aircraftStore = useAircraftStore();

// Data
const allRequests = ref(maintenanceRequestData);

// Filters & Search
const searchQuery = ref('');
const filterStatus = ref('');
const filterPriority = ref('');
const filterSeverity = ref('');
const currentPage = ref(1);
const itemsPerPage = ref(10);

// Computed for statistics
const totalRequests = computed(() => allRequests.value.length);
const openCount = computed(() => allRequests.value.filter(r => r.status === 'open').length);
const inProgressCount = computed(() => allRequests.value.filter(r => r.status === 'in_progress').length);
const aogCount = computed(() => allRequests.value.filter(r => r.priority === 'AOG').length);
const closedCount = computed(() => allRequests.value.filter(r => r.status === 'closed').length);

// Filtered requests
const filteredRequests = computed(() => {
  let filtered = allRequests.value;

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(r => 
      r.request_number.toLowerCase().includes(query) ||
      r.defect_description.toLowerCase().includes(query) ||
      getAircraftName(r.aircraft_id).toLowerCase().includes(query)
    );
  }

  if (filterStatus.value) {
    filtered = filtered.filter(r => r.status === filterStatus.value);
  }

  if (filterPriority.value) {
    filtered = filtered.filter(r => r.priority === filterPriority.value);
  }

  if (filterSeverity.value) {
    filtered = filtered.filter(r => r.severity === filterSeverity.value);
  }

  return filtered;
});

// Pagination
const totalPages = computed(() => Math.ceil(filteredRequests.value.length / itemsPerPage.value));

const paginatedRequests = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  return filteredRequests.value.slice(start, start + itemsPerPage.value);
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
const getAircraftName = (aircraftId) => {
  const aircraft = aircraftStore.getAircraftById(aircraftId);
  return aircraft ? `${aircraft.tail_number} - ${aircraft.model_name}` : `Aircraft #${aircraftId}`;
};

const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const formatStatus = (status) => {
  const map = {
    'open': 'Open',
    'in_progress': 'In Progress',
    'closed': 'Closed',
    'cancelled': 'Cancelled'
  };
  return map[status] || status;
};

const formatSeverity = (severity) => {
  const map = {
    'critical': 'Critical',
    'major': 'Major',
    'minor': 'Minor'
  };
  return map[severity] || severity;
};

const getStatusClass = (status) => {
  const classes = {
    'open': 'bg-blue-100 text-blue-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'closed': 'bg-green-100 text-green-800',
    'cancelled': 'bg-gray-100 text-gray-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const getPriorityClass = (priority) => {
  const classes = {
    'AOG': 'bg-red-100 text-red-800 font-bold',
    'urgent': 'bg-orange-100 text-orange-800',
    'high': 'bg-yellow-100 text-yellow-800',
    'normal': 'bg-blue-100 text-blue-800',
    'low': 'bg-green-100 text-green-800'
  };
  return classes[priority] || 'bg-gray-100 text-gray-800';
};

const getSeverityClass = (severity) => {
  const classes = {
    'critical': 'bg-red-100 text-red-800',
    'major': 'bg-orange-100 text-orange-800',
    'minor': 'bg-yellow-100 text-yellow-800'
  };
  return classes[severity] || 'bg-gray-100 text-gray-800';
};

// Action handlers
const handleAddRequest = () => {
  router.push('/maintenance-request/new');
};

const handleViewRequest = (requestId) => {
  router.push(`/maintenance-request/edit/${requestId}?mode=view`);
};

const handleEditRequest = (requestId) => {
  router.push(`/maintenance-request/edit/${requestId}`);
};

onMounted(() => {
  console.log('Maintenance Request View mounted - Total requests:', totalRequests.value);
});
</script>

<style scoped>
table tbody tr:nth-child(odd) {
  background-color: rgba(254, 242, 242, 0.3);
}
</style>
