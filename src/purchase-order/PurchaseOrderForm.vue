<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 p-6">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              {{ isView ? 'View Purchase Order' : 'Purchase Order (PO)' }}
            </h1>
            <p class="text-gray-600 mt-1">{{ isView ? `PO #${poForm.po_number}` : 'Create and manage purchase orders for spare parts and components' }}</p>
          </div>
          
          <button
            @click="goBack"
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
        <form @submit.prevent="submitPO" v-if="!isView || formLoaded">
          <!-- PO Header Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              PO Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <!-- PO Number -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  PO Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="poForm.po_number"
                  type="text"
                  required
                  :disabled="isView"
                  placeholder="e.g., PO-2025-001"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              <!-- PO Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  PO Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="poForm.po_date"
                  type="date"
                  required
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              <!-- Required Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Required Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="poForm.required_date"
                  type="date"
                  required
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <!-- Vendor Section -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Vendor Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 relative">
              <!-- Vendor Search Dropdown -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Select Vendor <span class="text-red-500">*</span>
                </label>
                <div class="relative">
                  <input
                    v-model="vendorSearchInput"
                    type="text"
                    placeholder="Search vendor by name, country..."
                    required
                    :disabled="isView"
                    @input="filterVendors"
                    @focus="showVendorDropdown = true"
                    @click.stop="showVendorDropdown = true"
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  />
                  
                  <!-- Vendor Dropdown -->
                  <div
                    v-if="!isView && showVendorDropdown && filteredVendors.length > 0"
                    class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto"
                    @click.stop
                  >
                    <div
                      v-for="vendor in filteredVendors"
                      :key="vendor.id"
                      @click="selectVendor(vendor)"
                      class="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    >
                      <div class="font-medium text-gray-900">{{ vendor.vendor_name }}</div>
                      <div class="text-xs text-gray-500">{{ vendor.country }} • {{ vendor.email }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Vendor Details (Auto-filled) -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Vendor Contact</label>
                <div class="px-4 py-2 bg-gray-50 rounded-lg border border-gray-300">
                  <p class="text-sm text-gray-900 font-medium">{{ selectedVendor?.contact_person || '-' }}</p>
                  <p class="text-xs text-gray-600">{{ selectedVendor?.email || '-' }}</p>
                </div>
              </div>

              <!-- Vendor Address -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <div class="px-4 py-2 bg-gray-50 rounded-lg border border-gray-300">
                  <p class="text-sm text-gray-900">{{ selectedVendor?.address || '-' }}</p>
                  <p class="text-xs text-gray-600">{{ selectedVendor?.country || '-' }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- PO Items Section -->
          <div class="mb-6">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-xl font-bold text-gray-900 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                </svg>
                PO Line Items
              </h2>
              <button
                v-if="!isView"
                type="button"
                @click="addLineItem"
                class="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
                </svg>
                Add Item
              </button>
            </div>

            <!-- Line Items Cards -->
            <div v-if="poForm.line_items.length > 0" class="space-y-4 mb-4">
              <div
                v-for="(item, index) in poForm.line_items"
                :key="index"
                class="bg-gray-50 border border-gray-300 rounded-lg p-4 hover:border-green-300 transition-colors"
              >
                <div class="flex justify-between items-start mb-4">
                  <h3 class="text-sm font-semibold text-gray-900">Item #{{ index + 1 }}</h3>
                  <button
                    v-if="!isView"
                    type="button"
                    @click="removeLineItem(index)"
                    class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove Item"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                    </svg>
                  </button>
                </div>

                <!-- Component Selection with Search Dropdown -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div class="relative">
                    <label class="block text-sm font-medium text-gray-700 mb-2">
                      Search Component <span class="text-red-500">*</span>
                    </label>
                    <input
                      v-model="item.component_search"
                      type="text"
                      placeholder="Type product code, part number, or manufacturer..."
                      :disabled="isView"
                      @input="(e) => filterComponentsForItem(index, e.target.value)"
                      @focus="showDropdownForItem = index"
                      @click.stop="showDropdownForItem = index"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />

                    <!-- Component Dropdown -->
                    <div
                      v-if="!isView && showDropdownForItem === index && getFilteredComponentsForItem(index).length > 0"
                      class="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-40 max-h-48 overflow-y-auto"
                      @click.stop
                    >
                      <div
                        v-for="component in getFilteredComponentsForItem(index)"
                        :key="component.id"
                        @click="selectComponentForItem(index, component)"
                        class="px-4 py-3 hover:bg-green-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                      >
                        <div class="font-medium text-gray-900">{{ component.product_code }}</div>
                        <div class="text-xs text-gray-600">PN: {{ component.part_number }} • {{ component.manufacturer }}</div>
                        <div class="text-xs text-gray-500 mt-1">Type: {{ component.component_type }} • Price: ${{ component.purchase_price.toLocaleString() }}</div>
                      </div>
                    </div>
                  </div>

                  <!-- Selected Component Display -->
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Selected Component</label>
                    <div
                      v-if="item.component_id"
                      class="px-4 py-2 bg-green-50 border border-green-300 rounded-lg"
                    >
                      <div class="font-semibold text-gray-900">{{ getComponentName(item.component_id) }}</div>
                      <div class="text-xs text-gray-600">{{ getComponentPartNumber(item.component_id) }}</div>
                    </div>
                    <div v-else class="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-500 text-sm">
                      No component selected
                    </div>
                  </div>
                </div>

                <!-- Quantity and Price -->
                <div class="grid grid-cols-3 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                    <input
                      v-model.number="item.quantity"
                      type="number"
                      min="1"
                      :disabled="isView"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-center font-semibold disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Unit Price ($)</label>
                    <input
                      v-model.number="item.unit_price"
                      type="number"
                      min="0"
                      step="0.01"
                      :disabled="isView"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-right font-semibold disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Subtotal</label>
                    <div class="w-full px-4 py-2 bg-green-100 border border-green-300 rounded-lg text-right font-bold text-green-700">
                      ${{ (item.quantity * item.unit_price).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Add First Item Message -->
            <div v-else class="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto text-gray-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m0 0h6" />
              </svg>
              <p class="text-gray-600 mb-2">No items added yet</p>
              <button
                type="button"
                @click="addLineItem"
                class="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
                </svg>
                Add First Item
              </button>
            </div>
          </div>

          <!-- Summary Section -->
          <div class="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="bg-green-50 rounded-lg p-4 border border-green-200">
              <label class="text-sm font-medium text-gray-700 block mb-1">Subtotal</label>
              <div class="text-2xl font-bold text-green-600">
                ${{ totalSubtotal.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
            </div>
            <div class="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <label class="text-sm font-medium text-gray-700 block mb-1">Tax ({{ poForm.tax_percentage }}%)</label>
              <div class="text-2xl font-bold text-blue-600">
                ${{ totalTax.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
            </div>
            <div class="bg-indigo-50 rounded-lg p-4 border border-indigo-200">
              <label class="text-sm font-medium text-gray-700 block mb-1">Total Amount</label>
              <div class="text-2xl font-bold text-indigo-600">
                ${{ totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              </div>
            </div>
          </div>

          <!-- Additional Fields -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Additional Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Shipping Address -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Shipping Address</label>
                <textarea
                  v-model="poForm.shipping_address"
                  :disabled="isView"
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Enter shipping address..."
                ></textarea>
              </div>

              <!-- Delivery Instructions -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Delivery Instructions</label>
                <textarea
                  v-model="poForm.delivery_instructions"
                  :disabled="isView"
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Special delivery instructions..."
                ></textarea>
              </div>

              <!-- Tax Percentage -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Tax Percentage (%)</label>
                <input
                  v-model.number="poForm.tax_percentage"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                />
              </div>

              <!-- Payment Terms -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Payment Terms</label>
                <select
                  v-model="poForm.payment_terms"
                  :disabled="isView"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="net_30">Net 30</option>
                  <option value="net_60">Net 60</option>
                  <option value="net_90">Net 90</option>
                  <option value="cod">Cash on Delivery</option>
                  <option value="advance">Advance Payment</option>
                </select>
              </div>

              <!-- Notes -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">Notes & Special Requests</label>
                <textarea
                  v-model="poForm.notes"
                  :disabled="isView"
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                  placeholder="Add any special notes or requests..."
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-3 justify-end">
            <button
              type="button"
              @click="goBack"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
            >
              {{ isView ? 'Back to List' : 'Cancel' }}
            </button>
            <button
              v-if="!isView"
              type="submit"
              class="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              Create Purchase Order
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Component Selection Modal - REMOVED - Now using inline dropdowns -->

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import componentData from '../assets/data/component_dummy_200.json';
import vendorData from '../assets/data/vendor_dummy_50.json';
import purchaseOrderData from '../assets/data/purchase_order_dummy_10.json';

const router = useRouter();
const route = useRoute();

// Computed properties for mode detection
const isView = computed(() => route.params.id && route.path.includes('/view'));
const poId = computed(() => parseInt(route.params.id));
const formLoaded = ref(false);

// Form data
const poForm = ref({
  id: null,
  po_number: '',
  po_date: new Date().toISOString().split('T')[0],
  required_date: '',
  vendor_id: null,
  vendor_name: '',
  status: 'pending',
  line_items: [],
  shipping_address: '',
  delivery_instructions: '',
  tax_percentage: 10,
  payment_terms: 'net_30',
  notes: '',
  subtotal: 0,
  tax_amount: 0,
  total_amount: 0,
  created_date: new Date().toISOString().split('T')[0]
});

// Search and filtering
const vendorSearchInput = ref('');
const showVendorDropdown = ref(false);
const showDropdownForItem = ref(null);
const selectedVendor = ref(null);

// Load data from JSON if viewing
onMounted(() => {
  if (isView.value) {
    loadPOData();
  } else {
    formLoaded.value = true;
  }
});

const loadPOData = () => {
  const po = purchaseOrderData.find(p => p.id === poId.value);
  if (po) {
    poForm.value = { ...po };
    
    // Find and set the vendor
    const vendor = vendorData.find(v => v.id === po.vendor_id);
    if (vendor) {
      selectedVendor.value = vendor;
      vendorSearchInput.value = vendor.vendor_name;
    }
    
    console.log('Loaded PO:', poForm.value);
  } else {
    console.warn('PO not found:', poId.value);
  }
  formLoaded.value = true;
};

// Filtered lists
const filteredVendors = computed(() => {
  if (!vendorSearchInput.value) return vendorData;
  
  const query = vendorSearchInput.value.toLowerCase();
  return vendorData.filter(v =>
    v.vendor_name.toLowerCase().includes(query) ||
    v.country.toLowerCase().includes(query) ||
    v.email.toLowerCase().includes(query)
  );
});

// Get filtered components for specific item
const getFilteredComponentsForItem = (itemIndex) => {
  const item = poForm.value.line_items[itemIndex];
  if (!item.component_search) return componentData.slice(0, 10);
  
  const query = item.component_search.toLowerCase();
  return componentData.filter(c =>
    c.product_code.toLowerCase().includes(query) ||
    c.part_number.toLowerCase().includes(query) ||
    c.manufacturer.toLowerCase().includes(query) ||
    c.component_type.toLowerCase().includes(query)
  ).slice(0, 10); // Limit to 10 items
};

// Filter components for item
const filterComponentsForItem = (itemIndex, query) => {
  const item = poForm.value.line_items[itemIndex];
  item.component_search = query;
};

// Calculate totals
const totalSubtotal = computed(() => {
  return poForm.value.line_items.reduce((sum, item) => sum + (item.quantity * item.unit_price), 0);
});

const totalTax = computed(() => {
  return totalSubtotal.value * (poForm.value.tax_percentage / 100);
});

const totalAmount = computed(() => {
  return totalSubtotal.value + totalTax.value;
});

// Methods
const selectVendor = (vendor) => {
  selectedVendor.value = vendor;
  poForm.value.vendor_id = vendor.id;
  poForm.value.vendor_name = vendor.vendor_name;
  vendorSearchInput.value = vendor.vendor_name;
  showVendorDropdown.value = false;
};

const filterVendors = () => {
  showVendorDropdown.value = true;
};

const addLineItem = () => {
  poForm.value.line_items.push({
    component_id: null,
    component_search: '',
    quantity: 1,
    unit_price: 0
  });
};

const removeLineItem = (index) => {
  poForm.value.line_items.splice(index, 1);
};

const selectComponentForItem = (itemIndex, component) => {
  poForm.value.line_items[itemIndex].component_id = component.id;
  poForm.value.line_items[itemIndex].unit_price = component.purchase_price;
  poForm.value.line_items[itemIndex].component_search = `${component.product_code} - ${component.part_number}`;
  showDropdownForItem.value = null;
};

const getComponentName = (componentId) => {
  const component = componentData.find(c => c.id === componentId);
  return component ? `${component.product_code} (${component.component_type})` : '';
};

const getComponentPartNumber = (componentId) => {
  const component = componentData.find(c => c.id === componentId);
  return component ? component.part_number : '';
};

const submitPO = () => {
  // Validation
  if (!poForm.value.po_number) {
    alert('PO Number is required');
    return;
  }

  if (!poForm.value.po_date) {
    alert('PO Date is required');
    return;
  }

  if (!poForm.value.required_date) {
    alert('Required Date is required');
    return;
  }

  if (!selectedVendor.value) {
    alert('Please select a vendor');
    return;
  }

  if (poForm.value.line_items.length === 0) {
    alert('Please add at least one line item');
    return;
  }

  // Check if all items have components selected
  if (poForm.value.line_items.some(item => !item.component_id)) {
    alert('Please select a component for all line items');
    return;
  }

  console.log('Purchase Order Submitted:', {
    ...poForm.value,
    vendor: selectedVendor.value,
    totalSubtotal: totalSubtotal.value,
    totalTax: totalTax.value,
    totalAmount: totalAmount.value
  });

  alert(`Purchase Order ${poForm.value.po_number} created successfully!\n\nTotal Amount: $${totalAmount.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}`);
  
  goBack();
};

const goBack = () => {
  router.push('/purchase-order/list');
};
</script>

<style scoped>
input:focus, select:focus, textarea:focus {
  outline: none;
}
</style>
