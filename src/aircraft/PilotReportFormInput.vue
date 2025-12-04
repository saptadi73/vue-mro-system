<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-blue-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              {{ isEdit ? 'Edit' : 'New' }} Pilot Report (PIREP)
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
          <!-- Flight Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Flight Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Date & Time <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.date"
                  type="datetime-local"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Flight Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Flight Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.flight_number"
                  type="text"
                  required
                  placeholder="e.g., FL320"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Pilot Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Pilot Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.pilot_name"
                  type="text"
                  required
                  placeholder="e.g., Capt. John Doe"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Flight Phase -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Flight Phase <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.flight_phase"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Phase</option>
                  <option value="preflight">Pre-flight</option>
                  <option value="takeoff">Takeoff</option>
                  <option value="climb">Climb</option>
                  <option value="cruise">Cruise</option>
                  <option value="descent">Descent</option>
                  <option value="landing">Landing</option>
                  <option value="postflight">Post-flight</option>
                </select>
              </div>

              <!-- Block Time -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Block Time (minutes) <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.block_time"
                  type="number"
                  required
                  min="0"
                  placeholder="e.g., 120"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Flight Time -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Flight Time (minutes) <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.flight_time"
                  type="number"
                  required
                  min="0"
                  placeholder="e.g., 115"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Cycles -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Cycles <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.cycles"
                  type="number"
                  required
                  min="1"
                  placeholder="e.g., 1"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Weather Condition -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Weather Condition
                </label>
                <select
                  v-model="formData.weather_condition"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Weather</option>
                  <option value="Clear">Clear</option>
                  <option value="Overcast">Overcast</option>
                  <option value="Rain">Rain</option>
                  <option value="Fog">Fog</option>
                  <option value="Thunderstorm">Thunderstorm</option>
                  <option value="Snow">Snow</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Defect Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Defect Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Defect Description -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Defect Description <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.defect"
                  required
                  rows="3"
                  placeholder="Describe the defect or issue in detail..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                ></textarea>
              </div>

              <!-- Defect Location -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Defect Location <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.defect_location"
                  type="text"
                  required
                  placeholder="e.g., Engine #1, Left Wing, etc."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Severity Level -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Severity Level <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.severity_level"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="">Select Severity</option>
                  <option value="minor">Minor</option>
                  <option value="major">Major</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Manual Reference Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Manual Reference
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <!-- Manual Chapter (ATA) -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Manual Chapter (ATA)
                </label>
                <input
                  v-model="formData.manual_reference.manual_chapter"
                  type="text"
                  placeholder="e.g., ATA 71"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Manual Page -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Manual Page
                </label>
                <input
                  v-model="formData.manual_reference.manual_page"
                  type="text"
                  placeholder="e.g., p.123"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <!-- Manual Index -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Manual Index
                </label>
                <input
                  v-model="formData.manual_reference.manual_index"
                  type="text"
                  placeholder="e.g., IDX-1234"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Image Evidence Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Image Evidence
            </h2>
            
            <div class="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <!-- Image Preview -->
              <div v-if="imagePreview" class="mb-4 relative inline-block">
                <img :src="imagePreview" alt="Preview" class="max-w-md max-h-64 rounded-lg shadow-lg" />
                <button
                  @click="removeImage"
                  type="button"
                  class="absolute -top-2 -right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                  </svg>
                </button>
              </div>

              <!-- Upload Button -->
              <div v-else>
                <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <p class="text-gray-600 mb-2">Upload defect image evidence</p>
                <p class="text-sm text-gray-500 mb-4">PNG, JPG, JPEG up to 10MB</p>
              </div>

              <input
                ref="imageInput"
                type="file"
                accept="image/*"
                @change="handleImageUpload"
                class="hidden"
                id="image-evidence-upload"
              />
              <label
                for="image-evidence-upload"
                class="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg cursor-pointer hover:shadow-lg transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                </svg>
                {{ imagePreview ? 'Change Image' : 'Upload Image' }}
              </label>

              <p v-if="imageError" class="text-red-500 text-sm mt-2">{{ imageError }}</p>
            </div>
          </div>

          <!-- Remarks Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              Additional Remarks
            </h2>
            
            <textarea
              v-model="formData.remarks"
              rows="4"
              placeholder="Any additional notes or remarks..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            ></textarea>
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
              class="px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              {{ isEdit ? 'Update Report' : 'Submit Report' }}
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

const aircraftId = computed(() => parseInt(route.params.id));
const aircraft = computed(() => aircraftStore.getAircraftById(aircraftId.value));
const aircraftInfo = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'Unknown Aircraft'
);

const isEdit = computed(() => route.params.reportId !== 'new');

// Form data
const formData = ref({
  date: '',
  flight_number: '',
  pilot_name: '',
  flight_phase: '',
  block_time: null,
  flight_time: null,
  cycles: 1,
  weather_condition: '',
  defect: '',
  defect_location: '',
  severity_level: '',
  manual_reference: {
    manual_chapter: '',
    manual_page: '',
    manual_index: ''
  },
  remarks: ''
});

// Image handling
const imagePreview = ref(null);
const imageFile = ref(null);
const imageError = ref('');
const imageInput = ref(null);

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  // Validate file type
  const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
  if (!validTypes.includes(file.type)) {
    imageError.value = 'Please upload a PNG, JPG, or JPEG image.';
    return;
  }

  // Validate file size (10MB)
  if (file.size > 10 * 1024 * 1024) {
    imageError.value = 'Image size must be less than 10MB.';
    return;
  }

  imageError.value = '';
  imageFile.value = file;

  // Create preview
  const reader = new FileReader();
  reader.onload = (e) => {
    imagePreview.value = e.target.result;
  };
  reader.readAsDataURL(file);
};

const removeImage = () => {
  imagePreview.value = null;
  imageFile.value = null;
  imageError.value = '';
  if (imageInput.value) {
    imageInput.value.value = '';
  }
};

const handleSubmit = async () => {
  try {
    // Prepare form data for submission
    const submitData = {
      ...formData.value,
      aircraft_id: aircraftId.value,
      image_evidence: imageFile.value ? 'uploaded' : null
    };

    console.log('Submitting PIREP:', submitData);
    
    // TODO: Send to backend API
    // const response = await fetch('/api/pirep', {
    //   method: isEdit.value ? 'PUT' : 'POST',
    //   body: formDataToSend
    // });

    alert(`PIREP ${isEdit.value ? 'updated' : 'submitted'} successfully!`);
    router.push(`/aircraft/${aircraftId.value}/pirep`);
  } catch (error) {
    console.error('Error submitting PIREP:', error);
    alert('Failed to submit PIREP. Please try again.');
  }
};

const handleBack = () => {
  router.push(`/aircraft/${aircraftId.value}/pirep`);
};

onMounted(() => {
  if (!aircraft.value) {
    alert('Aircraft not found');
    router.push('/aircraft/list');
  }

  // Set default date to now
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localISOTime = new Date(now - offset).toISOString().slice(0, 16);
  formData.value.date = localISOTime;
});
</script>

<style scoped>
/* Custom styles for better form appearance */
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
