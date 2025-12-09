<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50 p-8">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Budget Management & Forecasting
            </h1>
            <p class="text-gray-600 mt-2">AeroMRO Systems - Multi-Year Budget Analysis with Advanced Forecasting</p>
          </div>
          <button
            @click="handlePrint"
            class="px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Report
          </button>
        </div>

        <!-- Navigation Tabs -->
        <div class="flex flex-wrap gap-2 mb-6">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="activeTab === tab.id 
              ? 'bg-amber-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'"
            class="px-4 py-2 rounded-lg font-medium transition-colors"
          >
            {{ tab.name }}
          </button>
        </div>
      </div>

      <!-- Main Content -->
      <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-8">
        <!-- Budget Overview Tab -->
        <BudgetReportDashboard v-if="activeTab === 'overview'" :budgetData="budgetData" />

        <!-- Detailed Analysis Tab -->
        <div v-if="activeTab === 'analysis'" class="space-y-8">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Budget Allocation by Cost Center</h2>
          
          <!-- Cost Center Filter & Selection -->
          <div class="flex gap-4 mb-6">
            <div class="flex-1">
              <label class="block text-sm font-medium text-gray-700 mb-2">Select Cost Center</label>
              <select
                v-model="selectedCostCenter"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              >
                <option value="">-- All Cost Centers --</option>
                <option v-for="cc in budgetData.cost_centers" :key="cc.code" :value="cc.code">
                  {{ cc.code }} - {{ cc.name }}
                </option>
              </select>
            </div>
          </div>

          <!-- Detailed Tables -->
          <div class="overflow-x-auto border rounded-lg">
            <table class="w-full">
              <thead>
                <tr class="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-gray-200">
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Cost Center</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Department</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Annual Budget 2025</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Avg Monthly</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Labour %</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Materials %</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="allocation in filteredBudgetData" :key="allocation.cost_center" class="hover:bg-amber-50">
                  <td class="px-4 py-3 text-sm font-semibold text-gray-900">{{ allocation.cost_center }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700">{{ allocation.name }}</td>
                  <td class="px-4 py-3 text-sm text-right font-semibold text-gray-900">${{ (allocation.annual_budget).toLocaleString() }}</td>
                  <td class="px-4 py-3 text-sm text-right text-gray-700">${{ (allocation.annual_budget / 12).toLocaleString(undefined, { maximumFractionDigits: 0 }) }}</td>
                  <td class="px-4 py-3 text-sm text-right">
                    <span class="font-semibold text-blue-600">{{ ((allocation.category_allocation.labour / allocation.annual_budget) * 100).toFixed(1) }}%</span>
                  </td>
                  <td class="px-4 py-3 text-sm text-right">
                    <span class="font-semibold text-green-600">{{ ((allocation.category_allocation.materials / allocation.annual_budget) * 100).toFixed(1) }}%</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Monthly Breakdown Chart Data -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
            <div v-if="selectedCostCenter" class="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-lg border border-amber-200">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">{{ selectedCostCenterName }} - Monthly Allocation 2025</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead>
                    <tr class="border-b-2 border-amber-300">
                      <th class="text-left py-2 text-gray-700">Month</th>
                      <th class="text-right py-2 text-gray-700">Amount</th>
                      <th class="text-right py-2 text-gray-700">% of Annual</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-amber-200">
                    <tr v-for="(amount, month) in selectedCostCenterMonths" :key="month">
                      <td class="py-2 text-gray-900 capitalize">{{ month }}</td>
                      <td class="text-right font-semibold text-gray-900">${{ amount.toLocaleString(undefined, { maximumFractionDigits: 0 }) }}</td>
                      <td class="text-right text-gray-600">{{ ((amount / selectedCostCenterTotal) * 100).toFixed(2) }}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Budget Distribution 2025</h3>
              <div class="space-y-3">
                <div v-for="cc in budgetData.cost_centers" :key="cc.code" class="flex items-center justify-between">
                  <span class="text-sm text-gray-700">{{ cc.code }} - {{ cc.name }}</span>
                  <div class="flex items-center gap-3 flex-1 ml-4">
                    <div class="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        class="h-full bg-gradient-to-r from-amber-500 to-orange-500"
                        :style="{ width: getCostCenterPercentage(cc.code) + '%' }"
                      ></div>
                    </div>
                    <span class="text-sm font-semibold text-gray-700 w-12 text-right">{{ getCostCenterPercentage(cc.code).toFixed(1) }}%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Forecasting Analysis Tab -->
        <ForecastingAnalysis v-if="activeTab === 'forecasting'" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import budgetData from '../assets/data/mro_budget_2026_advanced_forecast.json'
import BudgetReportDashboard from '../components/BudgetReportDashboard.vue'
import ForecastingAnalysis from '../components/ForecastingAnalysis.vue'

const activeTab = ref('overview')
const selectedCostCenter = ref('')

const tabs = [
  { id: 'overview', name: 'Budget Overview' },
  { id: 'analysis', name: 'Detailed Analysis' },
  { id: 'forecasting', name: 'Forecasting Models' }
]

const filteredBudgetData = computed(() => {
  if (!selectedCostCenter.value) {
    return budgetData.budget_allocation
  }
  return budgetData.budget_allocation.filter(b => b.cost_center === selectedCostCenter.value)
})

const selectedCostCenterData = computed(() => {
  return budgetData.budget_allocation.find(b => b.cost_center === selectedCostCenter.value)
})

const selectedCostCenterName = computed(() => {
  return selectedCostCenterData.value?.name || ''
})

const selectedCostCenterMonths = computed(() => {
  return selectedCostCenterData.value?.monthly_breakdown || {}
})

const selectedCostCenterTotal = computed(() => {
  return selectedCostCenterData.value?.annual_budget || 0
})

const totalAnnualBudget = computed(() => {
  return budgetData.budget_allocation.reduce((sum, cc) => sum + cc.annual_budget, 0)
})

const getCostCenterPercentage = (costCenterCode) => {
  const cc = budgetData.budget_allocation.find(b => b.cost_center === costCenterCode)
  if (!cc) return 0
  return (cc.annual_budget / totalAnnualBudget.value) * 100
}

const handlePrint = () => {
  window.print()
}
</script>

<style scoped>
@media print {
  button {
    display: none;
  }
  input, select {
    display: none;
  }
  .w-\[80vw\] {
    width: 100%;
  }
}
</style>
