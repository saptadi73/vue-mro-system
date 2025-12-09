<template>
  <div class="min-h-screen p-6 w-[80vw] bg-gradient-to-br from-slate-50 via-red-50 to-pink-50">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              New Maintenance Request
            </h1>
            <p class="text-gray-600 mt-1">Create a new maintenance request for aircraft</p>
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

      <!-- Form -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <form @submit.prevent="handleSubmit">
          <!-- Request Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Request Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Aircraft Selection -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Select Aircraft <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="selectedAircraftId"
                  required
                  @change="onAircraftChange"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">-- Select Aircraft --</option>
                  <option 
                    v-for="aircraft in aircraftList" 
                    :key="aircraft.id" 
                    :value="aircraft.id"
                  >
                    {{ aircraft.tail_number }} - {{ aircraft.model_name }} ({{ aircraft.status_aircraft }})
                  </option>
                </select>
                
                <!-- Aircraft Info Card -->
                <div v-if="selectedAircraft" class="mt-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p class="text-gray-600">MSN</p>
                      <p class="font-semibold text-gray-900">{{ selectedAircraft.msn }}</p>
                    </div>
                    <div>
                      <p class="text-gray-600">Manufacturer</p>
                      <p class="font-semibold text-gray-900">{{ selectedAircraft.manufacturer_id }}</p>
                    </div>
                    <div>
                      <p class="text-gray-600">Flight Hours</p>
                      <p class="font-semibold text-gray-900">{{ selectedAircraft.flight_hours?.toLocaleString() || 'N/A' }} FH</p>
                    </div>
                    <div>
                      <p class="text-gray-600">Location</p>
                      <p class="font-semibold text-gray-900">{{ selectedAircraft.location_aircraft || 'N/A' }}</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Request Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Request Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.request_date"
                  type="datetime-local"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Reported By -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Reported By <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.reported_by"
                  type="text"
                  required
                  placeholder="e.g., FO John Doe / Engineer AME-1234"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Priority -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Priority <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.priority"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Select Priority</option>
                  <option value="AOG">AOG (Aircraft on Ground)</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="normal">Normal</option>
                  <option value="low">Low</option>
                </select>
              </div>

              <!-- Request Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Request Type <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.request_type"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="corrective">Corrective Maintenance</option>
                  <option value="preventive">Preventive Maintenance</option>
                  <option value="inspection">Inspection</option>
                  <option value="modification">Modification</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Defect Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Defect Information
            </h2>
            
            <div class="grid grid-cols-1 gap-4">
              <!-- Defect Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Defect Description <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.defect_description"
                  required
                  rows="4"
                  placeholder="Describe the defect or maintenance requirement in detail..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                ></textarea>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                <!-- Severity -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Severity <span class="text-red-500">*</span>
                  </label>
                  <select
                    v-model="formData.severity"
                    required
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select Severity</option>
                    <option value="critical">Critical</option>
                    <option value="major">Major</option>
                    <option value="minor">Minor</option>
                  </select>
                </div>

                <!-- Defect Category -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    v-model="formData.defect_category"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select Category</option>
                    <option value="malfunction">Malfunction</option>
                    <option value="damage">Damage</option>
                    <option value="wear">Wear</option>
                    <option value="corrosion">Corrosion</option>
                    <option value="leak">Leak</option>
                    <option value="crack">Crack</option>
                  </select>
                </div>

                <!-- Flight Phase -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Flight Phase
                  </label>
                  <select
                    v-model="formData.flight_phase"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="">Select Phase</option>
                    <option value="pre-flight">Pre-flight</option>
                    <option value="taxi">Taxi</option>
                    <option value="takeoff">Takeoff</option>
                    <option value="climbing">Climbing</option>
                    <option value="cruise">Cruise</option>
                    <option value="descending">Descending</option>
                    <option value="landing">Landing</option>
                    <option value="post-flight">Post-flight</option>
                    <option value="ground">Ground Operation</option>
                  </select>
                </div>
              </div>

              <!-- ATA & Location -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    ATA Chapter
                  </label>
                  <input
                    v-model="formData.ata_chapter"
                    type="text"
                    placeholder="e.g., 71 - Powerplant"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Defect Location
                  </label>
                  <input
                    v-model="formData.location"
                    type="text"
                    placeholder="e.g., Left Wing, Engine #1"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Maintenance Details Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Maintenance Details
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Maintenance Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Maintenance Type
                </label>
                <select
                  v-model="formData.maintenance_type"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="replacement">Replacement</option>
                  <option value="repair">Repair</option>
                  <option value="inspection">Inspection</option>
                  <option value="overhaul">Overhaul</option>
                  <option value="adjustment">Adjustment</option>
                  <option value="troubleshooting">Troubleshooting</option>
                </select>
              </div>

              <!-- MRO Service Selection -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Recommended MRO Service
                </label>
                <select
                  v-model="selectedServiceId"
                  @change="onServiceChange"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">-- Browse Available Services (Optional) --</option>
                  <optgroup v-for="category in serviceCategories" :key="category" :label="category">
                    <option 
                      v-for="service in getServicesByCategory(category)" 
                      :key="service.id" 
                      :value="service.id"
                    >
                      {{ service.service_code }} - {{ service.service_name }}
                    </option>
                  </optgroup>
                </select>
                
                <!-- Service Info Card -->
                <div v-if="selectedService" class="mt-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <div class="flex justify-between items-start mb-3">
                    <div>
                      <p class="text-sm font-semibold text-gray-900">{{ selectedService.service_name }}</p>
                      <p class="text-xs text-gray-600 mt-1">{{ selectedService.service_code }} - {{ selectedService.category }}</p>
                    </div>
                    <div class="text-right">
                      <p class="text-xs text-gray-600">Estimated Cost</p>
                      <p class="text-lg font-bold text-blue-600">${{ selectedService.base_price_usd.toLocaleString() }}</p>
                    </div>
                  </div>
                  <div class="grid grid-cols-3 gap-3 text-xs">
                    <div class="bg-white rounded p-2">
                      <p class="text-gray-600">Labor Hours</p>
                      <p class="font-semibold text-gray-900">{{ selectedService.labor_hours }} hrs</p>
                    </div>
                    <div class="bg-white rounded p-2">
                      <p class="text-gray-600">Duration</p>
                      <p class="font-semibold text-gray-900">{{ selectedService.estimated_duration_days }} days</p>
                    </div>
                    <div class="bg-white rounded p-2">
                      <p class="text-gray-600">Warranty</p>
                      <p class="font-semibold text-gray-900">{{ selectedService.warranty_months }} mos</p>
                    </div>
                  </div>
                  <div class="mt-2 text-xs">
                    <span class="inline-block bg-green-100 text-green-800 px-2 py-1 rounded mr-1">{{ selectedService.skill_level }}</span>
                    <span class="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded">ATA {{ selectedService.ata_chapter }}</span>
                  </div>
                </div>
              </div>

              <!-- Due Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Due Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.due_date"
                  type="datetime-local"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Cost Estimation Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Cost Estimation
            </h2>

            <!-- Cost Input Fields -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <!-- Labor Hours -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Labor Hours
                </label>
                <input
                  v-model.number="formData.estimated_manhours"
                  type="number"
                  step="0.5"
                  placeholder="e.g., 24"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Labor Rate per Hour -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Labor Rate per Hour (USD)
                </label>
                <input
                  v-model.number="costEstimation.laborRate"
                  type="number"
                  step="1"
                  placeholder="e.g., 125"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Estimated Parts Cost -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Parts Cost (USD)
                </label>
                <input
                  v-model.number="costEstimation.partsCost"
                  type="number"
                  step="100"
                  placeholder="e.g., 5000"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Overhead Percentage -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Overhead (%)
                </label>
                <input
                  v-model.number="costEstimation.overheadPercent"
                  type="number"
                  step="1"
                  placeholder="e.g., 15"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <!-- Cost Breakdown Display -->
            <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-5 border-2 border-green-200">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Cost Breakdown</h3>
              <div class="space-y-3">
                <!-- Labor Cost -->
                <div class="flex justify-between items-center pb-2 border-b border-green-200">
                  <div class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span class="text-sm font-medium text-gray-700">
                      Labor Cost ({{ formData.estimated_manhours || 0 }} hrs × ${{ costEstimation.laborRate }})
                    </span>
                  </div>
                  <span class="text-lg font-bold text-blue-600">${{ calculatedCosts.laborCost.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) }}</span>
                </div>

                <!-- Parts Cost -->
                <div class="flex justify-between items-center pb-2 border-b border-green-200">
                  <div class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    </svg>
                    <span class="text-sm font-medium text-gray-700">Parts & Materials</span>
                  </div>
                  <span class="text-lg font-bold text-purple-600">${{ calculatedCosts.partsCost.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) }}</span>
                </div>

                <!-- Overhead -->
                <div class="flex justify-between items-center pb-2 border-b border-green-200">
                  <div class="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <span class="text-sm font-medium text-gray-700">Overhead ({{ costEstimation.overheadPercent }}%)</span>
                  </div>
                  <span class="text-lg font-bold text-orange-600">${{ calculatedCosts.overheadCost.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) }}</span>
                </div>

                <!-- Total Estimate -->
                <div class="flex justify-between items-center pt-3 bg-white rounded-lg p-3 shadow-sm">
                  <span class="text-base font-bold text-gray-900 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    Total Estimated Cost
                  </span>
                  <span class="text-2xl font-bold text-green-600">${{ calculatedCosts.totalCost.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) }}</span>
                </div>
              </div>

              <!-- Quick Info -->
              <div class="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p class="text-xs text-blue-800">
                  <strong>Note:</strong> This is an preliminary estimate. Actual costs may vary based on inspection findings, parts availability, and labor efficiency. Service-based estimates include materials as indicated.
                </p>
              </div>
            </div>
          </div>

          <!-- Additional Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Additional Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Priority -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Manhours
                </label>
                <input
                  v-model.number="formData.estimated_manhours"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="e.g., 8.5"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Skill Required -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Skill Required
                </label>
                <select
                  v-model="formData.skill_required"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Select Skill</option>
                  <option value="powerplant">Powerplant</option>
                  <option value="airframe">Airframe</option>
                  <option value="avionics">Avionics</option>
                  <option value="hydraulics">Hydraulics</option>
                  <option value="electrical">Electrical</option>
                  <option value="structures">Structures</option>
                </select>
              </div>

              <!-- Team -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Assigned Team
                </label>
                <input
                  v-model="formData.team"
                  type="text"
                  placeholder="e.g., Team Alpha / Line Maintenance"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Hangar Location -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Hangar Location
                </label>
                <input
                  v-model="formData.hangar_location"
                  type="text"
                  placeholder="e.g., Hangar 3 CGK / Line Station DPS"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Additional Information -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Additional Information
            </h2>
            
            <div class="grid grid-cols-1 gap-4">
              <!-- Notes -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  v-model="formData.notes"
                  rows="3"
                  placeholder="Any additional information, safety concerns, or special instructions..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                ></textarea>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <!-- Reference Document -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Reference Document
                  </label>
                  <input
                    v-model="formData.document_reference"
                    type="text"
                    placeholder="e.g., AD 2021-05-12, SB 737-71-1234"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                <!-- Manual Reference -->
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Manual Chapter
                  </label>
                  <input
                    v-model="formData.manual_chapter"
                    type="text"
                    placeholder="e.g., AMM 71-00-00"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <button
              type="button"
              @click="handleBack"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              :disabled="!selectedAircraftId"
              class="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';
import mroServices from '../assets/data/mro_services_dummy.json';

const router = useRouter();
const aircraftStore = useAircraftStore();

// State
const selectedAircraftId = ref('');
const selectedServiceId = ref('');

// MRO Services computed
const serviceCategories = computed(() => {
  return [...new Set(mroServices.map(s => s.category))].sort();
});

const getServicesByCategory = (category) => {
  return mroServices.filter(s => s.category === category);
};

const selectedService = computed(() => {
  if (!selectedServiceId.value) return null;
  return mroServices.find(s => s.id === parseInt(selectedServiceId.value));
});

// Get aircraft list from store
const aircraftList = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) return [];
  // Sort by tail number for easier selection
  return [...aircraftStore.aircraft].sort((a, b) => 
    a.tail_number.localeCompare(b.tail_number)
  );
});

// Get selected aircraft details
const selectedAircraft = computed(() => {
  if (!selectedAircraftId.value) return null;
  return aircraftStore.getAircraftById(parseInt(selectedAircraftId.value));
});

// Form data
const formData = ref({
  request_date: '',
  reported_by: '',
  aircraft_id: null,
  priority: '',
  request_type: '',
  defect_description: '',
  severity: '',
  defect_category: '',
  flight_phase: '',
  ata_chapter: '',
  location: '',
  maintenance_type: '',
  due_date: '',
  estimated_manhours: null,
  skill_required: '',
  team: '',
  hangar_location: '',
  notes: '',
  status: 'open',
  document_reference: '',
  manual_chapter: ''
});

// Handle aircraft selection change
const onAircraftChange = () => {
  if (selectedAircraft.value) {
    formData.value.aircraft_id = selectedAircraft.value.id;
    // Auto-fill hangar location if available
    if (selectedAircraft.value.location_aircraft) {
      formData.value.hangar_location = selectedAircraft.value.location_aircraft;
    }
  }
};

// Cost estimation data
const costEstimation = ref({
  laborRate: 125, // Default labor rate per hour
  partsCost: 0,
  overheadPercent: 15
});

// Calculated costs
const calculatedCosts = computed(() => {
  const manhours = formData.value.estimated_manhours || 0;
  const laborRate = costEstimation.value.laborRate || 0;
  const partsCost = costEstimation.value.partsCost || 0;
  const overheadPercent = costEstimation.value.overheadPercent || 0;
  
  const laborCost = manhours * laborRate;
  const subtotal = laborCost + partsCost;
  const overheadCost = subtotal * (overheadPercent / 100);
  const totalCost = subtotal + overheadCost;
  
  return {
    laborCost,
    partsCost,
    overheadCost,
    totalCost
  };
});

// Handle service selection change
const onServiceChange = () => {
  if (selectedService.value) {
    // Auto-populate fields from selected service
    formData.value.ata_chapter = selectedService.value.ata_chapter;
    formData.value.estimated_manhours = selectedService.value.labor_hours;
    formData.value.maintenance_type = selectedService.value.service_type;
    formData.value.skill_required = selectedService.value.skill_level;
    
    // Auto-populate cost estimation from service
    costEstimation.value.laborRate = selectedService.value.labor_rate_per_hour;
    if (!selectedService.value.materials_included) {
      // Estimate parts cost as 30% of base price for services without materials
      costEstimation.value.partsCost = Math.round(selectedService.value.base_price_usd * 0.3);
    } else {
      costEstimation.value.partsCost = 0; // Materials included in service
    }
    
    // Calculate due date based on service duration
    const now = new Date();
    const dueDate = new Date(now.getTime() + selectedService.value.estimated_duration_days * 24 * 60 * 60 * 1000);
    const offset = dueDate.getTimezoneOffset() * 60000;
    formData.value.due_date = new Date(dueDate - offset).toISOString().slice(0, 16);
  }
};

const handleSubmit = async () => {
  try {
    if (!selectedAircraftId.value) {
      alert('Please select an aircraft.');
      return;
    }

    const submitData = {
      ...formData.value,
      aircraft_id: parseInt(selectedAircraftId.value),
      request_id: `MR-${Date.now()}`, // Generate unique ID
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    console.log('Submitting maintenance request:', submitData);
    
    // TODO: Send to API
    // await axios.post('/api/maintenance-requests', submitData);
    
    alert('Maintenance Request submitted successfully!');
    router.push('/maintenance-request/list');
  } catch (error) {
    console.error('Error submitting request:', error);
    alert('Failed to submit request. Please try again.');
  }
};

const handleBack = () => {
  router.push('/maintenance-request/list');
};

onMounted(() => {
  // Set default values
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localISOTime = new Date(now - offset).toISOString().slice(0, 16);
  formData.value.request_date = localISOTime;

  // Set due date to 3 days from now
  const dueDate = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
  formData.value.due_date = new Date(dueDate - offset).toISOString().slice(0, 16);
});
</script>

<style scoped>
input:focus, select:focus, textarea:focus {
  outline: none;
}

/* Custom scrollbar for select dropdown */
select {
  max-height: 400px;
}
</style>
