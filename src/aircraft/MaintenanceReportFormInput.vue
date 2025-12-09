<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-teal-50 to-cyan-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
              {{ isEdit ? 'Edit' : 'New' }} Maintenance Report (MAREP)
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
        <!-- Workorder Context Alert -->
        <div v-if="workOrderIdFromQuery" class="mb-6 bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-200 rounded-xl p-4 flex items-start gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-cyan-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p class="text-sm font-semibold text-cyan-900">Work Order Linked</p>
            <p class="text-sm text-cyan-700 mt-1">
              This MAREP is being created for Work Order ID: <span class="font-bold">{{ workOrderIdFromQuery }}</span>
            </p>
            <p v-if="getWorkOrderData(workOrderIdFromQuery)" class="text-sm text-cyan-700">
              <span class="font-medium">Description:</span> {{ getWorkOrderData(workOrderIdFromQuery).short_description }}
            </p>
          </div>
        </div>

        <form @submit.prevent="handleSubmit">
          <!-- Basic Information Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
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
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Workorder ID -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Workorder ID <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.workorder_id"
                  type="number"
                  required
                  placeholder="e.g., 12345"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Technician Name -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Technician Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.technician_name"
                  type="text"
                  required
                  placeholder="e.g., John Doe"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Status <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.status"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value="">Select Status</option>
                  <option value="open">Open</option>
                  <option value="in_progress">In Progress</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Work Details Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Work Details
            </h2>
            
            <div class="grid grid-cols-1 gap-4">
              <!-- Note -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Note <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.note"
                  required
                  rows="2"
                  placeholder="Brief note about the work..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                ></textarea>
              </div>

              <!-- Action Taken -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Action Taken <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.action_taken"
                  required
                  rows="3"
                  placeholder="Describe the action taken in detail..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                ></textarea>
              </div>

              <!-- Rectification Reference -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Rectification Reference (AMM)
                </label>
                <input
                  v-model="formData.rectification_reference"
                  type="text"
                  placeholder="e.g., AMM 71-45-00"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <!-- Completion Time -->
              <div v-if="formData.status === 'closed'">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Completion Time
                </label>
                <input
                  v-model="formData.completion_time"
                  type="datetime-local"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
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
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Image Before -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Image Before Work
                </label>
                <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <!-- Image Preview -->
                  <div v-if="imageBeforePreview" class="mb-3 relative inline-block">
                    <img :src="imageBeforePreview" alt="Before Preview" class="max-w-full max-h-48 rounded-lg shadow-lg" />
                    <button
                      @click="removeImageBefore"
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
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p class="text-sm text-gray-600">Before work image</p>
                  </div>

                  <input
                    ref="imageBeforeInput"
                    type="file"
                    accept="image/*"
                    @change="handleImageBeforeUpload"
                    class="hidden"
                    id="image-before-upload"
                  />
                  <label
                    for="image-before-upload"
                    class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg cursor-pointer hover:shadow-lg transition-all text-sm mt-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                    </svg>
                    {{ imageBeforePreview ? 'Change' : 'Upload' }}
                  </label>
                  <p v-if="imageBeforeError" class="text-red-500 text-xs mt-2">{{ imageBeforeError }}</p>
                </div>
              </div>

              <!-- Image After -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Image After Work
                </label>
                <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                  <!-- Image Preview -->
                  <div v-if="imageAfterPreview" class="mb-3 relative inline-block">
                    <img :src="imageAfterPreview" alt="After Preview" class="max-w-full max-h-48 rounded-lg shadow-lg" />
                    <button
                      @click="removeImageAfter"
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
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <p class="text-sm text-gray-600">After work image</p>
                  </div>

                  <input
                    ref="imageAfterInput"
                    type="file"
                    accept="image/*"
                    @change="handleImageAfterUpload"
                    class="hidden"
                    id="image-after-upload"
                  />
                  <label
                    for="image-after-upload"
                    class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg cursor-pointer hover:shadow-lg transition-all text-sm mt-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                    </svg>
                    {{ imageAfterPreview ? 'Change' : 'Upload' }}
                  </label>
                  <p v-if="imageAfterError" class="text-red-500 text-xs mt-2">{{ imageAfterError }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Signature Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              Digital Signature
            </h2>
            
            <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center max-w-md mx-auto">
              <!-- Signature Preview -->
              <div v-if="signaturePreview" class="mb-3 relative inline-block">
                <img :src="signaturePreview" alt="Signature Preview" class="max-w-full max-h-32 rounded-lg shadow-lg bg-white" />
                <button
                  @click="removeSignature"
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
                <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                <p class="text-sm text-gray-600 mb-2">Technician digital signature</p>
              </div>

              <input
                ref="signatureInput"
                type="file"
                accept="image/*"
                @change="handleSignatureUpload"
                class="hidden"
                id="signature-upload"
              />
              <label
                for="signature-upload"
                class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg cursor-pointer hover:shadow-lg transition-all text-sm mt-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd" />
                </svg>
                {{ signaturePreview ? 'Change Signature' : 'Upload Signature' }}
              </label>
              <p v-if="signatureError" class="text-red-500 text-xs mt-2">{{ signatureError }}</p>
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
              class="px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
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
import workOrderData from '../assets/data/workorder_dummy_50.json';

const route = useRoute();
const router = useRouter();
const aircraftStore = useAircraftStore();

// Handle both aircraft param and aircraft query param
const aircraftId = computed(() => {
  const paramId = route.params.id ? parseInt(route.params.id) : null;
  const queryId = route.query.aircraft_id ? parseInt(route.query.aircraft_id) : null;
  return paramId || queryId;
});

const aircraft = computed(() => {
  if (!aircraftId.value) return null;
  return aircraftStore.getAircraftById(aircraftId.value);
});

const aircraftInfo = computed(() => 
  aircraft.value ? `${aircraft.value.tail_number} - ${aircraft.value.model_name}` : 'Unknown Aircraft'
);

const isEdit = computed(() => route.params.reportId !== 'new' && route.params.reportId !== undefined);

// Get workorder from query parameters if available
const workOrderIdFromQuery = computed(() => 
  route.query.workorder_id ? parseInt(route.query.workorder_id) : null
);

const getWorkOrderData = (woId) => {
  return workOrderData.find(wo => wo.id === woId);
};

// Form data
const formData = ref({
  date: '',
  workorder_id: null,
  technician_name: '',
  note: '',
  action_taken: '',
  rectification_reference: '',
  status: '',
  completion_time: ''
});

// Image handling - Before
const imageBeforePreview = ref(null);
const imageBeforeFile = ref(null);
const imageBeforeError = ref('');
const imageBeforeInput = ref(null);

// Image handling - After
const imageAfterPreview = ref(null);
const imageAfterFile = ref(null);
const imageAfterError = ref('');
const imageAfterInput = ref(null);

// Signature handling
const signaturePreview = ref(null);
const signatureFile = ref(null);
const signatureError = ref('');
const signatureInput = ref(null);

const handleImageUpload = (event, type) => {
  const file = event.target.files[0];
  if (!file) return;

  // Validate file type
  const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
  if (!validTypes.includes(file.type)) {
    if (type === 'before') imageBeforeError.value = 'Please upload a PNG, JPG, or JPEG image.';
    if (type === 'after') imageAfterError.value = 'Please upload a PNG, JPG, or JPEG image.';
    if (type === 'signature') signatureError.value = 'Please upload a PNG, JPG, or JPEG image.';
    return;
  }

  // Validate file size (10MB)
  if (file.size > 10 * 1024 * 1024) {
    if (type === 'before') imageBeforeError.value = 'Image size must be less than 10MB.';
    if (type === 'after') imageAfterError.value = 'Image size must be less than 10MB.';
    if (type === 'signature') signatureError.value = 'Image size must be less than 10MB.';
    return;
  }

  if (type === 'before') {
    imageBeforeError.value = '';
    imageBeforeFile.value = file;
  } else if (type === 'after') {
    imageAfterError.value = '';
    imageAfterFile.value = file;
  } else if (type === 'signature') {
    signatureError.value = '';
    signatureFile.value = file;
  }

  // Create preview
  const reader = new FileReader();
  reader.onload = (e) => {
    if (type === 'before') imageBeforePreview.value = e.target.result;
    if (type === 'after') imageAfterPreview.value = e.target.result;
    if (type === 'signature') signaturePreview.value = e.target.result;
  };
  reader.readAsDataURL(file);
};

const handleImageBeforeUpload = (e) => handleImageUpload(e, 'before');
const handleImageAfterUpload = (e) => handleImageUpload(e, 'after');
const handleSignatureUpload = (e) => handleImageUpload(e, 'signature');

const removeImageBefore = () => {
  imageBeforePreview.value = null;
  imageBeforeFile.value = null;
  imageBeforeError.value = '';
  if (imageBeforeInput.value) imageBeforeInput.value.value = '';
};

const removeImageAfter = () => {
  imageAfterPreview.value = null;
  imageAfterFile.value = null;
  imageAfterError.value = '';
  if (imageAfterInput.value) imageAfterInput.value.value = '';
};

const removeSignature = () => {
  signaturePreview.value = null;
  signatureFile.value = null;
  signatureError.value = '';
  if (signatureInput.value) signatureInput.value.value = '';
};

const handleSubmit = async () => {
  try {
    // Prepare form data for submission
    const submitData = {
      ...formData.value,
      aircraft_id: aircraftId.value,
      image_before: imageBeforeFile.value ? 'uploaded' : null,
      image_after: imageAfterFile.value ? 'uploaded' : null,
      signature: signatureFile.value ? 'uploaded' : null
    };

    console.log('Submitting MAREP:', submitData);
    
    // TODO: Send to backend API
    alert(`MAREP ${isEdit.value ? 'updated' : 'submitted'} successfully!`);
    
    // Redirect based on origin
    if (route.query.from === 'workorder') {
      router.push('/workorder/list');
    } else if (aircraftId.value) {
      router.push(`/aircraft/${aircraftId.value}/maintenance-report`);
    } else {
      router.push('/aircraft/list');
    }
  } catch (error) {
    console.error('Error submitting MAREP:', error);
    alert('Failed to submit MAREP. Please try again.');
  }
};

const handleBack = () => {
  // Check if coming from workorder
  if (route.query.from === 'workorder') {
    router.push('/workorder/list');
  } else if (aircraftId.value) {
    router.push(`/aircraft/${aircraftId.value}/maintenance-report`);
  } else {
    router.push('/aircraft/list');
  }
};

onMounted(() => {
  // Only validate aircraft if not coming from workorder route
  if (!route.query.from || route.query.from !== 'workorder') {
    if (!aircraft.value) {
      alert('Aircraft not found');
      router.push('/aircraft/list');
      return;
    }
  }

  // Set default date to now
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  const localISOTime = new Date(now - offset).toISOString().slice(0, 16);
  formData.value.date = localISOTime;

  // Pre-fill workorder_id if coming from workorder
  if (workOrderIdFromQuery.value) {
    formData.value.workorder_id = workOrderIdFromQuery.value;
    
    // Get workorder data and pre-fill relevant fields
    const workOrder = getWorkOrderData(workOrderIdFromQuery.value);
    if (workOrder) {
      // Auto-fill note with work order description
      formData.value.note = workOrder.short_description;
      // Can auto-fill action_taken with full description if needed
      formData.value.action_taken = workOrder.description;
      // Set initial status based on workorder status
      if (workOrder.status === 'completed') {
        formData.value.status = 'closed';
      } else if (workOrder.status === 'progress') {
        formData.value.status = 'in_progress';
      } else {
        formData.value.status = 'open';
      }
    }
  }

  // Set completion time if status is closed
  if (formData.value.status === 'closed') {
    formData.value.completion_time = localISOTime;
  }
});
</script>

<style scoped>
/* Custom styles for better form appearance */
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
