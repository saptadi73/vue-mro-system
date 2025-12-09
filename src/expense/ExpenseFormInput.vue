<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-orange-50 to-amber-50 p-6">
    <div class="max-w-5xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <div class="flex justify-between items-center">
          <div>
            <h1 class="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              {{ isEditMode ? 'Edit Expense' : 'New Expense Transaction' }}
            </h1>
            <p class="text-gray-600 mt-1">{{ isEditMode ? 'Update expense transaction details' : 'Create a new expense transaction' }}</p>
          </div>
          
          <button
            @click="goBack"
            class="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </button>
        </div>
      </div>

      <!-- Form -->
      <div class="bg-white rounded-xl shadow-lg border border-gray-100 p-6">
        <form @submit.prevent="handleSubmit">
          <!-- Basic Information -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-orange-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Basic Information
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Reference No -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Reference Number <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.reference_no"
                  type="text"
                  required
                  :disabled="isEditMode"
                  placeholder="e.g., REF-1001"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100"
                />
              </div>

              <!-- Transaction Date -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Transaction Date <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.transaction_date"
                  type="date"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <!-- Expense Type -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Expense Type <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.expense_type"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Select Type</option>
                  <option value="office_supplies">Office Supplies</option>
                  <option value="spare_engines_lease">Spare Engines Lease</option>
                  <option value="tools_purchase">Tools Purchase</option>
                  <option value="regulatory_compliance">Regulatory Compliance</option>
                  <option value="uniforms">Uniforms</option>
                  <option value="fuel_ground_support">Fuel Ground Support</option>
                  <option value="consumables_general">Consumables General</option>
                  <option value="software_licenses">Software Licenses</option>
                  <option value="training_certification">Training & Certification</option>
                  <option value="facility_maintenance">Facility Maintenance</option>
                  <option value="insurance_premiums">Insurance Premiums</option>
                  <option value="utilities">Utilities</option>
                </select>
              </div>

              <!-- Approval Status -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Approval Status <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.approval_status"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>

              <!-- Description -->
              <div class="md:col-span-2">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Description <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="formData.description"
                  required
                  rows="3"
                  placeholder="Detailed description of the expense..."
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                ></textarea>
              </div>
            </div>
          </div>

          <!-- Amount Details -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-amber-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Amount & Payment
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <!-- Quantity -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Quantity <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.quantity"
                  type="number"
                  min="1"
                  required
                  placeholder="e.g., 10"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <!-- Unit Price -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Unit Price (USD) <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="formData.unit_price"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  placeholder="e.g., 1250.00"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>

              <!-- Total Amount (Auto-calculated) -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Total Amount
                </label>
                <div class="w-full px-4 py-2 bg-orange-100 border border-orange-300 rounded-lg font-bold text-orange-700 text-right">
                  ${{ totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Payment Method -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Payment Method <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.payment_method"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Select Method</option>
                  <option value="cash">Cash</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="internal_charge">Internal Charge</option>
                  <option value="check">Check</option>
                </select>
              </div>

              <!-- Currency -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Currency <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.currency"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="QAR">QAR</option>
                  <option value="AED">AED</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Organization Details -->
          <div class="mb-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2 pb-2 border-b-2 border-orange-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              Organization Details
            </h2>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <!-- Cost Center -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Cost Center <span class="text-red-500">*</span>
                </label>
                <select
                  v-model="formData.cost_center"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="">Select Cost Center</option>
                  <option value="Maintenance Dept">Maintenance Dept</option>
                  <option value="Operations">Operations</option>
                  <option value="Engineering">Engineering</option>
                  <option value="IT Department">IT Department</option>
                  <option value="Training">Training</option>
                  <option value="Finance">Finance</option>
                  <option value="Administration">Administration</option>
                  <option value="Quality Assurance">Quality Assurance</option>
                </select>
              </div>

              <!-- Responsible Person -->
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Responsible Person <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.responsible_person"
                  type="text"
                  required
                  placeholder="e.g., John Doe"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <!-- Form Actions -->
          <div class="flex gap-3 justify-end pt-6 border-t border-gray-200">
            <button
              type="button"
              @click="goBack"
              class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
              </svg>
              {{ isEditMode ? 'Update Expense' : 'Create Expense' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import expenseData from '../assets/data/expense_transactions_100.json'

const router = useRouter()
const route = useRoute()

// Check if edit mode
const isEditMode = computed(() => route.params.id !== undefined)

// Form data
const formData = ref({
  reference_no: '',
  transaction_date: new Date().toISOString().split('T')[0],
  expense_type: '',
  description: '',
  quantity: 1,
  unit_price: 0,
  total_amount: 0,
  currency: 'USD',
  cost_center: '',
  responsible_person: '',
  approval_status: 'pending',
  payment_method: ''
})

// Computed total amount
const totalAmount = computed(() => {
  return (formData.value.quantity || 0) * (formData.value.unit_price || 0)
})

// Load existing data in edit mode
onMounted(() => {
  if (isEditMode.value) {
    const expenseId = parseInt(route.params.id)
    const expense = expenseData.find(e => e.id === expenseId)
    
    if (expense) {
      formData.value = {
        reference_no: expense.reference_no,
        transaction_date: expense.transaction_date,
        expense_type: expense.expense_type,
        description: expense.description,
        quantity: expense.quantity,
        unit_price: expense.unit_price,
        total_amount: expense.total_amount,
        currency: expense.currency,
        cost_center: expense.cost_center,
        responsible_person: expense.responsible_person,
        approval_status: expense.approval_status,
        payment_method: expense.payment_method
      }
    } else {
      alert('Expense not found')
      router.push('/expense/list')
    }
  }
})

// Handlers
const handleSubmit = () => {
  // Update total_amount before submit
  formData.value.total_amount = totalAmount.value

  // Validate required fields
  if (!formData.value.reference_no || !formData.value.transaction_date || 
      !formData.value.expense_type || !formData.value.description ||
      !formData.value.cost_center || !formData.value.responsible_person ||
      !formData.value.payment_method) {
    alert('Please fill in all required fields')
    return
  }

  if (formData.value.quantity < 1 || formData.value.unit_price <= 0) {
    alert('Please enter valid quantity and unit price')
    return
  }

  // TODO: Submit to API
  console.log('Form Data:', formData.value)
  
  if (isEditMode.value) {
    alert(`Expense ${formData.value.reference_no} updated successfully!`)
  } else {
    alert(`Expense ${formData.value.reference_no} created successfully!`)
  }
  
  // Redirect back to list
  router.push('/expense/list')
}

const goBack = () => {
  router.push('/expense/list')
}
</script>
