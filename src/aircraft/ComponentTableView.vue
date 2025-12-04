<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 p-6">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
            Aircraft Components Management
          </h1>
          <p class="text-gray-600 mt-1">Manage and track all aircraft components inventory</p>
        </div>
        
        <div class="flex gap-3">
          <button
            @click="handleAddComponent"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Add Component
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
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Total Components</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalComponents }}</p>
          </div>
          <div class="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Installed</p>
            <p class="text-2xl font-bold text-green-600">{{ installedCount }}</p>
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
            <p class="text-sm text-gray-600">In Stock</p>
            <p class="text-2xl font-bold text-blue-600">{{ inStockCount }}</p>
          </div>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">In Maintenance</p>
            <p class="text-2xl font-bold text-orange-600">{{ inMaintenanceCount }}</p>
          </div>
          <div class="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Serviceable</p>
            <p class="text-2xl font-bold text-purple-600">{{ serviceableCount }}</p>
          </div>
          <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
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
              placeholder="Search by product code, serial number, or manufacturer..."
              class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-400 absolute left-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <!-- Component Type Filter -->
        <div>
          <select
            v-model="filterType"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            <option value="engine">Engine</option>
            <option value="apu">APU</option>
            <option value="landing_gear">Landing Gear</option>
            <option value="hydraulic">Hydraulic</option>
            <option value="avionics">Avionics</option>
          </select>
        </div>

        <!-- Status Filter -->
        <div>
          <select
            v-model="filterStatus"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="installed">Installed</option>
            <option value="in_stock">In Stock</option>
            <option value="in_maintenance">In Maintenance</option>
            <option value="serviceable">Serviceable</option>
            <option value="unserviceable">Unserviceable</option>
          </select>
        </div>

        <!-- Items per page -->
        <div>
          <select
            v-model.number="itemsPerPage"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option :value="10">10 per page</option>
            <option :value="25">25 per page</option>
            <option :value="50">50 per page</option>
            <option :value="100">100 per page</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
            <tr>
              <th class="px-4 py-3 text-left text-sm font-semibold">Product Code</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Type</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Serial Number</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Manufacturer</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">TSN (FH/FC)</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Status</th>
              <th class="px-4 py-3 text-left text-sm font-semibold">Location</th>
              <th class="px-4 py-3 text-center text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="component in paginatedComponents"
              :key="component.id"
              class="border-b border-gray-100 hover:bg-teal-50 transition-colors"
            >
              <td class="px-4 py-3">
                <div class="font-medium text-gray-900">{{ component.product_code }}</div>
                <div class="text-xs text-gray-500">PN: {{ component.part_number }}</div>
              </td>
              <td class="px-4 py-3">
                <span :class="getTypeClass(component.component_type)" class="px-2 py-1 rounded-full text-xs font-medium">
                  {{ formatType(component.component_type) }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">{{ component.serial_number }}</td>
              <td class="px-4 py-3 text-sm text-gray-700">{{ component.manufacturer }}</td>
              <td class="px-4 py-3 text-sm text-gray-700">
                <div>{{ component.tsn_fh || '-' }} / {{ component.tsn_fc || '-' }}</div>
              </td>
              <td class="px-4 py-3">
                <span :class="getStatusClass(component.current_status)" class="px-2 py-1 rounded-full text-xs font-medium">
                  {{ formatStatus(component.current_status) }}
                </span>
              </td>
              <td class="px-4 py-3 text-sm text-gray-700">{{ component.location }}</td>
              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <button
                    @click="handleViewDetail(component)"
                    class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="View Details"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button
                    @click="handleViewHistory(component.id)"
                    class="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                    title="View History"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                  <button
                    @click="handleEditComponent(component.id)"
                    class="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    @click="handleDeleteComponent(component.id, component.product_code)"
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
        <div v-if="paginatedComponents.length === 0" class="text-center py-12">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
          <p class="text-gray-600 font-medium">No components found</p>
          <p class="text-gray-500 text-sm">Try adjusting your search or filters</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
        <div class="text-sm text-gray-600">
          Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredComponents.length) }} of {{ filteredComponents.length }} components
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
                  ? 'bg-teal-600 text-white border-teal-600'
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
      <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="sticky top-0 bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-4 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-bold">Component Details</h2>
            <p class="text-teal-100 text-sm">{{ selectedComponent?.product_code }}</p>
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
        <div class="p-6 space-y-6" v-if="selectedComponent">
          <!-- Basic Information -->
          <div class="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-100">
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-600">Product Code</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.product_code }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Component Type</p>
                <p class="font-semibold text-gray-900">{{ formatType(selectedComponent.component_type) }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Serial Number</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.serial_number }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Manufacturer</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.manufacturer }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Part Number</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.part_number }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-600">Batch Number</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.batch_number }}</p>
              </div>
            </div>
          </div>

          <!-- Status & Location -->
          <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Status & Location
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <p class="text-sm text-gray-600">Current Status</p>
                <span :class="getStatusClass(selectedComponent.current_status)" class="inline-block px-3 py-1 rounded-full text-sm font-medium mt-1">
                  {{ formatStatus(selectedComponent.current_status) }}
                </span>
              </div>
              <div>
                <p class="text-sm text-gray-600">Location</p>
                <p class="font-semibold text-gray-900">{{ selectedComponent.location }}</p>
              </div>
              <div v-if="selectedComponent.installed_on_aircraft">
                <p class="text-sm text-gray-600">Installed On Aircraft</p>
                <p class="font-semibold text-gray-900">Aircraft #{{ selectedComponent.installed_on_aircraft }}</p>
              </div>
              <div v-if="selectedComponent.installed_date">
                <p class="text-sm text-gray-600">Installed Date</p>
                <p class="font-semibold text-gray-900">{{ formatDateTime(selectedComponent.installed_date) }}</p>
              </div>
            </div>
          </div>

          <!-- Life Limits & Usage -->
          <div class="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl p-6 border border-orange-100">
            <h3 class="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Life Limits & Usage
            </h3>
            <div class="grid grid-cols-2 gap-6">
              <!-- Flight Hours -->
              <div>
                <p class="text-sm text-gray-600 mb-2">Flight Hours (FH)</p>
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span>TSN:</span>
                    <span class="font-semibold">{{ selectedComponent.tsn_fh || 'N/A' }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span>Life Limit:</span>
                    <span class="font-semibold">{{ selectedComponent.life_limit_fh || 'N/A' }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span>Next Overhaul:</span>
                    <span class="font-semibold">{{ selectedComponent.next_overhaul_due_fh || 'N/A' }}</span>
                  </div>
                  <div v-if="selectedComponent.life_limit_fh && selectedComponent.tsn_fh" class="mt-2">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div
                        class="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full"
                        :style="{ width: `${(selectedComponent.tsn_fh / selectedComponent.life_limit_fh) * 100}%` }"
                      ></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">
                      {{ ((selectedComponent.tsn_fh / selectedComponent.life_limit_fh) * 100).toFixed(1) }}% used
                    </p>
                  </div>
                </div>
              </div>

              <!-- Flight Cycles -->
              <div>
                <p class="text-sm text-gray-600 mb-2">Flight Cycles (FC)</p>
                <div class="space-y-2">
                  <div class="flex justify-between text-sm">
                    <span>TSN:</span>
                    <span class="font-semibold">{{ selectedComponent.tsn_fc || 'N/A' }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span>Life Limit:</span>
                    <span class="font-semibold">{{ selectedComponent.life_limit_fc || 'N/A' }}</span>
                  </div>
                  <div class="flex justify-between text-sm">
                    <span>Next Overhaul:</span>
                    <span class="font-semibold">{{ selectedComponent.next_overhaul_due_fc || 'N/A' }}</span>
                  </div>
                  <div v-if="selectedComponent.life_limit_fc && selectedComponent.tsn_fc" class="mt-2">
                    <div class="w-full bg-gray-200 rounded-full h-2">
                      <div
                        class="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full"
                        :style="{ width: `${(selectedComponent.tsn_fc / selectedComponent.life_limit_fc) * 100}%` }"
                      ></div>
                    </div>
                    <p class="text-xs text-gray-500 mt-1">
                      {{ ((selectedComponent.tsn_fc / selectedComponent.life_limit_fc) * 100).toFixed(1) }}% used
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal Footer -->
        <div class="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-2xl border-t border-gray-200 flex justify-end gap-3">
          <button
            @click="handleEditComponent(selectedComponent.id)"
            class="px-6 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Edit Component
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
import componentData from '../assets/data/component_dummy_200.json';

const router = useRouter();

// Data
const components = ref(componentData);

// Filters
const searchQuery = ref('');
const filterType = ref('');
const filterStatus = ref('');
const itemsPerPage = ref(25);
const currentPage = ref(1);

// Modal
const showDetailModal = ref(false);
const selectedComponent = ref(null);

// Statistics
const totalComponents = computed(() => components.value.length);
const installedCount = computed(() => components.value.filter(c => c.current_status === 'installed').length);
const inStockCount = computed(() => components.value.filter(c => c.current_status === 'in_stock').length);
const inMaintenanceCount = computed(() => components.value.filter(c => c.current_status === 'in_maintenance').length);
const serviceableCount = computed(() => components.value.filter(c => c.current_status === 'serviceable').length);

// Filtered components
const filteredComponents = computed(() => {
  let result = components.value;

  // Search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(c =>
      c.product_code.toLowerCase().includes(query) ||
      c.serial_number.toLowerCase().includes(query) ||
      c.manufacturer.toLowerCase().includes(query) ||
      c.part_number.toLowerCase().includes(query)
    );
  }

  // Type filter
  if (filterType.value) {
    result = result.filter(c => c.component_type === filterType.value);
  }

  // Status filter
  if (filterStatus.value) {
    result = result.filter(c => c.current_status === filterStatus.value);
  }

  return result;
});

// Pagination
const totalPages = computed(() => Math.ceil(filteredComponents.value.length / itemsPerPage.value));
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value);
const endIndex = computed(() => startIndex.value + itemsPerPage.value);
const paginatedComponents = computed(() => filteredComponents.value.slice(startIndex.value, endIndex.value));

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
    engine: 'Engine',
    apu: 'APU',
    landing_gear: 'Landing Gear',
    hydraulic: 'Hydraulic',
    avionics: 'Avionics'
  };
  return types[type] || type;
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

const getTypeClass = (type) => {
  const classes = {
    engine: 'bg-red-100 text-red-800',
    apu: 'bg-blue-100 text-blue-800',
    landing_gear: 'bg-purple-100 text-purple-800',
    hydraulic: 'bg-orange-100 text-orange-800',
    avionics: 'bg-green-100 text-green-800'
  };
  return classes[type] || 'bg-gray-100 text-gray-800';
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
watch([searchQuery, filterType, filterStatus], () => {
  currentPage.value = 1;
});

// Action handlers
const handleAddComponent = () => {
  router.push('/aircraft/components/new');
};

const handleViewDetail = (component) => {
  selectedComponent.value = component;
  showDetailModal.value = true;
};

const closeDetailModal = () => {
  showDetailModal.value = false;
  selectedComponent.value = null;
};

const handleViewHistory = (componentId) => {
  router.push(`/aircraft/components/${componentId}/history`);
};

const handleEditComponent = (componentId) => {
  closeDetailModal();
  router.push(`/aircraft/components/edit/${componentId}`);
};

const handleDeleteComponent = (componentId, productCode) => {
  if (confirm(`Are you sure you want to delete component ${productCode}?`)) {
    // TODO: Call API to delete
    alert(`Component ${productCode} deleted successfully!`);
    // Refresh the list or remove from array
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

/* Modal scrollbar */
.overflow-y-auto::-webkit-scrollbar {
  width: 8px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 10px;
}

.overflow-y-auto::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>
