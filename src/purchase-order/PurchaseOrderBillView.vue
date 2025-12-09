<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 py-10">
    <div class="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl border border-emerald-100 overflow-hidden">
      <!-- Header -->
      <div class="px-8 pt-8 pb-6 flex flex-wrap justify-between items-start gap-4 border-b border-gray-100">
        <div>
          <p class="text-sm uppercase tracking-[0.25em] text-emerald-600 font-semibold">Vendor Bill</p>
          <h1 class="text-3xl font-bold text-gray-900 mt-1">{{ po?.po_number || 'PO' }}</h1>
          <p class="text-gray-600 mt-1">Billing for purchase order components</p>
        </div>
        <div class="text-right space-y-1">
          <p class="text-xs text-gray-500">Billing Date</p>
          <p class="text-base font-semibold text-gray-900">{{ formatDate(today) }}</p>
          <p class="text-xs text-gray-500 mt-2">Required Date</p>
          <p class="text-base font-semibold text-emerald-700">{{ formatDate(po?.required_date) }}</p>
        </div>
      </div>

      <!-- Addresses -->
      <div class="px-8 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 border-b border-gray-100">
        <div>
          <p class="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">From</p>
          <p class="text-lg font-bold text-gray-900">MRO Supply Center</p>
          <p class="text-sm text-gray-600">Aviation Parts & Services</p>
          <p class="text-sm text-gray-600 mt-1">Building 42, Doha Aviation District</p>
          <p class="text-sm text-gray-600">support@mro-system.com</p>
        </div>
        <div>
          <p class="text-xs uppercase tracking-wide text-gray-500 font-semibold mb-2">Bill To</p>
          <p class="text-lg font-bold text-gray-900">{{ po?.vendor_name || '-' }}</p>
          <p class="text-sm text-gray-600">{{ po?.shipping_address || 'Shipping address not provided' }}</p>
          <p class="text-sm text-gray-600 mt-1">Payment Terms: {{ formatPayment(po?.payment_terms) }}</p>
        </div>
      </div>

      <!-- PO Meta -->
      <div class="px-8 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-b border-gray-100 bg-emerald-50/60">
        <div>
          <p class="text-xs text-gray-500">PO Number</p>
          <p class="font-semibold text-gray-900">{{ po?.po_number }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-500">PO Date</p>
          <p class="font-semibold text-gray-900">{{ formatDate(po?.po_date) }}</p>
        </div>
        <div>
          <p class="text-xs text-gray-500">Status</p>
          <span class="inline-flex px-2 py-1 rounded-full text-xs font-semibold" :class="statusClass(po?.status)">{{ statusLabel(po?.status) }}</span>
        </div>
        <div>
          <p class="text-xs text-gray-500">Payment Terms</p>
          <p class="font-semibold text-gray-900">{{ formatPayment(po?.payment_terms) }}</p>
        </div>
      </div>

      <!-- Items Table -->
      <div class="px-8 py-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Line Items</h3>
        <div class="overflow-x-auto border border-gray-200 rounded-xl">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Product Code</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Part Number</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase">Qty</th>
                <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Unit Price</th>
                <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Subtotal</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-100">
              <tr v-for="(item, idx) in po?.line_items || []" :key="idx" class="hover:bg-emerald-50/50">
                <td class="px-4 py-3 text-sm font-medium text-gray-900">{{ item.component_code }}</td>
                <td class="px-4 py-3 text-sm text-gray-700">{{ item.part_number }}</td>
                <td class="px-4 py-3 text-sm text-center text-gray-900">{{ item.quantity }}</td>
                <td class="px-4 py-3 text-sm text-right text-gray-900">${{ item.unit_price.toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</td>
                <td class="px-4 py-3 text-sm text-right font-semibold text-emerald-700">${{ (item.unit_price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Totals -->
      <div class="px-8 pb-8 flex flex-col md:flex-row md:items-end md:justify-end gap-4">
        <div class="w-full md:w-80 bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
          <div class="flex justify-between text-sm text-gray-700">
            <span>Subtotal</span>
            <span class="font-semibold text-gray-900">${{ po?.subtotal?.toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</span>
          </div>
          <div class="flex justify-between text-sm text-gray-700">
            <span>Tax ({{ po?.tax_percentage }}%)</span>
            <span class="font-semibold text-gray-900">${{ po?.tax_amount?.toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</span>
          </div>
          <div class="flex justify-between text-base font-bold text-emerald-700 border-t border-gray-200 pt-3">
            <span>Total Amount</span>
            <span>${{ po?.total_amount?.toLocaleString('en-US', { minimumFractionDigits: 0 }) }}</span>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="px-8 pb-8 flex flex-wrap justify-between items-center gap-3">
        <div class="text-sm text-gray-600">Thank you for your business. For billing inquiries contact billing@mro-system.com</div>
        <div class="flex gap-2">
          <button @click="goBack" class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition">Back</button>
          <button @click="printPage" class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition">Print</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import purchaseOrderData from '../assets/data/purchase_order_dummy_10.json'

const route = useRoute()
const router = useRouter()
const today = new Date().toISOString()

const po = computed(() => {
  const id = parseInt(route.params.id)
  return purchaseOrderData.find(p => p.id === id)
})

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}

const formatPayment = (term) => {
  const map = {
    net_30: 'Net 30',
    net_60: 'Net 60',
    net_90: 'Net 90',
    cod: 'Cash on Delivery',
    advance: 'Advance Payment'
  }
  return map[term] || term || '-'
}

const statusLabel = (status) => {
  const map = {
    pending: 'Pending',
    confirmed: 'Confirmed',
    in_progress: 'In Progress',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
  }
  return map[status] || status || '-'
}

const statusClass = (status) => {
  const map = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-purple-100 text-purple-800',
    delivered: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  }
  return map[status] || 'bg-gray-100 text-gray-800'
}

const goBack = () => {
  router.push('/purchase-order/list')
}

const printPage = () => {
  window.print()
}
</script>

<style scoped>
@media print {
  body {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  button {
    display: none;
  }
  .bg-gradient-to-br {
    background: white !important;
  }
}
</style>
