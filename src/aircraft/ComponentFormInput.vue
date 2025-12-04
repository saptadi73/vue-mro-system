<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {{ isEditMode ? 'Edit Component' : 'Add New Component' }}
            </h1>
            <p class="text-gray-600 mt-1">{{ isEditMode ? 'Update component information' : 'Enter component details to add to inventory' }}</p>
          </div>
          
          <button
            @click="handleBack"
            class="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </button>
        </div>
      </div>

      <!-- Form Card -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <form @submit.prevent="handleSubmit">
          <!-- Basic Information Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-teal-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Product Code -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Product Code <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.product_code"
                  type="text"
                  required
                  placeholder="e.g., APU-7088"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Component Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Component Type <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.component_type"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="engine">Engine</option>
                  <option value="apu">APU</option>
                  <option value="landing_gear">Landing Gear</option>
                  <option value="hydraulic">Hydraulic</option>
                  <option value="avionics">Avionics</option>
                </select>
              </div>

              <!-- Serial Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Serial Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.serial_number"
                  type="text"
                  required
                  placeholder="e.g., SERN-319095"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Manufacturer -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Manufacturer <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.manufacturer"
                  type="text"
                  required
                  placeholder="e.g., Pratt & Whitney"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Part Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Part Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.part_number"
                  type="text"
                  required
                  placeholder="e.g., PN-13587"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Batch Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Batch Number
                </label>
                <input
                  v-model="formData.batch_number"
                  type="text"
                  placeholder="e.g., BN-3631"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Life Limits Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-orange-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Life Limits & Usage
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Life Limit FH -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Life Limit (Flight Hours)
                </label>
                <input
                  v-model.number="formData.life_limit_fh"
                  type="number"
                  placeholder="e.g., 15000"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Life Limit FC -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Life Limit (Flight Cycles)
                </label>
                <input
                  v-model.number="formData.life_limit_fc"
                  type="number"
                  placeholder="e.g., 1000"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- TSN FH -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  TSN (Flight Hours)
                </label>
                <input
                  v-model.number="formData.tsn_fh"
                  type="number"
                  placeholder="e.g., 9487"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- TSN FC -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  TSN (Flight Cycles)
                </label>
                <input
                  v-model.number="formData.tsn_fc"
                  type="number"
                  placeholder="e.g., 130"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Next Overhaul Due FH -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Next Overhaul Due (FH)
                </label>
                <input
                  v-model.number="formData.next_overhaul_due_fh"
                  type="number"
                  placeholder="e.g., 12089"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Next Overhaul Due FC -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Next Overhaul Due (FC)
                </label>
                <input
                  v-model.number="formData.next_overhaul_due_fc"
                  type="number"
                  placeholder="e.g., 335"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Status & Location Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Status & Location
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Current Status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Current Status <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.current_status"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="">Select Status</option>
                  <option value="installed">Installed</option>
                  <option value="in_stock">In Stock</option>
                  <option value="in_maintenance">In Maintenance</option>
                  <option value="serviceable">Serviceable</option>
                  <option value="unserviceable">Unserviceable</option>
                </select>
              </div>

              <!-- Location -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Location <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.location"
                  type="text"
                  required
                  placeholder="e.g., Hangar A, Shop 2, Warehouse"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Installed on Aircraft -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Installed on Aircraft ID
                </label>
                <input
                  v-model.number="formData.installed_on_aircraft"
                  type="number"
                  placeholder="Leave empty if not installed"
                  :disabled="formData.current_status !== 'installed'"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-100"
                />
                <p class="text-xs text-gray-500 mt-1">Only applicable when status is "Installed"</p>
              </div>

              <!-- Installed Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Installed Date
                </label>
                <input
                  v-model="formData.installed_date"
                  type="datetime-local"
                  :disabled="formData.current_status !== 'installed'"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent disabled:bg-gray-100"
                />
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="handleBack"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                {{ isEditMode ? 'Update Component' : 'Save Component' }}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import componentData from '../assets/data/component_dummy_200.json';

const router = useRouter();
const route = useRoute();

// Check if edit mode
const isEditMode = computed(() => route.params.id !== undefined);

// Form data
const formData = ref({
  product_code: '',
  component_type: '',
  serial_number: '',
  manufacturer: '',
  part_number: '',
  batch_number: '',
  life_limit_fh: null,
  life_limit_fc: null,
  tsn_fh: null,
  tsn_fc: null,
  installed_on_aircraft: null,
  installed_date: '',
  current_status: '',
  location: '',
  next_overhaul_due_fh: null,
  next_overhaul_due_fc: null
});

// Helper function to format datetime for input
const formatDateTimeForInput = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${year}-${month}-${day}T${hours}:${minutes}`;
};

// Load data if edit mode
onMounted(() => {
  if (isEditMode.value) {
    const componentId = parseInt(route.params.id);
    const component = componentData.find(c => c.id === componentId);
    
    if (component) {
      formData.value = {
        product_code: component.product_code,
        component_type: component.component_type,
        serial_number: component.serial_number,
        manufacturer: component.manufacturer,
        part_number: component.part_number,
        batch_number: component.batch_number,
        life_limit_fh: component.life_limit_fh,
        life_limit_fc: component.life_limit_fc,
        tsn_fh: component.tsn_fh,
        tsn_fc: component.tsn_fc,
        installed_on_aircraft: component.installed_on_aircraft,
        installed_date: formatDateTimeForInput(component.installed_date),
        current_status: component.current_status,
        location: component.location,
        next_overhaul_due_fh: component.next_overhaul_due_fh,
        next_overhaul_due_fc: component.next_overhaul_due_fc
      };
    } else {
      alert('Component not found');
      router.push('/aircraft/components');
    }
  }
});

// Handlers
const handleSubmit = () => {
  // Validate required fields
  if (!formData.value.product_code || !formData.value.component_type || 
      !formData.value.serial_number || !formData.value.manufacturer || 
      !formData.value.part_number || !formData.value.current_status || 
      !formData.value.location) {
    alert('Please fill in all required fields');
    return;
  }

  // If status is installed, require aircraft ID
  if (formData.value.current_status === 'installed' && !formData.value.installed_on_aircraft) {
    alert('Please specify which aircraft this component is installed on');
    return;
  }

  // Clear aircraft data if not installed
  if (formData.value.current_status !== 'installed') {
    formData.value.installed_on_aircraft = null;
    formData.value.installed_date = '';
  }

  // TODO: Submit to API
  console.log('Form Data:', formData.value);
  
  if (isEditMode.value) {
    alert(`Component ${formData.value.product_code} updated successfully!`);
  } else {
    alert(`Component ${formData.value.product_code} added successfully!`);
  }
  
  // Redirect back to list
  router.push('/aircraft/components');
};

const handleBack = () => {
  router.push('/aircraft/components');
};
</script>

<style scoped>
/* Custom styling for form inputs */
input:focus, select:focus, textarea:focus {
  outline: none;
}

input[type="number"]::-webkit-inner-spin-button,
input[type="number"]::-webkit-outer-spin-button {
  opacity: 1;
}
</style>
