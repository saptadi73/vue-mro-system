<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
    <!-- Header Section -->
    <div class="mb-6">
      <div class="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 class="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Aircraft Management
          </h1>
          <p class="text-gray-600 mt-1">Manage your aircraft fleet data</p>
        </div>
        
        <!-- Buttons -->
        <div class="flex gap-3">
          <button
            @click="goToCalendar"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v2H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v2H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h12a1 1 0 100-2H6z" clip-rule="evenodd" />
            </svg>
            Calendar View
          </button>
          <button
            @click="handleAdd"
            class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            Add Aircraft
          </button>
        </div>
      </div>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Total Aircraft</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalAircraft }}</p>
          </div>
          <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Active</p>
            <p class="text-2xl font-bold text-green-600">{{ aircraftByStatus.active || 0 }}</p>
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
            <p class="text-sm text-gray-600">Maintenance</p>
            <p class="text-2xl font-bold text-orange-600">{{ (aircraftByStatus.heavy || 0) + (aircraftByStatus.maintenance || 0) }}</p>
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
            <p class="text-sm text-gray-600">Grounded</p>
            <p class="text-2xl font-bold text-red-600">{{ aircraftByStatus.grounded || 0 }}</p>
          </div>
          <div class="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Search and Filter Section -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div class="flex flex-col md:flex-row gap-4 items-center justify-between">
        <!-- Search Input -->
        <div class="w-full md:w-96">
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search by tail number, model, or operator..."
              class="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <!-- Filter by Status -->
        <div class="flex gap-2 items-center">
          <label class="text-sm font-medium text-gray-700">Status:</label>
          <select
            v-model="filterStatus"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="heavy">Heavy Maintenance</option>
            <option value="aog">AOG</option>
            <option value="storage">Storage</option>
          </select>
        </div>

        <!-- Results Count -->
        <div class="text-sm text-gray-600">
          Showing {{ paginatedAircraft.length }} of {{ filteredAircraft.length }} results
        </div>
      </div>
    </div>

    <!-- Table Section -->
    <div class="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gradient-to-r from-gray-50 to-gray-100">
            <tr>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Photo
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Aircraft
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Model
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Flight Hours / Cycles
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Location
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Last Inspection
              </th>
              <th scope="col" class="px-4 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Next Inspection
              </th>
              <th scope="col" class="px-4 py-4 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="aircraft in paginatedAircraft" :key="aircraft.id" class="hover:bg-blue-50 transition-colors cursor-pointer" @click="viewAircraftDetail(aircraft.id)">
              <!-- Photo -->
              <td class="px-4 py-3 whitespace-nowrap">
                <img 
                  :src="getImagePath(aircraft.photo_aircraft)" 
                  :alt="aircraft.tail_number"
                  class="w-16 h-16 object-cover rounded-lg border-2 border-gray-200"
                />
              </td>

              <!-- Aircraft & Operator -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm font-semibold text-blue-600">{{ aircraft.tail_number }}</div>
                <div class="text-xs text-gray-500">MSN: {{ aircraft.msn }} • {{ aircraft.operator_id }}</div>
              </td>

              <!-- Model -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ aircraft.model_name }}</div>
                <div class="text-xs text-gray-500">{{ aircraft.manufacturer_id }}</div>
              </td>

              <!-- Flight Hours / Cycles -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">{{ aircraft.flight_hours.toLocaleString() }} FH</div>
                <div class="text-xs text-gray-500">{{ aircraft.cycles.toLocaleString() }} CYC</div>
              </td>

              <!-- Status -->
              <td class="px-4 py-3 whitespace-nowrap">
                <span 
                  class="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="{
                    'bg-green-100 text-green-800': aircraft.status_aircraft === 'active',
                    'bg-orange-100 text-orange-800': aircraft.status_aircraft === 'heavy' || aircraft.status_aircraft === 'maintenance',
                    'bg-red-100 text-red-800': aircraft.status_aircraft === 'grounded',
                    'bg-gray-100 text-gray-800': !['active', 'heavy', 'maintenance', 'grounded'].includes(aircraft.status_aircraft)
                  }"
                >
                  {{ aircraft.status_aircraft }}
                </span>
              </td>

              <!-- Location -->
              <td class="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                {{ aircraft.location_aircraft }}
              </td>

              <!-- Last Inspection -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm text-gray-900">{{ formatDate(aircraft.last_inspection_date) }}</div>
              </td>

              <!-- Next Inspection -->
              <td class="px-4 py-3 whitespace-nowrap">
                <div class="text-sm font-medium" :class="getInspectionClass(aircraft.next_inspection_due)">
                  {{ formatDate(aircraft.next_inspection_due) }}
                </div>
              </td>

              <!-- Actions -->
              <td class="px-4 py-3 whitespace-nowrap text-center" @click.stop>
                <div class="flex flex-col gap-2">
                  <!-- CRUD Actions Row + Schedule -->
                  <div class="flex items-center justify-center gap-2">
                    <button
                      @click="handleEdit(aircraft.id)"
                      class="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors group"
                      title="Edit Aircraft"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      @click="handleDelete(aircraft.id, aircraft.tail_number)"
                      class="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors group"
                      title="Delete Aircraft"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                    
                    <!-- SCHEDULE (Maintenance Schedule) -->
                    <button
                      @click="handleSchedule(aircraft.id)"
                      class="p-2 text-orange-600 hover:bg-orange-100 rounded-lg transition-colors group relative"
                      title="Maintenance Schedule"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">SCHEDULE</span>
                    </button>
                  </div>

                  <!-- Maintenance Actions Row -->
                  <div class="flex items-center justify-center gap-1">
                    <!-- MPD (Maintenance Program Document) -->
                    <button
                      @click="handleMPD(aircraft.id)"
                      class="p-2 text-purple-600 hover:bg-purple-100 rounded-lg transition-colors group relative"
                      title="Maintenance Program"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">MPD</span>
                    </button>
                    
                    <!-- PIREP (Pilot Reports) -->
                    <button
                      @click="handlePIREP(aircraft.id)"
                      class="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors group relative"
                      title="Pilot Reports"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <span class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">PIREP</span>
                    </button>
                    
                    <!-- TECH (Technician Maintenance Report) -->
                    <button
                      @click="handleMaintenanceReport(aircraft.id)"
                      class="p-2 text-teal-600 hover:bg-teal-100 rounded-lg transition-colors group relative"
                      title="Maintenance Report"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">TECH</span>
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div class="bg-gray-50 px-4 py-3 border-t border-gray-200">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <!-- Per Page Selector -->
          <div class="flex items-center gap-2">
            <label class="text-sm text-gray-700">Show:</label>
            <select
              v-model="itemsPerPage"
              class="px-3 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option :value="10">10</option>
              <option :value="25">25</option>
              <option :value="50">50</option>
              <option :value="100">100</option>
            </select>
            <span class="text-sm text-gray-700">per page</span>
          </div>

          <!-- Pagination Info -->
          <div class="text-sm text-gray-700">
            Page {{ currentPage }} of {{ totalPages }} ({{ filteredAircraft.length }} total)
          </div>

          <!-- Pagination Buttons -->
          <div class="flex items-center gap-2">
            <button
              @click="goToPage(1)"
              :disabled="currentPage === 1"
              class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="First Page"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
            
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Previous"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <!-- Page Numbers -->
            <template v-for="page in displayedPages" :key="page">
              <button
                v-if="page !== '...'"
                @click="goToPage(page)"
                :class="[
                  'px-3 py-1.5 border rounded-lg transition-colors',
                  currentPage === page
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'border-gray-300 hover:bg-gray-100'
                ]"
              >
                {{ page }}
              </button>
              <span v-else class="px-2 text-gray-500">...</span>
            </template>

            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Next"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              @click="goToPage(totalPages)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              title="Last Page"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredAircraft.length === 0" class="text-center py-12 bg-white rounded-xl shadow-lg border border-gray-100 mt-4">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <h3 class="text-lg font-medium text-gray-900 mb-2">No Aircraft Found</h3>
      <p class="text-gray-500 mb-4">{{ searchQuery ? 'Try adjusting your search or filter criteria.' : 'Get started by adding your first aircraft.' }}</p>
      <button
        @click="handleAdd"
        class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
        </svg>
        Add Your First Aircraft
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';

// Function to get image path
const getImagePath = (imageName) => {
  if (!imageName) return '';
  try {
    return new URL(`../assets/images/aircraft/${imageName}`, import.meta.url).href;
  } catch (e) {
    console.error('Image not found:', imageName);
    return '';
  }
};

const router = useRouter();
const aircraftStore = useAircraftStore();

// Computed properties from store
const aircraftList = computed(() => aircraftStore.aircraftList);
const totalAircraft = computed(() => aircraftStore.totalAircraft);
const aircraftByStatus = computed(() => aircraftStore.aircraftByStatus);

// Search and filter state
const searchQuery = ref('');
const filterStatus = ref('all');
const currentPage = ref(1);
const itemsPerPage = ref(10);

// Filtered aircraft based on search and filter
const filteredAircraft = computed(() => {
  let result = aircraftList.value;

  // Apply search filter
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(aircraft => 
      aircraft.tailNumber.toLowerCase().includes(query) ||
      aircraft.model.toLowerCase().includes(query) ||
      aircraft.operator.toLowerCase().includes(query)
    );
  }

  // Apply status filter
  if (filterStatus.value && filterStatus.value !== 'all') {
    result = result.filter(aircraft => aircraft.status === filterStatus.value);
  }

  return result;
});

// Paginated aircraft
const paginatedAircraft = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return filteredAircraft.value.slice(start, end);
});

// Total pages
const totalPages = computed(() => {
  return Math.ceil(filteredAircraft.value.length / itemsPerPage.value);
});

// Displayed page numbers with ellipsis
const displayedPages = computed(() => {
  const pages = [];
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 7) {
    // Show all pages if 7 or less
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
  } else {
    // Always show first page
    pages.push(1);

    if (current > 3) {
      pages.push('...');
    }

    // Show pages around current page
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (current < total - 2) {
      pages.push('...');
    }

    // Always show last page
    pages.push(total);
  }

  return pages;
});

// Navigate to page
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

// Reset to first page when search or filter changes
watch([searchQuery, filterStatus], () => {
  currentPage.value = 1;
});

// CRUD Handlers
const handleAdd = () => {
  router.push('/aircraft/new');
};

const goToCalendar = () => {
  router.push('/aircraft/calendar');
};

const handleEdit = (id) => {
  router.push(`/aircraft/edit/${id}`);
};

const handleDelete = (id, tailNumber) => {
  if (confirm(`Are you sure you want to delete aircraft ${tailNumber}?\nThis action cannot be undone.`)) {
    aircraftStore.deleteAircraft(id);
  }
};

// Maintenance Action Handlers
const handleMPD = (id) => {
  // Navigate to MPD/AMP Data page
  router.push(`/aircraft/${id}/mpd`);
};

const handlePIREP = (id) => {
  // Navigate to Pilot Reports page
  router.push(`/aircraft/${id}/pirep`);
};

const handleMaintenanceReport = (id) => {
  // Navigate to Technician Maintenance Report page
  router.push(`/aircraft/${id}/maintenance-report`);
};

const handleSchedule = (id) => {
  // Navigate to Maintenance Schedule page
  router.push(`/aircraft/${id}/maintenance-schedule`);
};

// View aircraft detail
const viewAircraftDetail = (id) => {
  router.push(`/aircraft/profile/${id}`);
};

// Helper functions
const formatDate = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const getInspectionClass = (dateString) => {
  if (!dateString) return 'text-gray-900';
  
  const today = new Date();
  const inspectionDate = new Date(dateString);
  const diffTime = inspectionDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return 'text-red-600'; // Overdue
  } else if (diffDays <= 30) {
    return 'text-orange-600'; // Due soon
  } else {
    return 'text-green-600'; // Good
  }
};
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
