<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-8">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Expense Transactions
            </h1>
            <p class="text-gray-600 mt-2">Manage and track all expense transactions</p>
          </div>
          <router-link 
            to="/expense/new"
            class="px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clip-rule="evenodd" />
            </svg>
            New Expense
          </router-link>
        </div>

        <!-- Statistics Cards -->
        <div class="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div class="bg-white rounded-lg shadow p-6 border-l-4 border-orange-500">
            <p class="text-gray-600 text-sm font-medium">Total Expenses</p>
            <p class="text-3xl font-bold text-gray-900 mt-2">{{ filteredExpenses.length }}</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <p class="text-gray-600 text-sm font-medium">Approved</p>
            <p class="text-3xl font-bold text-green-600 mt-2">{{ statistics.approved }}</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-500">
            <p class="text-gray-600 text-sm font-medium">Pending</p>
            <p class="text-3xl font-bold text-yellow-600 mt-2">{{ statistics.pending }}</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6 border-l-4 border-red-500">
            <p class="text-gray-600 text-sm font-medium">Rejected</p>
            <p class="text-3xl font-bold text-red-600 mt-2">{{ statistics.rejected }}</p>
          </div>
          <div class="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <p class="text-gray-600 text-sm font-medium">Total Amount</p>
            <p class="text-2xl font-bold text-purple-600 mt-2">${{ formatCurrency(statistics.total_amount) }}</p>
          </div>
        </div>

        <!-- Search and Filter -->
        <div class="bg-white rounded-lg shadow p-6 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Reference, description..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                v-model="statusFilter"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">All Status</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Expense Type</label>
              <select
                v-model="typeFilter"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                <option v-for="type in expenseTypes" :key="type" :value="type">{{ formatExpenseType(type) }}</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Items per page</label>
              <select
                v-model.number="itemsPerPage"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option :value="10">10 items</option>
                <option :value="25">25 items</option>
                <option :value="50">50 items</option>
                <option :value="100">100 items</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <div v-if="paginatedExpenses.length > 0" class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Reference</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Type</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Description</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Cost Center</th>
                <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Amount</th>
                <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                <th class="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="expense in paginatedExpenses" :key="expense.id" class="hover:bg-orange-50 transition">
                <td class="px-4 py-3 whitespace-nowrap">
                  <span class="text-sm font-semibold text-orange-600">{{ expense.reference_no }}</span>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <span class="text-sm text-gray-600">{{ formatDate(expense.transaction_date) }}</span>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <span class="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">{{ formatExpenseType(expense.expense_type) }}</span>
                </td>
                <td class="px-4 py-3">
                  <div class="text-sm text-gray-900 max-w-xs truncate">{{ expense.description }}</div>
                  <div class="text-xs text-gray-500">Qty: {{ expense.quantity }} × ${{ expense.unit_price.toLocaleString() }}</div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <div class="text-sm text-gray-900">{{ expense.cost_center }}</div>
                  <div class="text-xs text-gray-500">{{ expense.responsible_person }}</div>
                </td>
                <td class="px-4 py-3 whitespace-nowrap text-right">
                  <span class="text-sm font-semibold text-gray-900">${{ expense.total_amount.toLocaleString() }}</span>
                </td>
                <td class="px-4 py-3 whitespace-nowrap">
                  <span :class="getStatusBadgeClass(expense.approval_status)" class="px-3 py-1 rounded-full text-xs font-semibold">
                    {{ getStatusLabel(expense.approval_status) }}
                  </span>
                </td>
                <td class="px-4 py-3 whitespace-nowrap text-center">
                  <div class="flex items-center justify-center gap-2">
                    <button
                      @click="handleViewDetail(expense)"
                      class="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="View Details"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <router-link
                      :to="`/expense/edit/${expense.id}`"
                      class="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </router-link>
                    <button
                      @click="handleDelete(expense)"
                      class="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="px-6 py-12 text-center">
          <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
          </svg>
          <p class="mt-4 text-gray-600 text-lg">No expenses found</p>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="mt-8 flex items-center justify-between">
        <div class="text-sm text-gray-600">
          Showing {{ startIndex + 1 }} to {{ endIndex }} of {{ filteredExpenses.length }} results
        </div>
        <div class="flex items-center gap-2">
          <button
            @click="currentPage = Math.max(1, currentPage - 1)"
            :disabled="currentPage === 1"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Previous
          </button>
          
          <div class="flex items-center gap-1">
            <button
              v-for="page in pageNumbers"
              :key="page"
              @click="currentPage = page"
              :class="page === currentPage ? 'bg-orange-500 text-white' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'"
              class="px-3 py-2 rounded-lg transition"
            >
              {{ page }}
            </button>
          </div>

          <button
            @click="currentPage = Math.min(totalPages, currentPage + 1)"
            :disabled="currentPage === totalPages"
            class="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>

    <!-- Detail Modal -->
    <div v-if="showDetailModal" class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" @click="closeDetailModal">
      <div class="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="sticky top-0 bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-4 rounded-t-xl">
          <div class="flex justify-between items-center">
            <h2 class="text-xl font-bold">Expense Details</h2>
            <button @click="closeDetailModal" class="text-white hover:text-gray-200">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div class="p-6 space-y-4" v-if="selectedExpense">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <p class="text-xs text-gray-500 uppercase">Reference No</p>
              <p class="font-semibold text-gray-900">{{ selectedExpense.reference_no }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Transaction Date</p>
              <p class="font-semibold text-gray-900">{{ formatDate(selectedExpense.transaction_date) }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Expense Type</p>
              <p class="font-semibold text-gray-900">{{ formatExpenseType(selectedExpense.expense_type) }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Status</p>
              <span :class="getStatusBadgeClass(selectedExpense.approval_status)" class="px-3 py-1 rounded-full text-xs font-semibold inline-block">
                {{ getStatusLabel(selectedExpense.approval_status) }}
              </span>
            </div>
            <div class="col-span-2">
              <p class="text-xs text-gray-500 uppercase">Description</p>
              <p class="text-gray-900">{{ selectedExpense.description }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Quantity</p>
              <p class="font-semibold text-gray-900">{{ selectedExpense.quantity }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Unit Price</p>
              <p class="font-semibold text-gray-900">${{ selectedExpense.unit_price.toLocaleString() }}</p>
            </div>
            <div class="col-span-2">
              <p class="text-xs text-gray-500 uppercase">Total Amount</p>
              <p class="text-2xl font-bold text-orange-600">${{ selectedExpense.total_amount.toLocaleString() }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Cost Center</p>
              <p class="font-semibold text-gray-900">{{ selectedExpense.cost_center }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Responsible Person</p>
              <p class="font-semibold text-gray-900">{{ selectedExpense.responsible_person }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Payment Method</p>
              <p class="font-semibold text-gray-900">{{ formatPaymentMethod(selectedExpense.payment_method) }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 uppercase">Currency</p>
              <p class="font-semibold text-gray-900">{{ selectedExpense.currency }}</p>
            </div>
          </div>
        </div>

        <div class="sticky bottom-0 bg-gray-50 px-6 py-4 rounded-b-xl border-t border-gray-200 flex justify-end gap-3">
          <button
            @click="closeDetailModal"
            class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Close
          </button>
          <router-link
            :to="`/expense/edit/${selectedExpense.id}`"
            class="px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Edit Expense
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import expenseData from '../assets/data/expense_transactions_100.json'

const router = useRouter()

// Data
const expenses = ref(expenseData)
const searchQuery = ref('')
const statusFilter = ref('')
const typeFilter = ref('')
const itemsPerPage = ref(10)
const currentPage = ref(1)
const showDetailModal = ref(false)
const selectedExpense = ref(null)

// Get unique expense types
const expenseTypes = computed(() => {
  const types = [...new Set(expenses.value.map(e => e.expense_type))]
  return types.sort()
})

// Filtered expenses
const filteredExpenses = computed(() => {
  return expenses.value.filter(expense => {
    const matchSearch = 
      expense.reference_no.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      expense.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      expense.cost_center.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    const matchStatus = statusFilter.value === '' || expense.approval_status === statusFilter.value
    const matchType = typeFilter.value === '' || expense.expense_type === typeFilter.value
    
    return matchSearch && matchStatus && matchType
  })
})

// Paginated expenses
const paginatedExpenses = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value
  const end = start + itemsPerPage.value
  return filteredExpenses.value.slice(start, end)
})

const totalPages = computed(() => Math.ceil(filteredExpenses.value.length / itemsPerPage.value))

const pageNumbers = computed(() => {
  const pages = []
  const maxPages = 5
  const half = Math.floor(maxPages / 2)
  
  let start = Math.max(1, currentPage.value - half)
  let end = Math.min(totalPages.value, start + maxPages - 1)
  
  if (end - start < maxPages - 1) {
    start = Math.max(1, end - maxPages + 1)
  }
  
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage.value)
const endIndex = computed(() => Math.min(startIndex.value + itemsPerPage.value, filteredExpenses.value.length))

// Statistics
const statistics = computed(() => {
  const stats = {
    approved: 0,
    pending: 0,
    rejected: 0,
    total_amount: 0
  }
  
  filteredExpenses.value.forEach(expense => {
    stats[expense.approval_status] = (stats[expense.approval_status] || 0) + 1
    stats.total_amount += expense.total_amount
  })
  
  return stats
})

// Helper functions
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'short', day: 'numeric' }
  return new Date(dateString).toLocaleDateString('en-US', options)
}

const formatCurrency = (amount) => {
  return amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

const formatExpenseType = (type) => {
  return type.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

const formatPaymentMethod = (method) => {
  return method.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
}

const getStatusLabel = (status) => {
  const labels = {
    approved: 'Approved',
    pending: 'Pending',
    rejected: 'Rejected'
  }
  return labels[status] || status
}

const getStatusBadgeClass = (status) => {
  const classes = {
    approved: 'bg-green-100 text-green-800',
    pending: 'bg-yellow-100 text-yellow-800',
    rejected: 'bg-red-100 text-red-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const handleViewDetail = (expense) => {
  selectedExpense.value = expense
  showDetailModal.value = true
}

const closeDetailModal = () => {
  showDetailModal.value = false
  selectedExpense.value = null
}

const handleDelete = (expense) => {
  if (confirm(`Are you sure you want to delete expense ${expense.reference_no}?`)) {
    const index = expenses.value.findIndex(e => e.id === expense.id)
    if (index > -1) {
      expenses.value.splice(index, 1)
      alert('Expense deleted successfully!')
    }
  }
}

// Reset to first page when filters change
watch([searchQuery, statusFilter, typeFilter], () => {
  currentPage.value = 1
})
</script>
