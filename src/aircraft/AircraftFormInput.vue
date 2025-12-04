<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8 flex justify-between items-center">
        <div>
          <h1 class="text-4xl font-bold text-slate-800 mb-2">Add New Aircraft</h1>
          <p class="text-slate-600">Enter comprehensive aircraft data for MRO tracking</p>
        </div>
        <router-link 
          to="/aircraft/profile" 
          class="px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
          </svg>
          Back to Profile
        </router-link>
      </div>

      <form @submit.prevent="submitForm" class="space-y-6">
        <!-- Aircraft Identity Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Aircraft Identity</h2>
          </div>

          <!-- Upload Image Section -->
          <div class="mb-6">
            <label class="block text-sm font-semibold text-slate-700 mb-3">Aircraft Photo</label>
            <div class="flex items-start gap-6">
              <!-- Preview Image -->
              <div class="relative">
                <div class="w-40 h-40 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center overflow-hidden border-2 border-blue-300 shadow-lg">
                  <img 
                    v-if="imagePreview" 
                    :src="imagePreview" 
                    alt="Aircraft Preview" 
                    class="w-full h-full object-cover"
                  />
                  <svg v-else class="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <!-- Remove Image Button -->
                <button
                  v-if="imagePreview"
                  @click.prevent="removeImage"
                  type="button"
                  class="absolute -top-2 -right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
                  title="Remove image"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                  </svg>
                </button>
              </div>

              <!-- Upload Button -->
              <div class="flex-1">
                <div class="border-2 border-dashed border-slate-300 rounded-xl p-6 hover:border-blue-500 transition-all bg-slate-50 hover:bg-blue-50">
                  <input
                    ref="fileInput"
                    type="file"
                    accept="image/*"
                    @change="handleImageUpload"
                    class="hidden"
                    id="aircraft-image-upload"
                  />
                  <label 
                    for="aircraft-image-upload" 
                    class="cursor-pointer flex flex-col items-center justify-center"
                  >
                    <svg class="w-12 h-12 text-slate-400 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                    </svg>
                    <p class="text-sm font-semibold text-slate-700 mb-1">Click to upload aircraft photo</p>
                    <p class="text-xs text-slate-500">PNG, JPG, JPEG up to 5MB</p>
                  </label>
                </div>
                <p v-if="imageError" class="text-red-500 text-xs mt-2">{{ imageError }}</p>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Tail Number *</label>
              <input 
                v-model="formData.tail_number"
                type="text" 
                required
                placeholder="e.g., PK-GIA"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">MSN (Manufacturer Serial Number) *</label>
              <input 
                v-model="formData.msn"
                type="text" 
                required
                placeholder="e.g., 38728"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Aircraft Model *</label>
              <input 
                v-model="formData.model_name"
                type="text" 
                required
                placeholder="e.g., Boeing 737-800"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Manufacturer *</label>
              <input 
                v-model="formData.manufacturer_id"
                type="text" 
                required
                placeholder="e.g., Boeing"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Operator / Owner *</label>
              <input 
                v-model="formData.operator_id"
                type="text" 
                required
                placeholder="e.g., Garuda Indonesia"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Year of Manufacture</label>
              <input 
                v-model.number="formData.year_of_manufacture"
                type="number" 
                placeholder="e.g., 2015"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Delivery Date</label>
              <input 
                v-model="formData.delivery_date"
                type="date" 
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Certificate of Airworthiness</label>
              <input 
                v-model="formData.certificate_of_airworthiness_number"
                type="text" 
                placeholder="Certificate number"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Certificate of Registration</label>
              <input 
                v-model="formData.certificate_of_registration_number"
                type="text" 
                placeholder="Registration number"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Operational Data Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Operational Data</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Flight Hours *</label>
              <input 
                v-model.number="formData.flight_hours"
                type="number" 
                step="0.1"
                required
                placeholder="e.g., 42500.5"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Flight Cycles *</label>
              <input 
                v-model.number="formData.cycles"
                type="number" 
                required
                placeholder="e.g., 28350"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Aircraft Status *</label>
              <select 
                v-model="formData.status_aircraft"
                required
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              >
                <option value="">Select status</option>
                <option value="active">Active</option>
                <option value="aog">AOG (Aircraft on Ground)</option>
                <option value="heavy">Heavy Maintenance</option>
                <option value="storage">Storage</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Location</label>
              <input 
                v-model="formData.location_aircraft"
                type="text" 
                placeholder="e.g., Jakarta (CGK)"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Life Limits Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Aircraft Life Limits</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Design Service Goal (DSG)</label>
              <input 
                v-model.number="formData.design_service_goal"
                type="number" 
                placeholder="e.g., 90000"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Extended Design Service Goal (EDSG)</label>
              <input 
                v-model.number="formData.extended_design_service_goal"
                type="number" 
                placeholder="e.g., 120000"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Weight & Fuel Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Weight & Fuel</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Fuel Capacity (Liters)</label>
              <input 
                v-model.number="formData.fuel_capacity"
                type="number" 
                step="0.1"
                placeholder="e.g., 26022"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">MTOW (kg)</label>
              <input 
                v-model.number="formData.max_takeoff_weight"
                type="number" 
                step="0.1"
                placeholder="e.g., 79010"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">MLW (kg)</label>
              <input 
                v-model.number="formData.max_landing_weight"
                type="number" 
                step="0.1"
                placeholder="e.g., 66360"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">MZFW (kg)</label>
              <input 
                v-model.number="formData.max_zero_fuel_weight"
                type="number" 
                step="0.1"
                placeholder="e.g., 62730"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Aircraft Body & Environmental Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Structure & Environment</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Fuselage Type</label>
              <select 
                v-model="formData.fuselage_type"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              >
                <option value="">Select type</option>
                <option value="narrow">Narrow Body</option>
                <option value="wide">Wide Body</option>
                <option value="regional">Regional</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Wing Type</label>
              <select 
                v-model="formData.wing_type"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              >
                <option value="">Select type</option>
                <option value="fixed">Fixed Wing</option>
                <option value="rotary">Rotary Wing</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Pressurization Cycle Limit</label>
              <input 
                v-model.number="formData.pressurization_cycle_limit"
                type="number" 
                placeholder="e.g., 75000"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              />
            </div>

            <div class="md:col-span-2 lg:col-span-3">
              <label class="block text-sm font-semibold text-slate-700 mb-2">Corrosion Classification</label>
              <select 
                v-model="formData.corrosion_classification"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              >
                <option value="">Select classification</option>
                <option value="standard">Standard</option>
                <option value="severe_environment">Severe Environment</option>
                <option value="high_corrosion">High Corrosion</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Engine Data Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Engine Data</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Engine Model</label>
              <input 
                v-model="formData.engine_model"
                type="text" 
                placeholder="e.g., CFM56-7B27"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Engine Type</label>
              <input 
                v-model="formData.engine_type"
                type="text" 
                placeholder="e.g., Turbofan"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Number of Engines</label>
              <input 
                v-model.number="formData.number_of_engines"
                type="number" 
                placeholder="e.g., 2"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Thrust Per Engine (lbf)</label>
              <input 
                v-model.number="formData.thrust_per_engine"
                type="number" 
                step="0.1"
                placeholder="e.g., 27300"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Engine Serial Number (ESN)</label>
              <input 
                v-model="formData.esn"
                type="text" 
                placeholder="e.g., 875432-01"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Rated Thrust</label>
              <input 
                v-model.number="formData.rated_thrust"
                type="number" 
                step="0.1"
                placeholder="e.g., 27300"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">TSN (Time Since New)</label>
              <input 
                v-model.number="formData.tsn"
                type="number" 
                step="0.1"
                placeholder="Hours"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">CSN (Cycles Since New)</label>
              <input 
                v-model.number="formData.csn"
                type="number" 
                step="0.1"
                placeholder="Cycles"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">TSO (Time Since Overhaul)</label>
              <input 
                v-model.number="formData.tso"
                type="number" 
                step="0.1"
                placeholder="Hours"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">CSO (Cycles Since Overhaul)</label>
              <input 
                v-model.number="formData.cso"
                type="number" 
                step="0.1"
                placeholder="Cycles"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Oil Consumption Trend (L/h)</label>
              <input 
                v-model.number="formData.oil_consumption_trend"
                type="number" 
                step="0.01"
                placeholder="e.g., 0.85"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- APU Data Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">APU (Auxiliary Power Unit) Data</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">APU Serial Number</label>
              <input 
                v-model="formData.apu_serial_number"
                type="text" 
                placeholder="e.g., APU-875432"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">APU TSN</label>
              <input 
                v-model.number="formData.apu_tsn"
                type="number" 
                step="0.1"
                placeholder="Hours"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">APU TSO</label>
              <input 
                v-model.number="formData.apu_tso"
                type="number" 
                step="0.1"
                placeholder="Hours"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">APU Oil Consumption (L/h)</label>
              <input 
                v-model.number="formData.apu_oil_consumption_trend"
                type="number" 
                step="0.01"
                placeholder="e.g., 0.15"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Landing Gear Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Landing Gear</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Nose Landing Gear SN</label>
              <input 
                v-model="formData.nose_landing_gear_serial"
                type="text" 
                placeholder="e.g., NLG-456789"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Main Landing Gear SN</label>
              <input 
                v-model="formData.main_landing_gear_serial"
                type="text" 
                placeholder="e.g., MLG-456790"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">LG Cycles</label>
              <input 
                v-model.number="formData.landing_gear_cycles"
                type="number" 
                placeholder="Cycles"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">LG Hours</label>
              <input 
                v-model.number="formData.landing_gear_hours"
                type="number" 
                placeholder="Hours"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Overhaul Due (Cycles)</label>
              <input 
                v-model.number="formData.landing_gear_overhaul_due"
                type="number" 
                placeholder="e.g., 35000"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Avionics Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-violet-500 to-violet-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Avionics & Systems</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Avionics Suite</label>
              <input 
                v-model="formData.avionics_suite"
                type="text" 
                placeholder="e.g., Rockwell Collins Pro Line 21"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">FMS</label>
              <input 
                v-model="formData.fms"
                type="text" 
                placeholder="e.g., FMS-6000 v5.2"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">GPS System</label>
              <input 
                v-model="formData.gps"
                type="text" 
                placeholder="e.g., GPS-4000TSO"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Weather Radar</label>
              <input 
                v-model="formData.weather_radar"
                type="text" 
                placeholder="e.g., WXR-2100 MultiScan"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Communication System</label>
              <input 
                v-model="formData.communication_system"
                type="text" 
                placeholder="e.g., VHF-4000 Comm"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Navigation System</label>
              <input 
                v-model="formData.navigation_system"
                type="text" 
                placeholder="e.g., NAV-4500"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Autopilot System</label>
              <input 
                v-model="formData.autopilot_system"
                type="text" 
                placeholder="e.g., AP-4000 AFCS"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Transponder</label>
              <input 
                v-model="formData.transponder"
                type="text" 
                placeholder="e.g., TDR-94D Mode S"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">ELT</label>
              <input 
                v-model="formData.emergency_locator_transmitter"
                type="text" 
                placeholder="e.g., ELT-4000"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Radio Altimeter</label>
              <input 
                v-model="formData.radio_altimeter"
                type="text" 
                placeholder="e.g., ALT-4300"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">TAWS</label>
              <input 
                v-model="formData.terrain_avoidance_warning_system"
                type="text" 
                placeholder="e.g., TAWS-B Enhanced"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">TCAS</label>
              <input 
                v-model="formData.traffic_collision_avoidance_system"
                type="text" 
                placeholder="e.g., TCAS II v7.1"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Cabin & Inspection Card -->
        <div class="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-700 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h2 class="text-2xl font-bold text-slate-800">Cabin & Inspection</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Seating Capacity</label>
              <input 
                v-model.number="formData.seating_capacity"
                type="number" 
                placeholder="e.g., 189"
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Last Inspection Date</label>
              <input 
                v-model="formData.last_inspection_date"
                type="date" 
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Next Inspection Due</label>
              <input 
                v-model="formData.next_inspection_due"
                type="date" 
                class="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Submit Button -->
        <div class="flex gap-4 justify-end">
          <router-link 
            to="/aircraft/profile" 
            class="px-8 py-4 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Cancel
          </router-link>
          <button 
            type="submit"
            class="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Save Aircraft Profile
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const fileInput = ref(null);
const imagePreview = ref(null);
const imageFile = ref(null);
const imageError = ref('');

const formData = ref({
  // Aircraft Identity
  tail_number: '',
  msn: '',
  model_name: '',
  manufacturer_id: '',
  operator_id: '',
  year_of_manufacture: null,
  delivery_date: '',
  certificate_of_airworthiness_number: '',
  certificate_of_registration_number: '',
  photo_aircraft: null,

  // Operational Data
  flight_hours: null,
  cycles: null,
  status_aircraft: '',
  location_aircraft: '',

  // Life Limits
  design_service_goal: null,
  extended_design_service_goal: null,

  // Aircraft Body
  fuselage_type: '',
  wing_type: '',

  // Weight & Fuel
  fuel_capacity: null,
  max_takeoff_weight: null,
  max_landing_weight: null,
  max_zero_fuel_weight: null,

  // Environmental & Structural
  pressurization_cycle_limit: null,
  corrosion_classification: '',

  // Engine Data
  engine_type: '',
  number_of_engines: null,
  thrust_per_engine: null,
  engine_model: '',
  esn: '',
  tsn: null,
  csn: null,
  tso: null,
  cso: null,
  rated_thrust: null,
  oil_consumption_trend: null,

  // APU Data
  apu_serial_number: '',
  apu_tsn: null,
  apu_tso: null,
  apu_oil_consumption_trend: null,

  // Landing Gear
  nose_landing_gear_serial: '',
  main_landing_gear_serial: '',
  landing_gear_cycles: null,
  landing_gear_hours: null,
  landing_gear_overhaul_due: null,

  // Avionics
  avionics_suite: '',
  fms: '',
  gps: '',
  weather_radar: '',
  communication_system: '',
  navigation_system: '',
  autopilot_system: '',
  transponder: '',
  emergency_locator_transmitter: '',
  radio_altimeter: '',
  terrain_avoidance_warning_system: '',
  traffic_collision_avoidance_system: '',

  // Cabin
  seating_capacity: null,

  // Inspection
  last_inspection_date: '',
  next_inspection_due: ''
});

// Handle image upload
const handleImageUpload = (event) => {
  const file = event.target.files[0];
  imageError.value = '';

  if (!file) return;

  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  if (!validTypes.includes(file.type)) {
    imageError.value = 'Please upload a valid image file (PNG, JPG, JPEG)';
    return;
  }

  // Validate file size (5MB max)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    imageError.value = 'File size must be less than 5MB';
    return;
  }

  // Create preview
  imageFile.value = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.value = e.target.result;
    formData.value.photo_aircraft = e.target.result;
  };
  reader.readAsDataURL(file);
};

// Remove image
const removeImage = () => {
  imagePreview.value = null;
  imageFile.value = null;
  formData.value.photo_aircraft = null;
  imageError.value = '';
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const submitForm = () => {
  console.log('Form submitted:', formData.value);
  console.log('Image file:', imageFile.value);
  
  // TODO: Implement API call to save data
  // When implementing backend, you'll need to use FormData to send the image
  // const formDataToSend = new FormData();
  // formDataToSend.append('photo_aircraft', imageFile.value);
  // ... append other fields
  
  alert('Aircraft profile saved successfully! (This is a dummy alert - connect to backend API)');
  router.push('/aircraft/profile');
};
</script>

<style scoped>
/* Custom scrollbar for long forms */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>
