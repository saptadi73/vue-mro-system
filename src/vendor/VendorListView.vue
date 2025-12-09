<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Vendor Management
            </h1>
            <p class="text-gray-600 mt-1">Manage approved vendors and MRO service providers</p>
          </div>
          
          <button
            @click="showAddVendorModal = true"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Add Vendor
          </button>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div class="bg-white rounded-xl shadow-lg border border-blue-100 p-4">
          <div class="text-blue-600 text-2xl font-bold">{{ totalVendors }}</div>
          <div class="text-gray-600 text-sm mt-1">Total Vendors</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-green-100 p-4">
          <div class="text-green-600 text-2xl font-bold">{{ approvedCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Approved</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-yellow-100 p-4">
          <div class="text-yellow-600 text-2xl font-bold">{{ pendingCount }}</div>
          <div class="text-gray-600 text-sm mt-1">Pending</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-purple-100 p-4">
          <div class="text-purple-600 text-2xl font-bold">{{ oemAuthorizedCount }}</div>
          <div class="text-gray-600 text-sm mt-1">OEM Authorized</div>
        </div>
        <div class="bg-white rounded-xl shadow-lg border border-indigo-100 p-4">
          <div class="text-indigo-600 text-2xl font-bold">{{ avgRating.toFixed(1) }}</div>
          <div class="text-gray-600 text-sm mt-1">Avg Rating</div>
        </div>
      </div>

      <!-- Search and Filters -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-4 mb-6">
        <div class="flex flex-col md:flex-row gap-3 flex-wrap">
          <div class="flex-1 min-w-64">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search vendors by name, country, or capability..."
              class="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select
            v-model="filterType"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Types</option>
            <option value="mro_shop">MRO Shop</option>
            <option value="parts_supplier">Parts Supplier</option>
            <option value="oem">OEM</option>
            <option value="tool_supplier">Tool Supplier</option>
          </select>
          <select
            v-model="filterApproved"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
          </select>
          <select
            v-model="filterOEM"
            class="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All OEM Status</option>
            <option value="yes">OEM Authorized</option>
            <option value="no">Non-OEM</option>
          </select>
        </div>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-6">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <tr>
                <th class="px-6 py-3 text-left text-sm font-semibold">#</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Vendor Name</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Type</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Country</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Rating</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Lead Time</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Status</th>
                <th class="px-6 py-3 text-left text-sm font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr
                v-for="vendor in paginatedVendors"
                :key="vendor.id"
                class="hover:bg-blue-50 transition-colors"
              >
                <td class="px-6 py-4 text-sm text-gray-900">{{ vendor.id }}</td>
                <td class="px-6 py-4">
                  <div class="flex flex-col">
                    <span class="text-sm font-medium text-gray-900">{{ vendor.vendor_name }}</span>
                    <span class="text-xs text-gray-500">{{ vendor.email }}</span>
                  </div>
                </td>
                <td class="px-6 py-4">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {{ formatVendorType(vendor.vendor_type) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm text-gray-900">{{ vendor.country }}</td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span class="text-sm font-medium text-gray-900">{{ vendor.rating_score }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 text-sm text-gray-900">{{ vendor.lead_time_days }} days</td>
                <td class="px-6 py-4">
                  <span
                    :class="[
                      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                      vendor.approved_flag
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    ]"
                  >
                    {{ vendor.approved_flag ? 'Approved' : 'Pending' }}
                  </span>
                  <span
                    v-if="vendor.is_oem_authorized"
                    class="ml-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
                    title="OEM Authorized"
                  >
                    OEM
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex gap-2">
                    <button
                      @click="viewVendor(vendor)"
                      class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd" />
                      </svg>
                    </button>
                    <button
                      @click="editVendor(vendor)"
                      class="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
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
      </div>

      <!-- Pagination -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-4">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <div class="text-sm text-gray-600">
            Showing {{ startIndex + 1 }} to {{ Math.min(endIndex, filteredVendors.length) }} of {{ filteredVendors.length }} vendors
          </div>
          
          <div class="flex items-center gap-2">
            <button
              @click="currentPage = 1"
              :disabled="currentPage === 1"
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              First
            </button>
            <button
              @click="currentPage--"
              :disabled="currentPage === 1"
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Prev
            </button>
            
            <div class="flex gap-1">
              <button
                v-for="page in visiblePages"
                :key="page"
                @click="currentPage = page"
                :class="[
                  'px-3 py-2 border rounded-lg',
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-50'
                ]"
              >
                {{ page }}
              </button>
            </div>
            
            <button
              @click="currentPage++"
              :disabled="currentPage === totalPages"
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
            <button
              @click="currentPage = totalPages"
              :disabled="currentPage === totalPages"
              class="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Last
            </button>
          </div>

          <select
            v-model="itemsPerPage"
            class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option :value="10">10 per page</option>
            <option :value="25">25 per page</option>
            <option :value="50">50 per page</option>
          </select>
        </div>
      </div>
    </div>

    <!-- View Vendor Modal -->
    <div
      v-if="showViewModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showViewModal = false"
    >
      <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex justify-between items-center rounded-t-2xl">
          <h2 class="text-2xl font-bold">Vendor Details</h2>
          <button
            @click="showViewModal = false"
            class="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-6" v-if="selectedVendor">
          <!-- Basic Info -->
          <div class="mb-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Basic Information
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
              <div>
                <label class="text-sm font-medium text-gray-600">Vendor Name</label>
                <p class="text-base font-semibold text-gray-900 mt-1">{{ selectedVendor.vendor_name }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Type</label>
                <p class="text-base text-gray-900 mt-1">{{ formatVendorType(selectedVendor.vendor_type) }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Country</label>
                <p class="text-base text-gray-900 mt-1">{{ selectedVendor.country }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Address</label>
                <p class="text-base text-gray-900 mt-1">{{ selectedVendor.address }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Rating</label>
                <div class="flex items-center gap-2 mt-1">
                  <div class="flex">
                    <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" 
                      :class="['h-5 w-5', i <= Math.round(selectedVendor.rating_score / 20) ? 'text-yellow-400' : 'text-gray-300']"
                      viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <span class="text-base font-semibold text-gray-900">{{ selectedVendor.rating_score }}/100</span>
                </div>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Lead Time</label>
                <p class="text-base text-gray-900 mt-1">{{ selectedVendor.lead_time_days }} days</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Status</label>
                <div class="flex gap-2 mt-1">
                  <span
                    :class="[
                      'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                      selectedVendor.approved_flag
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    ]"
                  >
                    {{ selectedVendor.approved_flag ? 'Approved' : 'Pending' }}
                  </span>
                  <span
                    v-if="selectedVendor.is_oem_authorized"
                    class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800"
                  >
                    OEM Authorized
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Info -->
          <div class="mb-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Contact Information
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 rounded-xl p-4">
              <div>
                <label class="text-sm font-medium text-gray-600">Contact Person</label>
                <p class="text-base text-gray-900 mt-1">{{ selectedVendor.contact_person }}</p>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Email</label>
                <a :href="`mailto:${selectedVendor.email}`" class="text-base text-blue-600 hover:underline mt-1 block">{{ selectedVendor.email }}</a>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Phone</label>
                <a :href="`tel:${selectedVendor.phone}`" class="text-base text-blue-600 hover:underline mt-1 block">{{ selectedVendor.phone }}</a>
              </div>
              <div>
                <label class="text-sm font-medium text-gray-600">Website</label>
                <a :href="selectedVendor.website" target="_blank" class="text-base text-blue-600 hover:underline mt-1 block">{{ selectedVendor.website }}</a>
              </div>
            </div>
          </div>

          <!-- Capabilities -->
          <div class="mb-6">
            <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
              Capabilities & Support
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-blue-50 rounded-xl p-4">
                <label class="text-sm font-medium text-gray-600 mb-2 block">Approved Aircraft</label>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="aircraft in selectedVendor.approved_for"
                    :key="aircraft"
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-200 text-blue-800"
                  >
                    {{ aircraft }}
                  </span>
                </div>
              </div>
              <div class="bg-green-50 rounded-xl p-4">
                <label class="text-sm font-medium text-gray-600 mb-2 block">Repair Capabilities</label>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="capability in selectedVendor.repair_capability_list"
                    :key="capability"
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-200 text-green-800"
                  >
                    {{ capability }}
                  </span>
                </div>
              </div>
              <div class="bg-purple-50 rounded-xl p-4">
                <label class="text-sm font-medium text-gray-600 mb-2 block">Component Support</label>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="component in selectedVendor.component_supported"
                    :key="component"
                    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-200 text-purple-800"
                  >
                    {{ component.replace(/_/g, ' ') }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add/Edit Vendor Modal -->
    <div
      v-if="showAddVendorModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="showAddVendorModal = false"
    >
      <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-4 flex justify-between items-center rounded-t-2xl">
          <h2 class="text-2xl font-bold">{{ isEditMode ? 'Edit Vendor' : 'Add New Vendor' }}</h2>
          <button
            @click="closeAddModal"
            class="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form @submit.prevent="saveVendor" class="p-6">
          <!-- Basic Information -->
          <div class="mb-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Basic Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Vendor Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.vendor_name"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., ABC Aerospace Ltd"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Vendor Type <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="vendorForm.vendor_type"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="mro_shop">MRO Shop</option>
                  <option value="parts_supplier">Parts Supplier</option>
                  <option value="oem">OEM</option>
                  <option value="tool_supplier">Tool Supplier</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Country <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.country"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., United States"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Address <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.address"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 123 Aviation Street"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Lead Time (days) <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="vendorForm.lead_time_days"
                  type="number"
                  required
                  min="1"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 30"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Rating Score (0-100)
                </label>
                <input
                  v-model.number="vendorForm.rating_score"
                  type="number"
                  min="0"
                  max="100"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 85"
                />
              </div>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="mb-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Contact Person <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.contact_person"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., John Doe"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Email <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.email"
                  type="email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., contact@vendor.com"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Phone <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="vendorForm.phone"
                  type="tel"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., +1-234-567-8900"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Website
                </label>
                <input
                  v-model="vendorForm.website"
                  type="url"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., https://www.vendor.com"
                />
              </div>
            </div>
          </div>

          <!-- Status -->
          <div class="mb-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Status & Authorization</h3>
            <div class="flex gap-6">
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  v-model="vendorForm.approved_flag"
                  type="checkbox"
                  class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span class="text-sm font-medium text-gray-700">Approved Vendor</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input
                  v-model="vendorForm.is_oem_authorized"
                  type="checkbox"
                  class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                />
                <span class="text-sm font-medium text-gray-700">OEM Authorized</span>
              </label>
            </div>
          </div>

          <!-- Capabilities (simplified) -->
          <div class="mb-6">
            <h3 class="text-lg font-bold text-gray-900 mb-4">Capabilities (comma-separated)</h3>
            <div class="grid grid-cols-1 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Approved Aircraft (e.g., B737, A320, B787)
                </label>
                <input
                  v-model="approvedAircraftInput"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="B737, A320, B787"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Repair Capabilities (e.g., Engine, Avionics, Hydraulics)
                </label>
                <input
                  v-model="repairCapabilityInput"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Engine, Avionics, Hydraulics"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Component Support (e.g., sensor, landing_gear, hydraulic_pump)
                </label>
                <input
                  v-model="componentSupportInput"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="sensor, landing_gear, hydraulic_pump"
                />
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3 justify-end">
            <button
              type="button"
              @click="closeAddModal"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              {{ isEditMode ? 'Update Vendor' : 'Add Vendor' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import vendorData from '../assets/data/vendor_dummy_50.json';

// Data
const vendors = ref([...vendorData]);

// Search and Filters
const searchQuery = ref('');
const filterType = ref('');
const filterApproved = ref('');
const filterOEM = ref('');

// Pagination
const currentPage = ref(1);
const itemsPerPage = ref(10);

// Modals
const showViewModal = ref(false);
const showAddVendorModal = ref(false);
const selectedVendor = ref(null);
const isEditMode = ref(false);

// Form
const vendorForm = ref({
  vendor_name: '',
  vendor_type: '',
  address: '',
  country: '',
  approved_for: [],
  repair_capability_list: [],
  component_supported: [],
  is_oem_authorized: false,
  lead_time_days: 30,
  rating_score: 0,
  contact_person: '',
  email: '',
  phone: '',
  website: '',
  approved_flag: false
});

// Input helpers for arrays
const approvedAircraftInput = ref('');
const repairCapabilityInput = ref('');
const componentSupportInput = ref('');

// Statistics
const totalVendors = computed(() => vendors.value.length);
const approvedCount = computed(() => vendors.value.filter(v => v.approved_flag).length);
const pendingCount = computed(() => vendors.value.filter(v => !v.approved_flag).length);
const oemAuthorizedCount = computed(() => vendors.value.filter(v => v.is_oem_authorized).length);
const avgRating = computed(() => {
  const sum = vendors.value.reduce((acc, v) => acc + v.rating_score, 0);
  return vendors.value.length > 0 ? sum / vendors.value.length : 0;
});

// Filtered vendors
const filteredVendors = computed(() => {
  let result = vendors.value;

  // Search
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(v =>
      v.vendor_name.toLowerCase().includes(query) ||
      v.country.toLowerCase().includes(query) ||
      v.email.toLowerCase().includes(query) ||
      v.repair_capability_list.some(cap => cap.toLowerCase().includes(query)) ||
      v.approved_for.some(aircraft => aircraft.toLowerCase().includes(query))
    );
  }

  // Filter by type
  if (filterType.value) {
    result = result.filter(v => v.vendor_type === filterType.value);
  }

  // Filter by approval status
  if (filterApproved.value === 'approved') {
    result = result.filter(v => v.approved_flag === true);
  } else if (filterApproved.value === 'pending') {
    result = result.filter(v => v.approved_flag === false);
  }

  // Filter by OEM status
  if (filterOEM.value === 'yes') {
    result = result.filter(v => v.is_oem_authorized === true);
  } else if (filterOEM.value === 'no') {
    result = result.filter(v => v.is_oem_authorized === false);
  }

  return result;
});

// Pagination computed
const totalPages = computed(() => Math.ceil(filteredVendors.value.length / itemsPerPage.value));
const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value);
const endIndex = computed(() => startIndex.value + itemsPerPage.value);

const paginatedVendors = computed(() => {
  return filteredVendors.value.slice(startIndex.value, endIndex.value);
});

const visiblePages = computed(() => {
  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage.value - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages.value, start + maxVisible - 1);

  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return pages;
});

// Methods
const formatVendorType = (type) => {
  return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const viewVendor = (vendor) => {
  selectedVendor.value = vendor;
  showViewModal.value = true;
};

const editVendor = (vendor) => {
  isEditMode.value = true;
  selectedVendor.value = vendor;
  
  // Populate form
  vendorForm.value = {
    id: vendor.id,
    vendor_name: vendor.vendor_name,
    vendor_type: vendor.vendor_type,
    address: vendor.address,
    country: vendor.country,
    approved_for: [...vendor.approved_for],
    repair_capability_list: [...vendor.repair_capability_list],
    component_supported: [...vendor.component_supported],
    is_oem_authorized: vendor.is_oem_authorized,
    lead_time_days: vendor.lead_time_days,
    rating_score: vendor.rating_score,
    contact_person: vendor.contact_person,
    email: vendor.email,
    phone: vendor.phone,
    website: vendor.website,
    approved_flag: vendor.approved_flag
  };
  
  // Populate input helpers
  approvedAircraftInput.value = vendor.approved_for.join(', ');
  repairCapabilityInput.value = vendor.repair_capability_list.join(', ');
  componentSupportInput.value = vendor.component_supported.join(', ');
  
  showAddVendorModal.value = true;
};

const closeAddModal = () => {
  showAddVendorModal.value = false;
  isEditMode.value = false;
  resetForm();
};

const resetForm = () => {
  vendorForm.value = {
    vendor_name: '',
    vendor_type: '',
    address: '',
    country: '',
    approved_for: [],
    repair_capability_list: [],
    component_supported: [],
    is_oem_authorized: false,
    lead_time_days: 30,
    rating_score: 0,
    contact_person: '',
    email: '',
    phone: '',
    website: '',
    approved_flag: false
  };
  approvedAircraftInput.value = '';
  repairCapabilityInput.value = '';
  componentSupportInput.value = '';
};

const saveVendor = () => {
  // Parse comma-separated inputs
  vendorForm.value.approved_for = approvedAircraftInput.value
    .split(',')
    .map(s => s.trim())
    .filter(s => s);
  
  vendorForm.value.repair_capability_list = repairCapabilityInput.value
    .split(',')
    .map(s => s.trim())
    .filter(s => s);
  
  vendorForm.value.component_supported = componentSupportInput.value
    .split(',')
    .map(s => s.trim())
    .filter(s => s);

  if (isEditMode.value) {
    // Update existing vendor
    const index = vendors.value.findIndex(v => v.id === vendorForm.value.id);
    if (index !== -1) {
      vendors.value[index] = { ...vendorForm.value };
      alert('Vendor updated successfully!');
    }
  } else {
    // Add new vendor
    const newVendor = {
      id: vendors.value.length + 1,
      ...vendorForm.value
    };
    vendors.value.push(newVendor);
    alert('Vendor added successfully!');
  }

  closeAddModal();
};

// Watch for pagination changes
const resetPagination = () => {
  currentPage.value = 1;
};

// Reset pagination when filters change
const resetFilters = () => {
  searchQuery.value = '';
  filterType.value = '';
  filterApproved.value = '';
  filterOEM.value = '';
  resetPagination();
};

onMounted(() => {
  console.log('Vendor List loaded:', vendors.value.length, 'vendors');
});
</script>

<style scoped>
input:focus, select:focus, textarea:focus {
  outline: none;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>
