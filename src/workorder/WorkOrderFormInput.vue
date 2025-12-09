<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-emerald-50 to-teal-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {{ isEditMode ? 'Edit Work Order' : 'Create New Work Order' }}
            </h1>
            <p class="text-gray-600 mt-1">{{ isEditMode ? 'Update work order information' : 'Fill in details to create a new work order' }}</p>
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
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-emerald-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- WO Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  WO Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.request_number"
                  type="text"
                  required
                  :disabled="isEditMode"
                  placeholder="e.g., WO-00051"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:bg-gray-100"
                />
              </div>

              <!-- Aircraft -->
              <div>
                <AircraftInput
                  v-model="formData.aircraft_id"
                  label="Aircraft *"
                  placeholder="Cari aircraft (tail number, model, operator...)"
                  @aircraft-selected="handleAircraftSelected"
                />
              </div>

              <!-- WO Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Work Order Type <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.wo_type"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="engine_task">Engine Task</option>
                  <option value="repair">Repair</option>
                  <option value="scheduled_maintenance">Scheduled Maintenance</option>
                  <option value="inspection">Inspection</option>
                  <option value="modification">Modification</option>
                </select>
              </div>

              <!-- ATA Chapter -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  ATA Chapter <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.ata_chapter"
                  type="text"
                  required
                  placeholder="e.g., 72"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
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
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select Priority</option>
                  <option value="AOG">AOG (Aircraft on Ground)</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="normal">Normal</option>
                  <option value="low">Low</option>
                </select>
              </div>

              <!-- Status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Status <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.status"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                >
                  <option value="">Select Status</option>
                  <option value="new">New</option>
                  <option value="progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>

              <!-- Assigned To -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Assigned To <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.assigned_to"
                  type="text"
                  required
                  placeholder="Technician name"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Planned Start -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Planned Start Date
                </label>
                <input
                  v-model="formData.planned_start"
                  type="datetime-local"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Description Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-blue-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Description
            </h2>
            
            <div class="grid grid-cols-1 gap-6">
              <!-- Short Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Short Description <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.short_description"
                  type="text"
                  required
                  placeholder="Brief summary of the work order"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Full Description -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Full Description <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.description"
                  required
                  rows="4"
                  placeholder="Detailed description of the work to be performed..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Hours & Cost Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-orange-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Hours & Cost
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Estimated Hours -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Hours <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.estimated_hours"
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g., 24.5"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Labor Hours -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Actual Labor Hours
                </label>
                <input
                  v-model.number="formData.labor_hours"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 20.0"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Cost Estimate -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Cost Estimate <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.cost_estimate"
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g., 5000.00"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Cost Actual -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Actual Cost
                </label>
                <input
                  v-model.number="formData.cost_actual"
                  type="number"
                  step="0.01"
                  placeholder="e.g., 4800.00"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <!-- Completion Date -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Completion Date
                </label>
                <input
                  v-model="formData.completion_date"
                  type="datetime-local"
                  :disabled="formData.status !== 'completed'"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:bg-gray-100"
                />
                <p class="text-xs text-gray-500 mt-1">Only applicable when status is "Completed"</p>
              </div>
            </div>
          </div>

          <!-- Required Parts Section -->
          <div class="mb-8">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-purple-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              Required Parts
            </h2>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Part IDs (comma separated)
              </label>
              <input
                v-model="requiredPartsInput"
                type="text"
                placeholder="e.g., 1001, 1002, 1003"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <p class="text-xs text-gray-500 mt-1">Enter part IDs separated by commas</p>
              
              <!-- Parts Preview -->
              <div v-if="partsList.length > 0" class="mt-4 overflow-x-auto border border-purple-100 rounded-lg">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-purple-50">
                    <tr>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Part Number</th>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Product Code</th>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Type</th>
                      <th class="px-3 py-2 text-left text-xs font-semibold text-gray-700">Manufacturer</th>
                      <th class="px-3 py-2 text-center text-xs font-semibold text-gray-700">Qty</th>
                      <th class="px-3 py-2 text-right text-xs font-semibold text-gray-700">Unit Price</th>
                      <th class="px-3 py-2 text-right text-xs font-semibold text-gray-700">Subtotal</th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-100">
                    <tr v-for="(part, index) in partsList" :key="part.id || index" class="hover:bg-purple-50/60">
                      <td class="px-3 py-2 text-sm font-medium text-gray-900">{{ part.partNumber }}</td>
                      <td class="px-3 py-2 text-sm text-gray-700">{{ part.productCode }}</td>
                      <td class="px-3 py-2 text-sm text-gray-700 uppercase">{{ part.componentType }}</td>
                      <td class="px-3 py-2 text-sm text-gray-700">{{ part.manufacturer }}</td>
                      <td class="px-3 py-2 text-sm text-center text-gray-900">{{ part.quantity }}</td>
                      <td class="px-3 py-2 text-sm text-right text-gray-900">${{ part.unitPrice?.toLocaleString() }}</td>
                      <td class="px-3 py-2 text-sm text-right font-semibold text-purple-700">${{ (part.subtotal ?? (part.unitPrice * part.quantity)).toLocaleString() }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div v-else-if="formData.required_parts.length > 0" class="mt-4 flex flex-wrap gap-2">
                <span
                  v-for="(partId, index) in formData.required_parts"
                  :key="index"
                  class="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium flex items-center gap-2"
                >
                  Part ID: {{ partId }}
                  <button
                    type="button"
                    @click="removePart(index)"
                    class="hover:bg-purple-200 rounded-full p-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                    </svg>
                  </button>
                </span>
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
              class="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              <span class="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                </svg>
                {{ isEditMode ? 'Update Work Order' : 'Create Work Order' }}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import workOrderData from '../assets/data/workorder_dummy_50.json';
import AircraftInput from '../components/AircraftInput.vue';

const router = useRouter();
const route = useRoute();

// Check if edit mode
const isEditMode = computed(() => route.params.id !== undefined);

// Form data
const formData = ref({
  request_number: '',
  aircraft_id: null,
  short_description: '',
  description: '',
  wo_type: '',
  ata_chapter: '',
  priority: '',
  planned_start: '',
  estimated_hours: null,
  required_parts: [],
  assigned_to: '',
  status: 'new',
  labor_hours: null,
  completion_date: '',
  cost_estimate: null,
  cost_actual: null,
  create_date: new Date().toISOString()
});

// Required parts input helper
// Parts list for integrated component data  
const partsList = ref([]);

// Required parts input helper
const requiredPartsInput = ref('');

// Watch required parts input to update formData
watch(requiredPartsInput, (newValue) => {
  if (newValue) {
    const parts = newValue.split(',').map(p => parseInt(p.trim())).filter(p => !isNaN(p));
    formData.value.required_parts = parts;
  } else {
    formData.value.required_parts = [];
  }
});

// Remove part
const removePart = (index) => {
  formData.value.required_parts.splice(index, 1);
  requiredPartsInput.value = formData.value.required_parts.join(', ');
};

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
    const woId = parseInt(route.params.id);
    const wo = workOrderData.find(w => w.id === woId);
    
    if (wo) {
      formData.value = {
        request_number: wo.request_number,
        aircraft_id: wo.aircraft_id,
        short_description: wo.short_description,
        description: wo.description,
        wo_type: wo.wo_type,
        ata_chapter: wo.ata_chapter,
        priority: wo.priority,
        planned_start: formatDateTimeForInput(wo.planned_start),
        estimated_hours: wo.estimated_hours,
        required_parts: wo.required_parts || [],
        assigned_to: wo.assigned_to,
        status: wo.status,
        labor_hours: wo.labor_hours,
        completion_date: formatDateTimeForInput(wo.completion_date),
        cost_estimate: wo.cost_estimate,
        cost_actual: wo.cost_actual,
        create_date: wo.create_date
      };
      if (wo.parts_list && wo.parts_list.length > 0) {
        partsList.value = wo.parts_list.map(part => ({
          id: Math.random(),
          componentId: part.component_id,
          partNumber: part.part_number,
          productCode: part.product_code,
          componentType: part.component_type,
          manufacturer: part.manufacturer,
          quantity: part.quantity,
          unitPrice: part.unit_price,
          subtotal: part.subtotal
        }));
        formData.value.required_parts = wo.parts_list.map(p => p.component_id);
      }
      requiredPartsInput.value = formData.value.required_parts.join(', ');
    } else {
      alert('Work Order not found');
      router.push('/workorder/list');
    }
  }
});

// Handlers
const handleAircraftSelected = (aircraft) => {
  // Update short_description if aircraft is selected
  if (aircraft) {
    const woType = formData.value.wo_type || 'work order';
    formData.value.short_description = `${woType.replace(/_/g, ' ').toUpperCase()} for aircraft ${aircraft.tail_number} (${aircraft.model_name})`;
  }
};

const handleSubmit = () => {
  // Validate required fields
  if (!formData.value.request_number || !formData.value.aircraft_id || 
      !formData.value.wo_type || !formData.value.priority || 
      !formData.value.status || !formData.value.assigned_to ||
      !formData.value.short_description || !formData.value.description ||
      !formData.value.estimated_hours || !formData.value.cost_estimate) {
    alert('Please fill in all required fields');
    return;
  }

  // If status is completed, require completion date
  if (formData.value.status === 'completed' && !formData.value.completion_date) {
    alert('Please specify completion date for completed work orders');
    return;
  }

  // Clear completion date if not completed
  if (formData.value.status !== 'completed') {
    formData.value.completion_date = '';
  }

  // TODO: Submit to API
  console.log('Form Data:', formData.value);
  
  if (isEditMode.value) {
    alert(`Work Order ${formData.value.request_number} updated successfully!`);
  } else {
    alert(`Work Order ${formData.value.request_number} created successfully!`);
  }
  
  // Redirect back to list
  router.push('/workorder/list');
};

const handleBack = () => {
  router.push('/workorder/list');
};
</script>

<style scoped>
/* Custom styling for form inputs */
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
