<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-red-50 to-pink-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              {{ isEdit ? 'Edit' : 'New' }} Maintenance Request
            </h1>
            <p class="text-gray-600 mt-1">{{ aircraftInfo }}</p>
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
                  placeholder="e.g., FO John Doe"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <!-- Aircraft ID (Read-only if from modal) -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Aircraft <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="aircraftDisplay"
                  type="text"
                  :disabled="!!aircraftFromModal"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
            </div>
          </div>

          <!-- Defect Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4v2m0 4v2M7.5 8.75L9.5 6.75M4.5 11.75L6.5 9.75M13.5 6.75L15.5 8.75M16.5 9.75L18.5 11.75" />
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
                  rows="3"
                  placeholder="Describe the defect in detail..."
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
                    placeholder="e.g., 71"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    v-model="formData.location"
                    type="text"
                    placeholder="e.g., Hangar 3 CGK"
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
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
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
                </select>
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

              <!-- Estimated Manhours -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Estimated Manhours
                </label>
                <input
                  v-model.number="formData.estimated_manhours"
                  type="number"
                  step="0.5"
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
                  placeholder="e.g., Team Alpha"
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
                  placeholder="e.g., Line Station DPS"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3 justify-end">
            <button
              type="button"
              @click="handleBack"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              {{ isEdit ? 'Update Request' : 'Submit Request' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAircraftStore } from '../stores/aircraft';

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

// Get aircraft ID from route query (from MAREP/PIREP modal)
const aircraftFromModal = computed(() => route.query.aircraft_id ? parseInt(route.query.aircraft_id) : null);
const isEdit = computed(() => route.params.requestId !== 'new');

const aircraft = computed(() => 
  aircraftFromModal.value ? aircraftStore.getAircraftById(aircraftFromModal.value) : null
);

const aircraftDisplay = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : ''
);

const aircraftInfo = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'No Aircraft Selected'
);

// Form data
const formData = ref({
  request_date: '',
  reported_by: '',
  aircraft_id: aircraftFromModal.value || null,
  priority: '',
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
  status: 'open',
  recurrence: false,
  document_reference: '',
  manual_chapter: '',
  manual_page: '',
  manual_index: '',
  reference_type: ''
});

const handleSubmit = async () => {
  try {
    if (!aircraftFromModal.value) {
      alert('Aircraft information is required. Please access this form from MAREP or PIREP page.');
      return;
    }

    const submitData = {
      ...formData.value,
      aircraft_id: aircraftFromModal.value
    };

    console.log('Submitting maintenance request:', submitData);
    alert(`Maintenance Request ${isEdit.value ? 'updated' : 'submitted'} successfully!`);
    
    // Navigate back to the referring page
    const from = route.query.from || '/maintenance-request/list';
    router.push(from);
  } catch (error) {
    console.error('Error submitting request:', error);
    alert('Failed to submit request. Please try again.');
  }
};

const handleBack = () => {
  // If from MAREP or PIREP, go back to that page
  const from = route.query.from;
  if (from) {
    router.push(from);
  } else {
    router.push('/maintenance-request/list');
  }
};

onMounted(() => {
  // Set default values
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localISOTime = new Date(now - offset).toISOString().slice(0, 16);
  formData.value.request_date = localISOTime;

  // Set due date to 3 days from now
  const dueDate = new Date(now - offset + 3 * 24 * 60 * 60 * 1000);
  formData.value.due_date = new Date(dueDate - offset).toISOString().slice(0, 16);

  if (!aircraftFromModal.value) {
    alert('This form can only be accessed from MAREP or PIREP pages with an aircraft selected.');
  }
});
</script>

<style scoped>
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
