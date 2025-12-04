<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p- w-[80vw]">
    <div class="max-w-6xl mx-auto">
      <!-- Header Section -->
      <div class="mb-6 flex justify-between items-center">
        <div>
          <h1 class="text-3xl font-bold text-slate-800 mb-1">Aircraft Profile</h1>
          <p class="text-slate-600 text-sm">Comprehensive aircraft maintenance and operational data</p>
        </div>
        <div class="flex gap-3">
          <router-link 
            to="/aircraft/list" 
            class="px-5 py-2.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all duration-200 flex items-center gap-2 text-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Back to List
          </router-link>
          <router-link 
            to="/aircraft/new" 
            class="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-200 flex items-center gap-2 text-sm"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            Add New Aircraft
          </router-link>
        </div>
      </div>

      <!-- Loading or Not Found State -->
      <div v-if="!aircraft" class="bg-white rounded-xl shadow-lg p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-xl font-bold text-gray-900 mb-2">Aircraft Not Found</h3>
        <p class="text-gray-600">The aircraft you're looking for doesn't exist.</p>
      </div>

      <!-- Aircraft Identity Card -->
      <div v-else class="bg-white rounded-xl shadow-lg p-5 mb-5 border border-slate-200 hover:shadow-xl transition-shadow">
        <div class="flex items-start gap-5">
          <div class="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 shadow-md">
            <img v-if="aircraft.photo_aircraft" :src="getImagePath(aircraft.photo_aircraft)" alt="Aircraft" class="w-full h-full object-cover" />
            <svg v-else class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3l3.057-3L20 7v11l-3.057 3L5 17V3z"></path>
            </svg>
          </div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 mb-3">
              <h2 class="text-2xl font-bold text-slate-800">{{ aircraft.tail_number }}</h2>
              <span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                {{ aircraft.status_aircraft.toUpperCase() }}
              </span>
            </div>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <p class="text-slate-500 text-xs font-medium">Model</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.model_name }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">MSN</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.msn }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">Manufacturer</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.manufacturer_id }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">Operator</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.operator_id }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">Year of Manufacture</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.year_of_manufacture }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">Delivery Date</p>
                <p class="text-slate-800 font-semibold text-sm">{{ formatDate(aircraft.delivery_date) }}</p>
              </div>
            </div>
            <div class="mt-3 pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-2">
              <div>
                <p class="text-slate-500 text-xs font-medium">Certificate of Airworthiness</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.certificate_of_airworthiness_number }}</p>
              </div>
              <div>
                <p class="text-slate-500 text-xs font-medium">Certificate of Registration</p>
                <p class="text-slate-800 font-semibold text-sm">{{ aircraft.certificate_of_registration_number }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Operational Data & Life Limits Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <!-- Operational Data -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Operational Data</h3>
          </div>
          <div class="space-y-3">
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Flight Hours</span>
              <span class="text-xl font-bold text-purple-600">{{ aircraft.flight_hours.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Flight Cycles</span>
              <span class="text-xl font-bold text-purple-600">{{ aircraft.cycles.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Location</span>
              <span class="text-base font-semibold text-slate-800">{{ aircraft.location_aircraft }}</span>
            </div>
          </div>
        </div>

        <!-- Life Limits -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Aircraft Life Limits</h3>
          </div>
          <div class="space-y-3">
            <div>
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-slate-600 font-medium text-sm">DSG Progress</span>
                <span class="text-base font-bold text-orange-600">{{ aircraft.dsg_percentage.toFixed(1) }}%</span>
              </div>
              <div class="w-full bg-slate-200 rounded-full h-2.5">
                <div class="bg-gradient-to-r from-orange-500 to-orange-600 h-2.5 rounded-full transition-all" :style="{width: aircraft.dsg_percentage + '%'}"></div>
              </div>
              <p class="text-xs text-slate-500 mt-1">{{ aircraft.design_service_goal.toLocaleString() }} hours DSG</p>
            </div>
            <div>
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-slate-600 font-medium text-sm">EDSG Progress</span>
                <span class="text-base font-bold text-orange-600">{{ aircraft.edsg_percentage.toFixed(1) }}%</span>
              </div>
              <div class="w-full bg-slate-200 rounded-full h-2.5">
                <div class="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full transition-all" :style="{width: aircraft.edsg_percentage + '%'}"></div>
              </div>
              <p class="text-xs text-slate-500 mt-1">{{ aircraft.extended_design_service_goal.toLocaleString() }} hours EDSG</p>
            </div>
            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
              <p class="text-slate-600 font-medium text-xs mb-0.5">Remaining Useful Life</p>
              <p class="text-2xl font-bold text-green-600">{{ aircraft.remaining_useful_life.toLocaleString() }} hrs</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Weight & Fuel and Aircraft Body Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <!-- Weight & Fuel -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Weight & Fuel</h3>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium">Fuel Capacity</p>
              <p class="text-base font-bold text-teal-600">{{ aircraft.fuel_capacity.toLocaleString() }} L</p>
            </div>
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium">MTOW</p>
              <p class="text-base font-bold text-teal-600">{{ aircraft.max_takeoff_weight.toLocaleString() }} kg</p>
            </div>
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium">MLW</p>
              <p class="text-base font-bold text-teal-600">{{ aircraft.max_landing_weight.toLocaleString() }} kg</p>
            </div>
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium">MZFW</p>
              <p class="text-base font-bold text-teal-600">{{ aircraft.max_zero_fuel_weight.toLocaleString() }} kg</p>
            </div>
          </div>
        </div>

        <!-- Aircraft Body & Environmental -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Structure & Environment</h3>
          </div>
          <div class="space-y-2.5">
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Fuselage Type</span>
              <span class="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full font-semibold text-xs capitalize">{{ aircraft.fuselage_type }}</span>
            </div>
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Wing Type</span>
              <span class="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full font-semibold text-xs capitalize">{{ aircraft.wing_type }}</span>
            </div>
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium mb-0.5">Pressurization Cycle Limit</p>
              <p class="text-base font-bold text-indigo-600">{{ aircraft.pressurization_cycle_limit.toLocaleString() }}</p>
            </div>
            <div class="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
              <span class="text-slate-600 font-medium text-sm">Corrosion Rating</span>
              <span class="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full font-semibold text-xs capitalize">{{ aircraft.corrosion_classification.replace('_', ' ') }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Engine Data -->
      <div class="bg-white rounded-xl shadow-lg p-4 mb-4 border border-slate-200 hover:shadow-xl transition-shadow">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-lg flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-bold text-slate-800">Engine Data</h3>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <div class="p-3 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Engine Model</p>
            <p class="text-sm font-bold text-red-600">{{ aircraft.engine_model }}</p>
          </div>
          <div class="p-3 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Engine Type</p>
            <p class="text-sm font-bold text-slate-800">{{ aircraft.engine_type }}</p>
          </div>
          <div class="p-3 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Number of Engines</p>
            <p class="text-sm font-bold text-slate-800">{{ aircraft.number_of_engines }}</p>
          </div>
          <div class="p-3 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Thrust per Engine</p>
            <p class="text-sm font-bold text-red-600">{{ aircraft.thrust_per_engine.toLocaleString() }} lbf</p>
          </div>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
          <div class="p-3 bg-red-50 rounded-lg border border-red-100">
            <p class="text-slate-600 text-xs font-medium">TSN</p>
            <p class="text-lg font-bold text-red-600">{{ aircraft.tsn.toLocaleString() }}</p>
          </div>
          <div class="p-3 bg-red-50 rounded-lg border border-red-100">
            <p class="text-slate-600 text-xs font-medium">CSN</p>
            <p class="text-lg font-bold text-red-600">{{ aircraft.csn.toLocaleString() }}</p>
          </div>
          <div class="p-3 bg-orange-50 rounded-lg border border-orange-100">
            <p class="text-slate-600 text-xs font-medium">TSO</p>
            <p class="text-lg font-bold text-orange-600">{{ aircraft.tso.toLocaleString() }}</p>
          </div>
          <div class="p-3 bg-orange-50 rounded-lg border border-orange-100">
            <p class="text-slate-600 text-xs font-medium">CSO</p>
            <p class="text-lg font-bold text-orange-600">{{ aircraft.cso.toLocaleString() }}</p>
          </div>
        </div>
        <div class="p-3 bg-slate-50 rounded-lg">
          <p class="text-slate-500 text-xs font-medium mb-1">Engine Serial Number</p>
          <p class="text-base font-bold text-slate-800">{{ aircraft.esn }}</p>
        </div>
      </div>

      <!-- APU & Landing Gear Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <!-- APU Data -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">APU Data</h3>
          </div>
          <div class="space-y-3">
            <div class="p-3 bg-slate-50 rounded-lg">
              <p class="text-slate-500 text-xs font-medium">APU Serial Number</p>
              <p class="text-sm font-bold text-cyan-600">{{ aircraft.apu_serial_number }}</p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-cyan-50 rounded-lg border border-cyan-100">
                <p class="text-slate-600 text-xs font-medium">APU TSN</p>
                <p class="text-base font-bold text-cyan-600">{{ aircraft.apu_tsn.toLocaleString() }}</p>
              </div>
              <div class="p-3 bg-cyan-50 rounded-lg border border-cyan-100">
                <p class="text-slate-600 text-xs font-medium">APU TSO</p>
                <p class="text-base font-bold text-cyan-600">{{ aircraft.apu_tso.toLocaleString() }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Landing Gear -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Landing Gear</h3>
          </div>
          <div class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div class="p-3 bg-slate-50 rounded-lg">
                <p class="text-slate-500 text-xs font-medium">Nose LG SN</p>
                <p class="text-sm font-bold text-emerald-600">{{ aircraft.nose_landing_gear_serial }}</p>
              </div>
              <div class="p-3 bg-slate-50 rounded-lg">
                <p class="text-slate-500 text-xs font-medium">Main LG SN</p>
                <p class="text-sm font-bold text-emerald-600">{{ aircraft.main_landing_gear_serial }}</p>
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div class="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <p class="text-slate-600 text-xs font-medium">Cycles</p>
                <p class="text-base font-bold text-emerald-600">{{ aircraft.landing_gear_cycles.toLocaleString() }}</p>
              </div>
              <div class="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
                <p class="text-slate-600 text-xs font-medium">Hours</p>
                <p class="text-base font-bold text-emerald-600">{{ aircraft.landing_gear_hours.toLocaleString() }}</p>
              </div>
              <div class="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                <p class="text-slate-600 text-xs font-medium">OH Due</p>
                <p class="text-base font-bold text-yellow-600">{{ aircraft.landing_gear_overhaul_due.toLocaleString() }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Avionics -->
      <div class="bg-white rounded-xl shadow-lg p-4 mb-4 border border-slate-200 hover:shadow-xl transition-shadow">
        <div class="flex items-center gap-2 mb-4">
          <div class="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-700 rounded-lg flex items-center justify-center">
            <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 class="text-lg font-bold text-slate-800">Avionics & Systems</h3>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Avionics Suite</p>
            <p class="text-xs font-bold text-violet-600">{{ aircraft.avionics_suite }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">FMS</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.fms }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">GPS</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.gps }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Weather Radar</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.weather_radar }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Communication</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.communication_system }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Navigation</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.navigation_system }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Autopilot</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.autopilot_system }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Transponder</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.transponder }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">ELT</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.emergency_locator_transmitter }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">Radio Altimeter</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.radio_altimeter }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">TAWS</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.terrain_avoidance_warning_system }}</p>
          </div>
          <div class="p-2.5 bg-slate-50 rounded-lg">
            <p class="text-slate-500 text-xs font-medium">TCAS</p>
            <p class="text-xs font-bold text-slate-800">{{ aircraft.traffic_collision_avoidance_system }}</p>
          </div>
        </div>
      </div>

      <!-- Cabin & Inspection Row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Cabin -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Cabin Configuration</h3>
          </div>
          <div class="p-4 bg-gradient-to-br from-pink-50 to-pink-100 rounded-lg border border-pink-200">
            <p class="text-slate-600 font-medium text-xs mb-1">Seating Capacity</p>
            <p class="text-4xl font-bold text-pink-600">{{ aircraft.seating_capacity }}</p>
            <p class="text-slate-500 text-xs mt-1">Passengers</p>
          </div>
        </div>

        <!-- Inspection -->
        <div class="bg-white rounded-xl shadow-lg p-4 border border-slate-200 hover:shadow-xl transition-shadow">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path>
              </svg>
            </div>
            <h3 class="text-lg font-bold text-slate-800">Inspection Schedule</h3>
          </div>
          <div class="space-y-3">
            <div class="p-3 bg-green-50 rounded-lg border border-green-200">
              <p class="text-slate-600 font-medium text-xs mb-0.5">Last Inspection</p>
              <p class="text-lg font-bold text-green-600">{{ formatDate(aircraft.last_inspection_date) }}</p>
            </div>
            <div class="p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p class="text-slate-600 font-medium text-xs mb-0.5">Next Inspection Due</p>
              <p class="text-lg font-bold text-amber-600">{{ formatDate(aircraft.next_inspection_due) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAircraftStore } from '../stores/aircraft'

// Function to get image path
const getImagePath = (imageName) => {
  if (!imageName) return '';
  try {
    return new URL(`../assets/images/aircraft/${imageName}`, import.meta.url).href;
  } catch (e) {
    console.error('Image not found:', imageName);
    return '';
  }
}

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

// Get aircraft ID from route params, default to 1 if not provided
const aircraftId = computed(() => {
  return route.params.id ? parseInt(route.params.id) : 1;
});

// Get aircraft data from store
const aircraft = computed(() => {
  const foundAircraft = aircraftStore.getAircraftById(aircraftId.value);
  
  // If aircraft not found, redirect to list
  if (!foundAircraft && route.params.id) {
    router.push('/aircraft/list');
    return null;
  }
  
  return foundAircraft || aircraftStore.aircraftList[0];
});

const formatDate = (dateString) => {
  if (!dateString) return '-';
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('id-ID', options);
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
