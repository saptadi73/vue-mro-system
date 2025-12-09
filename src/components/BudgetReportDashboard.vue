<template>
  <div class="space-y-8">
    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
        <p class="text-sm text-gray-600 font-medium">Total Annual Budget 2025</p>
        <p class="text-3xl font-bold text-blue-600 mt-2">${{ totalBudget.toLocaleString() }}</p>
        <p class="text-xs text-gray-500 mt-2">{{ budgetData.cost_centers.length }} cost centers</p>
      </div>

      <div class="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
        <p class="text-sm text-gray-600 font-medium">Average Monthly Budget</p>
        <p class="text-3xl font-bold text-green-600 mt-2">${{ avgMonthlyBudget.toLocaleString() }}</p>
        <p class="text-xs text-gray-500 mt-2">Across all operations</p>
      </div>

      <div class="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border border-amber-200">
        <p class="text-sm text-gray-600 font-medium">Largest Cost Center</p>
        <p class="text-3xl font-bold text-amber-600 mt-2">${{ largestCostCenter.amount.toLocaleString() }}</p>
        <p class="text-xs text-gray-500 mt-2">{{ largestCostCenter.name }}</p>
      </div>

      <div class="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
        <p class="text-sm text-gray-600 font-medium">Combined Labour Cost</p>
        <p class="text-3xl font-bold text-purple-600 mt-2">${{ totalLabourCost.toLocaleString() }}</p>
        <p class="text-xs text-gray-500 mt-2">{{ labourPercentage.toFixed(1) }}% of total</p>
      </div>
    </div>

    <!-- Department Breakdown -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border border-slate-200">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Budget by Department</h3>
        <div class="space-y-3">
          <div v-for="dept in departmentBudgets" :key="dept.name" class="flex items-center justify-between">
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-900">{{ dept.name }}</p>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                  :style="{ width: getDepartmentPercentage(dept.name) + '%' }"
                ></div>
              </div>
            </div>
            <div class="ml-4 text-right">
              <p class="text-sm font-semibold text-gray-900">${{ dept.total.toLocaleString() }}</p>
              <p class="text-xs text-gray-500">{{ getDepartmentPercentage(dept.name).toFixed(1) }}%</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border border-slate-200">
        <h3 class="text-lg font-semibold text-gray-900 mb-4">Budget Category Distribution</h3>
        <div class="space-y-3">
          <div v-for="(total, category) in categoryTotals" :key="category" class="flex items-center justify-between">
            <div class="flex-1">
              <p class="text-sm font-medium text-gray-900 capitalize">{{ category }}</p>
              <div class="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                  class="h-full rounded-full"
                  :class="getCategoryColor(category)"
                  :style="{ width: getCategoryPercentage(category) + '%' }"
                ></div>
              </div>
            </div>
            <div class="ml-4 text-right">
              <p class="text-sm font-semibold text-gray-900">${{ total.toLocaleString() }}</p>
              <p class="text-xs text-gray-500">{{ getCategoryPercentage(category).toFixed(1) }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Cost Center Ranking -->
    <div class="bg-white p-6 rounded-lg border border-gray-200">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Cost Center Rankings</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="bg-gradient-to-r from-amber-50 to-orange-50 border-b-2 border-gray-200">
              <th class="px-4 py-3 text-left font-semibold text-gray-700">Rank</th>
              <th class="px-4 py-3 text-left font-semibold text-gray-700">Cost Center</th>
              <th class="px-4 py-3 text-left font-semibold text-gray-700">Department</th>
              <th class="px-4 py-3 text-right font-semibold text-gray-700">2025 Budget</th>
              <th class="px-4 py-3 text-right font-semibold text-gray-700">% of Total</th>
              <th class="px-4 py-3 text-left font-semibold text-gray-700">Labour</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="(cc, idx) in rankedCostCenters" :key="cc.cost_center" class="hover:bg-amber-50">
              <td class="px-4 py-3">
                <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-700 font-semibold text-xs">
                  {{ idx + 1 }}
                </span>
              </td>
              <td class="px-4 py-3 font-semibold text-gray-900">{{ cc.cost_center }}</td>
              <td class="px-4 py-3 text-gray-700">{{ getCostCenterDept(cc.cost_center) }}</td>
              <td class="px-4 py-3 text-right font-semibold text-gray-900">${{ cc.annual_budget.toLocaleString() }}</td>
              <td class="px-4 py-3 text-right">
                <span class="inline-block bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs font-semibold">
                  {{ ((cc.annual_budget / totalBudget) * 100).toFixed(1) }}%
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="text-blue-600 font-semibold">{{ ((cc.category_allocation.labour / cc.annual_budget) * 100).toFixed(0) }}%</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Monthly Trend Analysis -->
    <div class="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-lg border border-indigo-200">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">2025 Monthly Budget Trend</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b-2 border-indigo-300">
              <th class="text-left py-2 text-gray-700 font-semibold">Month</th>
              <th v-for="cc in budgetData.budget_allocation" :key="cc.cost_center" class="text-right px-2 py-2 text-gray-700 font-semibold text-xs">
                {{ cc.cost_center }}
              </th>
              <th class="text-right py-2 text-gray-700 font-semibold">Total</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-indigo-200">
            <tr v-for="month in months" :key="month" class="hover:bg-indigo-100">
              <td class="py-2 text-gray-900 capitalize font-medium">{{ month }}</td>
              <td v-for="cc in budgetData.budget_allocation" :key="cc.cost_center" class="text-right px-2 py-2 text-gray-600 text-xs">
                ${{ cc.monthly_breakdown[month].toLocaleString(undefined, { maximumFractionDigits: 0 }) }}
              </td>
              <td class="text-right py-2 font-semibold text-indigo-700">
                ${{ getMonthlyTotal(month).toLocaleString(undefined, { maximumFractionDigits: 0 }) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  budgetData: {
    type: Object,
    required: true
  }
})

const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']

const totalBudget = computed(() => {
  return props.budgetData.budget_allocation.reduce((sum, cc) => sum + cc.annual_budget, 0)
})

const avgMonthlyBudget = computed(() => {
  return totalBudget.value / 12
})

const largestCostCenter = computed(() => {
  const sorted = [...props.budgetData.budget_allocation].sort((a, b) => b.annual_budget - a.annual_budget)
  return {
    name: sorted[0].name,
    amount: sorted[0].annual_budget
  }
})

const totalLabourCost = computed(() => {
  return props.budgetData.budget_allocation.reduce((sum, cc) => sum + cc.category_allocation.labour, 0)
})

const labourPercentage = computed(() => {
  return (totalLabourCost.value / totalBudget.value) * 100
})

const departmentBudgets = computed(() => {
  const deptMap = {}
  props.budgetData.budget_allocation.forEach(cc => {
    if (!deptMap[cc.cost_center.substring(0, 4)]) {
      deptMap[cc.cost_center.substring(0, 4)] = { name: '', total: 0, ccs: [] }
    }
  })

  const departments = {}
  props.budgetData.budget_allocation.forEach(cc => {
    const dept = props.budgetData.cost_centers.find(d => d.code === cc.cost_center)?.department
    if (!departments[dept]) {
      departments[dept] = 0
    }
    departments[dept] += cc.annual_budget
  })

  return Object.entries(departments).map(([name, total]) => ({ name, total })).sort((a, b) => b.total - a.total)
})

const categoryTotals = computed(() => {
  const totals = { labour: 0, materials: 0, tools: 0, facility: 0, misc: 0 }
  props.budgetData.budget_allocation.forEach(cc => {
    Object.keys(totals).forEach(cat => {
      totals[cat] += cc.category_allocation[cat]
    })
  })
  return totals
})

const rankedCostCenters = computed(() => {
  return [...props.budgetData.budget_allocation].sort((a, b) => b.annual_budget - a.annual_budget)
})

const getDepartmentPercentage = (deptName) => {
  const dept = departmentBudgets.value.find(d => d.name === deptName)
  if (!dept) return 0
  return (dept.total / totalBudget.value) * 100
}

const getCategoryPercentage = (category) => {
  return (categoryTotals.value[category] / totalBudget.value) * 100
}

const getCategoryColor = (category) => {
  const colors = {
    labour: 'bg-gradient-to-r from-blue-500 to-blue-600',
    materials: 'bg-gradient-to-r from-green-500 to-green-600',
    tools: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
    facility: 'bg-gradient-to-r from-purple-500 to-purple-600',
    misc: 'bg-gradient-to-r from-gray-500 to-gray-600'
  }
  return colors[category] || 'bg-gray-400'
}

const getCostCenterDept = (ccCode) => {
  return props.budgetData.cost_centers.find(cc => cc.code === ccCode)?.department || ''
}

const getMonthlyTotal = (month) => {
  return props.budgetData.budget_allocation.reduce((sum, cc) => sum + cc.monthly_breakdown[month], 0)
}
</script>

<style scoped>
table {
  border-collapse: collapse;
}
</style>
