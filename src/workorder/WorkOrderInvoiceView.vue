<template>
  <div class="w-[80vw] min-h-screen bg-white p-8">
    <div class="max-w-4xl mx-auto">
      <!-- Invoice Header -->
      <div class="mb-8 pb-8 border-b-2 border-gray-300">
        <div class="flex justify-between items-start mb-8">
          <div>
            <h1 class="text-4xl font-bold text-gray-900">INVOICE</h1>
            <p class="text-gray-600 mt-2">Work Order Service Invoice</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-600">Invoice Date: {{ formatDate(workOrder.create_date) }}</p>
            <p class="text-sm text-gray-600">Due Date: {{ calculateDueDate(workOrder.create_date) }}</p>
            <p class="text-lg font-bold text-gray-900 mt-2">Invoice #: {{ workOrder.request_number }}</p>
          </div>
        </div>

        <!-- Company & Customer Info -->
        <div class="grid grid-cols-2 gap-8">
          <div>
            <h3 class="font-bold text-gray-900 mb-2">From:</h3>
            <p class="font-semibold text-gray-900">MRO Service Center</p>
            <p class="text-gray-600">Aviation Maintenance Division</p>
            <p class="text-gray-600">Email: invoicing@mro.com</p>
          </div>
          <div>
            <h3 class="font-bold text-gray-900 mb-2">Bill To:</h3>
            <p class="font-semibold text-gray-900">Aircraft Operations</p>
            <p class="text-gray-600">Aircraft ID: AC #{{ workOrder.aircraft_id }}</p>
            <p class="text-gray-600">Work Order: {{ workOrder.request_number }}</p>
          </div>
        </div>
      </div>

      <!-- Work Order Details -->
      <div class="mb-8 bg-gray-50 p-6 rounded-lg">
        <h3 class="font-bold text-gray-900 mb-4">Work Order Details</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p class="text-sm text-gray-600">Work Order #</p>
            <p class="font-semibold text-gray-900">{{ workOrder.request_number }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Aircraft</p>
            <p class="font-semibold text-gray-900">AC #{{ workOrder.aircraft_id }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Service Type</p>
            <p class="font-semibold text-gray-900">{{ formatType(workOrder.wo_type) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Priority</p>
            <p class="font-semibold text-gray-900">{{ workOrder.priority.toUpperCase() }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">ATA Chapter</p>
            <p class="font-semibold text-gray-900">{{ workOrder.ata_chapter }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Status</p>
            <p class="font-semibold text-gray-900">{{ formatStatus(workOrder.status) }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Assigned To</p>
            <p class="font-semibold text-gray-900">{{ workOrder.assigned_to }}</p>
          </div>
          <div>
            <p class="text-sm text-gray-600">Completion Date</p>
            <p class="font-semibold text-gray-900">{{ workOrder.completion_date ? formatDate(workOrder.completion_date) : 'In Progress' }}</p>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div class="mb-8">
        <h3 class="font-bold text-gray-900 mb-2">Description of Work</h3>
        <p class="text-gray-700 bg-gray-50 p-4 rounded">{{ workOrder.description }}</p>
      </div>

      <!-- Parts & Labor Items -->
      <div class="mb-8">
        <h3 class="font-bold text-gray-900 mb-4">Invoice Items</h3>
        
        <div class="overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-gray-200">
                <th class="border border-gray-300 px-4 py-2 text-left font-semibold text-gray-900">Description</th>
                <th class="border border-gray-300 px-4 py-2 text-center font-semibold text-gray-900">Qty</th>
                <th class="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-900">Unit Price</th>
                <th class="border border-gray-300 px-4 py-2 text-right font-semibold text-gray-900">Amount</th>
              </tr>
            </thead>
            <tbody>
              <!-- Labor Item -->
              <tr class="border-b border-gray-300">
                <td class="border border-gray-300 px-4 py-3 text-gray-900">
                  <p class="font-semibold">Labor Hours</p>
                  <p class="text-sm text-gray-600">{{ workOrder.cost_breakdown.labor_hours }} hours @ ${{ workOrder.cost_breakdown.labor_rate }}/hour</p>
                </td>
                <td class="border border-gray-300 px-4 py-3 text-center text-gray-900">{{ workOrder.cost_breakdown.labor_hours }}</td>
                <td class="border border-gray-300 px-4 py-3 text-right text-gray-900">${{ workOrder.cost_breakdown.labor_rate }}</td>
                <td class="border border-gray-300 px-4 py-3 text-right font-semibold text-gray-900">${{ workOrder.cost_breakdown.labor_cost.toLocaleString() }}</td>
              </tr>

              <!-- Parts -->
              <tr v-for="(part, idx) in workOrder.parts_list" :key="`part-${idx}`" class="border-b border-gray-300">
                <td class="border border-gray-300 px-4 py-3 text-gray-900">
                  <p class="font-semibold">{{ part.product_code }} - {{ part.part_number }}</p>
                  <p class="text-sm text-gray-600">{{ part.manufacturer }} ({{ part.component_type }})</p>
                </td>
                <td class="border border-gray-300 px-4 py-3 text-center text-gray-900">{{ part.quantity }}</td>
                <td class="border border-gray-300 px-4 py-3 text-right text-gray-900">${{ part.unit_price.toLocaleString() }}</td>
                <td class="border border-gray-300 px-4 py-3 text-right font-semibold text-gray-900">${{ part.subtotal.toLocaleString() }}</td>
              </tr>

              <!-- Overhead -->
              <tr class="border-b border-gray-300 bg-gray-50">
                <td class="border border-gray-300 px-4 py-3 text-gray-900">
                  <p class="font-semibold">Overhead & Administrative</p>
                  <p class="text-sm text-gray-600">{{ workOrder.cost_breakdown.overhead_percentage }}% of Labor + Parts</p>
                </td>
                <td class="border border-gray-300 px-4 py-3 text-center text-gray-900">-</td>
                <td class="border border-gray-300 px-4 py-3 text-right text-gray-900">-</td>
                <td class="border border-gray-300 px-4 py-3 text-right font-semibold text-gray-900">${{ Math.round(workOrder.cost_breakdown.overhead_cost).toLocaleString() }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Summary -->
      <div class="flex justify-end mb-8">
        <div class="w-96">
          <div class="border-t-2 border-gray-300 pt-4">
            <div class="flex justify-between mb-3">
              <span class="text-gray-700">Subtotal (Labor + Parts):</span>
              <span class="font-semibold">${{ (workOrder.cost_breakdown.labor_cost + workOrder.cost_breakdown.parts_cost).toLocaleString() }}</span>
            </div>
            <div class="flex justify-between mb-3">
              <span class="text-gray-700">Overhead ({{ workOrder.cost_breakdown.overhead_percentage }}%):</span>
              <span class="font-semibold">${{ Math.round(workOrder.cost_breakdown.overhead_cost).toLocaleString() }}</span>
            </div>
            <div class="flex justify-between text-lg font-bold bg-gray-100 p-4 rounded mt-4">
              <span>TOTAL AMOUNT DUE:</span>
              <span class="text-green-600">${{ workOrder.cost_breakdown.total_estimated.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="text-center text-sm text-gray-600 mt-12 pt-8 border-t border-gray-300">
        <p>Thank you for your business</p>
        <p class="mt-2">For questions about this invoice, please contact invoicing@mro.com</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import workOrderData from '../assets/data/workorder_dummy_50.json'

const route = useRoute()

const workOrder = computed(() => {
  const id = parseInt(route.params.id)
  return workOrderData.find(wo => wo.id === id)
})

const formatDate = (dateString) => {
  if (!dateString) return '-'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const calculateDueDate = (dateString) => {
  const date = new Date(dateString)
  date.setDate(date.getDate() + 30) // 30 days payment term
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const formatType = (type) => {
  return type
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase())
}

const formatStatus = (status) => {
  const statuses = {
    new: 'New',
    progress: 'In Progress',
    completed: 'Completed',
    cancelled: 'Cancelled'
  }
  return statuses[status] || status
}

onMounted(() => {
  if (!workOrder.value) {
    console.warn('Work order not found')
  }
})
</script>

<style scoped>
@media print {
  body {
    background: white;
  }
  
  .no-print {
    display: none;
  }
}
</style>
