<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 p-6">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Work Order Management
          </h1>
          <p class="text-gray-600 mt-1">Manage and track all maintenance work orders</p>
        </div>
        
        <div class="flex gap-3">
          <button
            @click="handleAddWorkOrder"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Create Work Order
          </button>
          
          <router-link
            to="/aircraft/list"
            class="flex items-center gap-2 px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Aircraft
          </router-link>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Total WO</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalWorkOrders }}</p>
          </div>
          <div class="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">New</p>
            <p class="text-2xl font-bold text-blue-600">{{ newCount }}</p>
          </div>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">In Progress</p>
            <p class="text-2xl font-bold text-yellow-600">{{ inProgressCount }}</p>
          </div>
          <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Completed</p>
            <p class="text-2xl font-bold text-green-600">{{ completedCount }}</p>
          </div>
          <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Invoiced</p>
            <p class="text-2xl font-bold text-purple-600">{{ invoicedCount }}</p>
          </div>
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">AOG</p>
            <p class="text-2xl font-bold text-red-600">{{ aogCount }}</p>
          </div>
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Cancelled</p>
            <p class="text-2xl font-bold text-gray-600">{{ cancelledCount }}</p>
          </div>
          <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
        <!-- Search -->
        <div class="md:col-span-2">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search by WO number, description, or assigned to..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            />
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <!-- Status Filter -->
        <div>
          <select
            v-model="filterStatus"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="invoiced">Invoiced</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <!-- Priority Filter -->
        <div>
          <select
            v-model="filterPriority"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option value="">All Priorities</option>
            <option value="AOG">AOG</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>

        <!-- Items per page -->
        <div>
          <select
            v-model.number="itemsPerPage"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          >
            <option :value="10">10 per page</option>
            <option :value="25">25 per page</option>
            <option :value="50">50 per page</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
            <tr>
              <th class="px-4 py-3 text-left text-sm font-semibold">WO Number</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Aircraft</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Description</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Type</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Priority</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Assigned To</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Est. Hours</th>
              <th class="px-4 py-3 text-right text-sm font-semibold">Estimated Cost</th>
              <th class="px-4 py-3 text-center text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="wo in paginatedWorkOrders"
              :key="wo.id"
              class="border-b border-gray-100 hover:bg-emerald-50 transition-colors"
            >
              <td class="px-4 py-3">
                <div class="font-medium text-gray-900">{{ wo.request_number }}</div>
                <div class="text-xs text-gray-500">{{ formatDate(wo.create_date) }}</div>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">AC #{{ wo.aircraft_id }}</td>
              <td class="px-4 py-3">
                <div class="font-medium text-gray-900 max-w-xs truncate">{{ wo.short_description }}</div>
                <div class="text-xs text-gray-500">ATA {{ wo.ata_chapter }}</div>
              </td>
              <td class="px-4 py-3">
                <span :class="getTypeClass(wo.wo_type)" class="px-2 py-1 rounded-full text-xs font-medium">
                  {{ formatType(wo.wo_type) }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span :class="getPriorityClass(wo.priority)" class="px-2 py-1 rounded-full text-xs font-medium">
                  {{ wo.priority.toUpperCase() }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">{{ wo.assigned_to }}</td>
              <td class="px-4 py-3">
                <span :class="getStatusClass(wo.status)" class="px-2 py-1 rounded-full text-xs font-medium">
                  {{ formatStatus(wo.status) }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">{{ wo.estimated_hours }}h</td>
              <td class="px-4 py-3 text-right">
                <div class="font-semibold text-gray-900">${{ wo.cost_breakdown.total_estimated.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</div>
                <div class="text-xs text-gray-500">Parts: ${{ wo.cost_breakdown.parts_cost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</div>
              </td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <button
                    @click="handleViewDetail(wo)"
                    class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button
                    @click="handleEditWorkOrder(wo.id)"
                    class="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    @click="handleDeleteWorkOrder(wo.id, wo.request_number)"
                    class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- Empty State -->
        <div v-if="paginatedWorkOrders.length === 0" class="text-center py-12">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          <p class="text-gray-600 font-medium">No work orders found</p>
          <p class="text-gray-500 text-sm">Try adjusting your search or filters</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div class="text-sm text-gray-600">
          Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredWorkOrders.length) }} of {{ filteredWorkOrders.length }} work orders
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
                  ? 'bg-emerald-600 text-white border-emerald-600'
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

    <!-- Detail Modal -->
    <div
      v-if="showDetailModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeDetailModal"
    >
      <div class="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-4 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-bold">Work Order Details</h2>
            <p class="text-emerald-100 text-sm">{{ selectedWorkOrder?.request_number }}</p>
          </div>
          <button
            @click="closeDetailModal"
            class="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Modal Content -->
        <div class="p-6 space-y-6" v-if="selectedWorkOrder">
          <!-- Basic Info -->
          <div class="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 border border-emerald-100">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p class="text-sm text-gray-600">WO Number</p>
                <p class="font-semibold text-gray-900">{{ selectedWorkOrder.request_number }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Aircraft</p>
                <p class="font-semibold text-gray-900">AC #{{ selectedWorkOrder.aircraft_id }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Create Date</p>
                <p class="font-semibold text-gray-900">{{ formatDateTime(selectedWorkOrder.create_date) }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Type</p>
                <span :class="getTypeClass(selectedWorkOrder.wo_type)" class="inline-block px-3 py-1 rounded-full text-sm font-medium">
                  {{ formatType(selectedWorkOrder.wo_type) }}
                </span>
              </div>
              <div>
                <p class="text-sm text-gray-600">Priority</p>
                <span :class="getPriorityClass(selectedWorkOrder.priority)" class="inline-block px-3 py-1 rounded-full text-sm font-medium">
                  {{ selectedWorkOrder.priority.toUpperCase() }}
                </span>
              </div>
              <div>
                <p class="text-sm text-gray-600">Status</p>
                <span :class="getStatusClass(selectedWorkOrder.status)" class="inline-block px-3 py-1 rounded-full text-sm font-medium">
                  {{ formatStatus(selectedWorkOrder.status) }}
                </span>
              </div>
              <div>
                <p class="text-sm text-gray-600">ATA Chapter</p>
                <p class="font-semibold text-gray-900">{{ selectedWorkOrder.ata_chapter }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Assigned To</p>
                <p class="font-semibold text-gray-900">{{ selectedWorkOrder.assigned_to }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Planned Start</p>
                <p class="font-semibold text-gray-900">{{ formatDate(selectedWorkOrder.planned_start) }}</p>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
            <h3 class="text-lg font-bold text-gray-900 mb-2">Description</h3>
            <p class="text-gray-700 whitespace-pre-line">{{ selectedWorkOrder.description }}</p>
          </div>

          <!-- Hours & Cost -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4">Labor Hours</h3>
              <div class="space-y-3">
                <div class="flex justify-between">
                  <span class="text-gray-600">Estimated:</span>
                  <span class="font-semibold text-gray-900">{{ selectedWorkOrder.estimated_hours }}h</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-600">Actual:</span>
                  <span class="font-semibold text-gray-900">{{ selectedWorkOrder.labor_hours }}h</span>
                </div>
                <div class="pt-3 border-t border-blue-200">
                  <div class="flex justify-between">
                    <span class="text-gray-600">Completion:</span>
                    <span class="font-semibold text-gray-900">{{ ((selectedWorkOrder.labor_hours / selectedWorkOrder.estimated_hours) * 100).toFixed(1) }}%</span>
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      class="bg-blue-500 h-2 rounded-full"
                      :style="{ width: `${Math.min((selectedWorkOrder.labor_hours / selectedWorkOrder.estimated_hours) * 100, 100)}%` }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Detailed Cost Breakdown -->
            <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
              <h3 class="text-lg font-bold text-gray-900 mb-4">Cost Breakdown</h3>
              <div class="space-y-2 text-sm">
                <!-- Labor Cost -->
                <div class="flex justify-between pb-2 border-b border-green-100">
                  <span class="text-gray-600">
                    Labor ({{ selectedWorkOrder.cost_breakdown.labor_hours }}h @ ${{ selectedWorkOrder.cost_breakdown.labor_rate }}/h):
                  </span>
                  <span class="font-semibold text-gray-900">${{ selectedWorkOrder.cost_breakdown.labor_cost.toLocaleString() }}</span>
                </div>
                
                <!-- Parts Cost -->
                <div class="flex justify-between pb-2 border-b border-green-100">
                  <span class="text-gray-600">Parts Cost:</span>
                  <span class="font-semibold text-gray-900">${{ selectedWorkOrder.cost_breakdown.parts_cost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</span>
                </div>
                
                <!-- Overhead -->
                <div class="flex justify-between pb-2 border-b border-green-100">
                  <span class="text-gray-600">Overhead ({{ selectedWorkOrder.cost_breakdown.overhead_percentage }}%):</span>
                  <span class="font-semibold text-gray-900">${{ Math.round(selectedWorkOrder.cost_breakdown.overhead_cost).toLocaleString() }}</span>
                </div>
                
                <!-- Total Estimated -->
                <div class="flex justify-between pt-2 bg-white rounded px-2 py-2">
                  <span class="text-gray-700 font-semibold">Total Estimated:</span>
                  <span class="font-bold text-emerald-600 text-lg">${{ selectedWorkOrder.cost_breakdown.total_estimated.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Required Parts -->
          <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9-4v4m0 0v4" />
              </svg>
              Required Parts & Components
            </h3>
            
            <div v-if="selectedWorkOrder.parts_list && selectedWorkOrder.parts_list.length > 0">
              <div class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead class="bg-white border-b-2 border-purple-200">
                    <tr>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Part Number</th>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Product Code</th>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Manufacturer</th>
                      <th class="px-3 py-2 text-center text-xs font-semibold text-gray-700">Qty</th>
                      <th class="px-3 py-2 text-right text-xs font-semibold text-gray-700">Unit Price</th>
                      <th class="px-3 py-2 text-right text-xs font-semibold text-gray-700">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-purple-100">
                    <tr v-for="(part, idx) in selectedWorkOrder.parts_list" :key="idx" class="hover:bg-white/50 transition-colors">
                      <td class="px-3 py-2 text-gray-900 font-medium">{{ part.part_number }}</td>
                      <td class="px-3 py-2 text-gray-700">{{ part.product_code }}</td>
                      <td class="px-3 py-2 text-gray-700">{{ part.manufacturer }}</td>
                      <td class="px-3 py-2 text-center font-semibold text-gray-900">{{ part.quantity }}</td>
                      <td class="px-3 py-2 text-right text-gray-700">${{ part.unit_price.toLocaleString() }}</td>
                      <td class="px-3 py-2 text-right font-semibold text-purple-700">${{ part.subtotal.toLocaleString() }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              
              <!-- Parts Summary -->
              <div class="mt-4 pt-4 border-t border-purple-200 flex justify-end">
                <div class="space-y-2 w-48">
                  <div class="flex justify-between text-sm">
                    <span class="text-gray-700">Total Parts Cost:</span>
                    <span class="font-semibold text-gray-900">${{ selectedWorkOrder.cost_breakdown.parts_cost.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div v-else class="text-center py-6 text-gray-600">
              <p class="text-sm">No parts specified for this work order</p>
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-2xl border-t border-gray-200 flex justify-end gap-3">
          <button
            @click="handleMarkAsInvoiced(selectedWorkOrder.id)"
            :disabled="selectedWorkOrder.status === 'invoiced'"
            class="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {{ selectedWorkOrder.status === 'invoiced' ? 'Already Invoiced' : 'Mark as Invoiced' }}
          </button>
          <button
            @click="handleViewInvoice(selectedWorkOrder.id)"
            class="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            View Invoice
          </button>
          <button
            @click="handleCreateReport(selectedWorkOrder.id, selectedWorkOrder.aircraft_id)"
            class="px-6 py-2 bg-gradient-to-r from-cyan-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
            </svg>
            Create Report
          </button>
          <button
            @click="handleEditWorkOrder(selectedWorkOrder.id)"
            class="px-6 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Edit Work Order
          </button>
          <button
            @click="closeDetailModal"
            class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRouter } from 'vue-router';
import workOrderData from '../assets/data/workorder_dummy_50.json';

const router = useRouter();

// Data
const workOrders = ref(workOrderData);

// Filters
const searchQuery = ref('');
const filterStatus = ref('');
const filterPriority = ref('');
const itemsPerPage = ref(25);
const currentPage = ref(1);

// Modal
const showDetailModal = ref(false);
const selectedWorkOrder = ref(null);

// Statistics
const totalWorkOrders = computed(() => workOrders.value.length);
const newCount = computed(() => workOrders.value.filter(wo => wo.status === 'new').length);
const inProgressCount = computed(() => workOrders.value.filter(wo => wo.status === 'progress').length);
const completedCount = computed(() => workOrders.value.filter(wo => wo.status === 'completed').length);
const invoicedCount = computed(() => workOrders.value.filter(wo => wo.status === 'invoiced').length);
const cancelledCount = computed(() => workOrders.value.filter(wo => wo.status === 'cancelled').length);
const aogCount = computed(() => workOrders.value.filter(wo => wo.priority === 'AOG').length);

// Filtered work orders
const filteredWorkOrders = computed(() => {
  let result = workOrders.value;

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(wo =>
      wo.request_number.toLowerCase().includes(query) ||
      wo.short_description.toLowerCase().includes(query) ||
      wo.description.toLowerCase().includes(query) ||
      wo.assigned_to.toLowerCase().includes(query)
    );
  }

  if (filterStatus.value) {
    result = result.filter(wo => wo.status === filterStatus.value);
  }

  if (filterPriority.value) {
    result = result.filter(wo => wo.priority === filterPriority.value);
  }

  return result;
});

// Pagination
const totalPages = computed(() => Math.ceil(filteredWorkOrders.value.length / itemsPerPage.value));
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value);
const endIndex = computed(() => startIndex.value + itemsPerPage.value);
const paginatedWorkOrders = computed(() => filteredWorkOrders.value.slice(startIndex.value, endIndex.value));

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
const formatType = (type) => {
  const types = {
    engine_task: 'Engine Task',
    repair: 'Repair',
    scheduled_maintenance: 'Scheduled Maintenance',
    inspection: 'Inspection',
    modification: 'Modification'
  };
  return types[type] || type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const formatStatus = (status) => {
  const statuses = {
    new: 'New',
    progress: 'In Progress',
    completed: 'Completed',
    invoiced: 'Invoiced',
    cancelled: 'Cancelled'
  };
  return statuses[status] || status;
};

const getTypeClass = (type) => {
  const classes = {
    engine_task: 'bg-red-100 text-red-800',
    repair: 'bg-yellow-100 text-yellow-800',
    scheduled_maintenance: 'bg-blue-100 text-blue-800',
    inspection: 'bg-purple-100 text-purple-800',
    modification: 'bg-indigo-100 text-indigo-800'
  };
  return classes[type] || 'bg-gray-100 text-gray-800';
};

const getPriorityClass = (priority) => {
  const classes = {
    AOG: 'bg-red-100 text-red-800 font-bold',
    urgent: 'bg-orange-100 text-orange-800',
    high: 'bg-yellow-100 text-yellow-800',
    normal: 'bg-blue-100 text-blue-800',
    low: 'bg-gray-100 text-gray-800'
  };
  return classes[priority] || 'bg-gray-100 text-gray-800';
};

const getStatusClass = (status) => {
  const classes = {
    new: 'bg-blue-100 text-blue-800',
    progress: 'bg-yellow-100 text-yellow-800',
    completed: 'bg-green-100 text-green-800',
    invoiced: 'bg-purple-100 text-purple-800',
    cancelled: 'bg-gray-100 text-gray-800'
  };
  return classes[status] || 'bg-gray-100 text-gray-800';
};

const handleMarkAsInvoiced = (workOrderId) => {
  const index = workOrders.value.findIndex(wo => wo.id === workOrderId);
  if (index === -1) {
    alert('Work Order not found');
    return;
  }

  const updated = {
    ...workOrders.value[index],
    status: 'invoiced',
    invoice_date: new Date().toISOString()
  };

  workOrders.value.splice(index, 1, updated);

  if (selectedWorkOrder.value && selectedWorkOrder.value.id === workOrderId) {
    selectedWorkOrder.value = updated;
  }

  // Redirect to invoice page
  handleViewInvoice(workOrderId);
};

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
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
watch([searchQuery, filterStatus, filterPriority], () => {
  currentPage.value = 1;
});

// Action handlers
const handleAddWorkOrder = () => {
  router.push('/workorder/new');
};

const handleViewDetail = (workOrder) => {
  selectedWorkOrder.value = workOrder;
  showDetailModal.value = true;
};

const closeDetailModal = () => {
  showDetailModal.value = false;
  selectedWorkOrder.value = null;
};

const handleEditWorkOrder = (workOrderId) => {
  closeDetailModal();
  router.push(`/workorder/edit/${workOrderId}`);
};

const handleCreateReport = (workOrderId, aircraftId) => {
  closeDetailModal();
  // Route to MAREP form with workorder context
  router.push({
    name: 'marep_from_workorder',
    query: { 
      workorder_id: workOrderId,
      aircraft_id: aircraftId,
      from: 'workorder'
    }
  });
};

const handleViewInvoice = (workOrderId) => {
  closeDetailModal();
  router.push(`/workorder/${workOrderId}/invoice`);
};

const handleDeleteWorkOrder = (workOrderId, woNumber) => {
  if (confirm(`Are you sure you want to delete work order ${woNumber}?`)) {
    alert(`Work order ${woNumber} deleted successfully!`);
  }
};
</script>

<style scoped>
/* Custom scrollbar */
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
