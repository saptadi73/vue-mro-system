<template>
  <div class="min-h-screen w-[80vw] bg-gradient-to-br from-slate-50 via-red-50 to-pink-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              {{ isView ? 'View' : isEdit ? 'Edit' : 'New' }} Maintenance Request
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
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  placeholder="e.g., FO John Doe"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
                />
              </div>

              <!-- Aircraft ID (Read-only) -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Aircraft <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="aircraftDisplay"
                  type="text"
                  disabled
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
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  placeholder="Describe the defect in detail..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                    :disabled="isView"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                    :disabled="isView"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                    :disabled="isView"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                    :disabled="isView"
                    placeholder="e.g., 71"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">
                    Location
                  </label>
                  <input
                    v-model="formData.location"
                    type="text"
                    :disabled="isView"
                    placeholder="e.g., Hangar 3 CGK"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  placeholder="e.g., 8.5"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
                />
              </div>

              <!-- Skill Required -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Skill Required
                </label>
                <select
                  v-model="formData.skill_required"
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  placeholder="e.g., Team Alpha"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
                  :disabled="isView"
                  placeholder="e.g., Line Station DPS"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-100"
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
              {{ isView ? 'Close' : 'Cancel' }}
            </button>
            <button
              v-if="!isView"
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
import maintenanceRequestData from '../assets/data/maintenance_request_dummy_50.json';

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

// Check if edit or view mode from route
const requestId = computed(() => route.params.id ? parseInt(route.params.id) : null);
const isEdit = computed(() => requestId.value !== null);
const isView = computed(() => route.query.mode === 'view');

// Get aircraft ID from route query (from MAREP/PIREP modal) or from formData
const aircraftFromModal = ref(route.query.aircraft_id ? parseInt(route.query.aircraft_id) : null);

const aircraft = computed(() => {
  const aircraftId = aircraftFromModal.value || formData.value.aircraft_id;
  if (!aircraftId) return null;
  return aircraftStore.getAircraftById(aircraftId);
});

const aircraftDisplay = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : ''
);

const aircraftInfo = computed(() => {
  if (isEdit.value && requestId.value) {
    return `Request #${formData.value.request_number || requestId.value}`;
  }
  return aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'No Aircraft Selected';
});

// Form data
const formData = ref({
  id: null,
  request_number: '',
  request_date: '',
  reported_by: '',
  aircraft_id: aircraftFromModal.value || null,
  priority: '',
  defect_description: '',
  severity: '',
  defect_category: '',
  defect_type: '',
  flight_phase: '',
  ata_chapter: '',
  location: '',
  maintenance_type: '',
  workorder_type: '',
  due_date: '',
  estimated_manhours: null,
  skill_required: '',
  assigned_to: null,
  team: '',
  hangar_location: '',
  status: 'open',
  recurrence: false,
  document_reference: '',
  manual_chapter: '',
  manual_page: '',
  manual_index: '',
  reference_type: '',
  evidence_photo: '',
  evidence_video: '',
  required_parts: [],
  required_tools: [],
  has_component_removal: false
});

const handleSubmit = async () => {
  try {
    // Validation
    if (!formData.value.aircraft_id) {
      alert('Aircraft information is required.');
      return;
    }

    if (!formData.value.request_date || !formData.value.reported_by || !formData.value.priority) {
      alert('Please fill in all required fields.');
      return;
    }

    const submitData = {
      ...formData.value
    };

    console.log('Submitting maintenance request:', submitData);
    
    if (isEdit.value) {
      alert(`Maintenance Request #${formData.value.request_number} updated successfully!`);
    } else {
      alert('Maintenance Request submitted successfully!');
    }
    
    // Navigate back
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

// Load existing data if edit mode
const loadRequestData = () => {
  console.log('🔍 Loading request data...');
  console.log('Request ID:', requestId.value);
  console.log('Total data:', maintenanceRequestData.length);
  
  if (requestId.value) {
    const request = maintenanceRequestData.find(r => r.id === requestId.value);
    console.log('Found request:', request);
    
    if (request) {
      formData.value = {
        id: request.id,
        request_number: request.request_number,
        request_date: formatDateTimeForInput(request.request_date),
        reported_by: request.reported_by,
        aircraft_id: request.aircraft_id,
        priority: request.priority,
        defect_description: request.defect_description,
        severity: request.severity,
        defect_category: request.defect_category,
        defect_type: request.defect_type,
        flight_phase: request.flight_phase,
        ata_chapter: request.ata_chapter,
        location: request.location,
        maintenance_type: request.maintenance_type,
        workorder_type: request.workorder_type,
        due_date: formatDateTimeForInput(request.due_date),
        estimated_manhours: request.estimated_manhours,
        skill_required: request.skill_required,
        assigned_to: request.assigned_to,
        team: request.team,
        hangar_location: request.hangar_location,
        status: request.status,
        recurrence: request.recurrence,
        document_reference: request.document_reference,
        manual_chapter: request.manual_chapter,
        manual_page: request.manual_page,
        manual_index: request.manual_index,
        reference_type: request.reference_type,
        evidence_photo: request.evidence_photo,
        evidence_video: request.evidence_video,
        required_parts: request.required_parts || [],
        required_tools: request.required_tools || [],
        has_component_removal: request.has_component_removal
      };
      
      // Set aircraftFromModal if not set
      if (!aircraftFromModal.value) {
        aircraftFromModal.value = request.aircraft_id;
      }
    } else {
      alert('Maintenance Request not found');
      router.push('/maintenance-request/list');
    }
  }
};

onMounted(() => {
  // Load data if edit mode
  if (isEdit.value) {
    loadRequestData();
  } else {
    // Set default values for new request
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const localISOTime = new Date(now - offset).toISOString().slice(0, 16);
    formData.value.request_date = localISOTime;

    // Set due date to 3 days from now
    const dueDate = new Date(now - offset + 3 * 24 * 60 * 60 * 1000);
    formData.value.due_date = new Date(dueDate - offset).toISOString().slice(0, 16);

    if (!aircraftFromModal.value) {
      console.warn('No aircraft selected. This form works best when accessed from MAREP or PIREP pages.');
    }
  }
});
</script>

<style scoped>
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
