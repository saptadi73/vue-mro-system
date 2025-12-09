<template>
  <div class="space-y-8">
    <div class="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border-l-4 border-indigo-600">
      <h2 class="text-3xl font-bold text-indigo-900 mb-2">{{ modelData.meta.model_name }}</h2>
      <p class="text-indigo-700 mb-1">Version {{ modelData.meta.version }}</p>
      <p class="text-gray-700 text-sm">{{ modelData.meta.description }}</p>
    </div>

    <!-- Tab Navigation -->
    <div class="flex gap-2 border-b border-gray-300 overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        :class="[
          'px-4 py-3 font-semibold whitespace-nowrap border-b-2 transition-all',
          activeTab === tab
            ? 'border-indigo-600 text-indigo-600 bg-indigo-50'
            : 'border-transparent text-gray-600 hover:text-gray-900'
        ]"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Tab 1: Time Series (ARIMA-lite) -->
    <div v-if="activeTab === 'Time Series'" class="space-y-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-600">
          <h3 class="text-lg font-bold text-blue-900 mb-4">ARIMA-lite Model Components</h3>
          <div class="space-y-4 text-sm text-gray-700">
            <div class="bg-white p-3 rounded border border-blue-200">
              <p class="font-semibold text-blue-900">Model Type</p>
              <p class="text-2xl font-bold text-blue-600 mt-1">{{ modelData.model_components.time_series.type }}</p>
              <p class="text-xs text-gray-600 mt-2">Autoregressive Integrated Moving Average</p>
            </div>
            <div class="bg-white p-3 rounded border border-blue-200">
              <p class="font-semibold text-blue-900">Seasonality Period</p>
              <p class="text-2xl font-bold text-blue-600 mt-1">{{ modelData.model_components.time_series.parameters.seasonality_period }} months</p>
              <p class="text-xs text-gray-600 mt-2">Recurring pattern captured</p>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg border border-blue-300">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Forecast Formula</h3>
          <div class="bg-blue-50 p-4 rounded font-mono text-xs text-gray-800 mb-4 overflow-auto">
            <p class="mb-2">{{ modelData.model_components.time_series.formula }}</p>
            <p class="text-xs text-gray-600">where:</p>
            <ul class="text-xs text-gray-600 ml-2 space-y-1 mt-2">
              <li>• φ₁, φ₂ = Autoregressive coefficients</li>
              <li>• θ₁ = Moving average coefficient</li>
              <li>• Trend = Linear trend slope</li>
              <li>• Season[t mod 12] = Seasonal component</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Seasonality (Fourier) -->
    <div v-if="activeTab === 'Seasonality'" class="space-y-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-600">
          <h3 class="text-lg font-bold text-purple-900 mb-4">Fourier Series Components</h3>
          <div class="space-y-4 text-sm text-gray-700">
            <div class="bg-white p-3 rounded border border-purple-200">
              <p class="font-semibold text-purple-900">Method</p>
              <p class="text-xl font-bold text-purple-600 mt-1">{{ modelData.model_components.seasonality.method }}</p>
            </div>
            <div class="bg-white p-3 rounded border border-purple-200">
              <p class="font-semibold text-purple-900">Number of Terms</p>
              <p class="text-2xl font-bold text-purple-600 mt-1">{{ modelData.model_components.seasonality.series_terms }}</p>
              <p class="text-xs text-gray-600 mt-1">Sine and Cosine pairs</p>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg border border-purple-300">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Seasonal Formula</h3>
          <div class="bg-purple-50 p-4 rounded font-mono text-xs text-gray-800 mb-4">
            <p class="mb-2">{{ modelData.model_components.seasonality.equation }}</p>
            <p class="text-xs text-gray-600 mt-2">Seasonal index for month t calculated using:</p>
            <ul class="text-xs text-gray-600 ml-2 space-y-1 mt-2">
              <li>• A_i, B_i = Fourier coefficients</li>
              <li>• i = Harmonic term (1, 2, ...)</li>
              <li>• t = Month of year (0-11)</li>
            </ul>
          </div>
          <div class="bg-gradient-to-r from-purple-100 to-pink-100 p-4 rounded">
            <p class="text-sm font-semibold text-gray-800 mb-2">Example: Base Maintenance Seasonality</p>
            <p class="text-xs text-gray-700">High in Q4 (year-end maintenance), patterns captured through 2-term Fourier decomposition.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 3: Cost Drivers -->
    <div v-if="activeTab === 'Cost Drivers'" class="space-y-6">
      <div class="bg-green-50 p-6 rounded-lg border-l-4 border-green-600">
        <h3 class="text-lg font-bold text-green-900 mb-4">Multivariate Regression Model</h3>
        <p class="text-gray-700 text-sm mb-4">
          {{ modelData.model_components.cost_drivers.driver_equation }}
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="(driver, idx) in modelData.model_components.cost_drivers.drivers_used" :key="idx" class="bg-white p-4 rounded border border-green-300">
            <p class="font-semibold text-green-900">{{ formatDriverName(driver) }}</p>
            <p class="text-xs text-gray-600 mb-2">Coefficient: a{{ idx + 1 }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg border border-green-300">
        <h3 class="text-lg font-bold text-gray-900 mb-4">2026 Example: Base Maintenance (CC 1200)</h3>
        <div class="space-y-4 text-sm">
          <div class="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded border border-green-200">
            <p class="font-semibold text-gray-900 mb-3">Driver Values & Forecast:</p>
            <div class="space-y-2 font-mono text-xs text-gray-800">
              <div v-for="(driver, idx) in modelData.model_components.cost_drivers.drivers_used" :key="idx" class="flex justify-between pl-2">
                <span>{{ formatDriverName(driver) }}: {{ getDriverValue(idx) }}</span>
              </div>
              <div class="border-t border-gray-400 pt-2 flex justify-between font-bold">
                <span>Forecast 2026 (Annual)</span>
                <span class="text-green-700">${{ exampleForecast.toLocaleString() }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 4: Scenarios -->
    <div v-if="activeTab === 'Scenarios'" class="space-y-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-lg border border-gray-300">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Scenario Parameters</h3>
          <div class="space-y-4 text-sm">
            <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded border border-blue-300">
              <p class="font-semibold text-blue-900 mb-2">Inflation Rates</p>
              <p class="text-xs text-gray-700">Low: {{ (modelData.model_components.scenario_engine.inflation.low * 100).toFixed(1) }}%</p>
              <p class="text-xs text-gray-700">Mid: {{ (modelData.model_components.scenario_engine.inflation.mid * 100).toFixed(1) }}%</p>
              <p class="text-xs text-gray-700">High: {{ (modelData.model_components.scenario_engine.inflation.high * 100).toFixed(1) }}%</p>
            </div>
            <div class="bg-gradient-to-r from-green-50 to-green-100 p-3 rounded border border-green-300">
              <p class="font-semibold text-green-900 mb-2">Efficiency Gains</p>
              <p class="text-xs text-gray-700">Low: {{ (modelData.model_components.scenario_engine.efficiency_gain.low * 100).toFixed(1) }}%</p>
              <p class="text-xs text-gray-700">Mid: {{ (modelData.model_components.scenario_engine.efficiency_gain.mid * 100).toFixed(1) }}%</p>
              <p class="text-xs text-gray-700">High: {{ (modelData.model_components.scenario_engine.efficiency_gain.high * 100).toFixed(1) }}%</p>
            </div>
            <div class="bg-gradient-to-r from-orange-50 to-orange-100 p-3 rounded border border-orange-300">
              <p class="font-semibold text-orange-900 mb-2">Risk Factor</p>
              <p class="text-2xl font-bold text-orange-600">{{ (modelData.model_components.scenario_engine.risk_factor * 100).toFixed(1) }}%</p>
            </div>
          </div>
        </div>

        <div class="bg-white p-6 rounded-lg border border-gray-300">
          <h3 class="text-lg font-bold text-gray-900 mb-4">Scenario Formulas</h3>
          <div class="space-y-3 text-xs">
            <div class="bg-green-50 p-3 rounded border border-green-200">
              <p class="font-semibold text-green-900">Best Case</p>
              <p class="font-mono text-gray-700 mt-1">{{ modelData.model_components.scenario_engine.scenario_equations.best_case }}</p>
            </div>
            <div class="bg-blue-50 p-3 rounded border border-blue-200">
              <p class="font-semibold text-blue-900">Likely Case</p>
              <p class="font-mono text-gray-700 mt-1">{{ modelData.model_components.scenario_engine.scenario_equations.likely_case }}</p>
            </div>
            <div class="bg-red-50 p-3 rounded border border-red-200">
              <p class="font-semibold text-red-900">Worst Case</p>
              <p class="font-mono text-gray-700 mt-1">{{ modelData.model_components.scenario_engine.scenario_equations.worst_case }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-l-4 border-orange-600">
        <h3 class="text-lg font-bold text-orange-900 mb-4">Scenario Examples for Base Maintenance 2026</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div class="bg-white p-4 rounded border-2 border-green-300">
            <p class="font-semibold text-green-900">Best Case</p>
            <p class="text-2xl font-bold text-green-600 mt-2">${{ bestCaseTotal.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">Low inflation, high efficiency</p>
          </div>
          <div class="bg-white p-4 rounded border-2 border-blue-300">
            <p class="font-semibold text-blue-900">Likely Case</p>
            <p class="text-2xl font-bold text-blue-600 mt-2">${{ likelyCaseTotal.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">Mid-range parameters</p>
          </div>
          <div class="bg-white p-4 rounded border-2 border-red-300">
            <p class="font-semibold text-red-900">Worst Case</p>
            <p class="text-2xl font-bold text-red-600 mt-2">${{ worstCaseTotal.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">High inflation, low efficiency + risk</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 5: Monte Carlo -->
    <div v-if="activeTab === 'Monte Carlo'" class="space-y-6">
      <div class="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-600">
        <h3 class="text-lg font-bold text-orange-900 mb-4">Monte Carlo Simulation Configuration</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white p-4 rounded border border-orange-200">
            <p class="text-gray-600 text-xs font-semibold">Number of Simulations</p>
            <p class="text-3xl font-bold text-orange-600 mt-2">{{ modelData.model_components.monte_carlo.samples.toLocaleString() }}</p>
          </div>
          <div class="bg-white p-4 rounded border border-orange-200">
            <p class="text-gray-600 text-xs font-semibold">Distribution Type</p>
            <p class="text-2xl font-bold text-orange-600 mt-2">{{ modelData.model_components.monte_carlo.distribution }}</p>
            <p class="text-xs text-gray-500 mt-1">with variance from drivers</p>
          </div>
          <div class="bg-white p-4 rounded border border-orange-200">
            <p class="text-gray-600 text-xs font-semibold">Percentile Outputs</p>
            <p class="text-2xl font-bold text-orange-600 mt-2">{{ modelData.model_components.monte_carlo.output.join(', ') }}</p>
            <p class="text-xs text-gray-500 mt-1">Risk-adjusted ranges</p>
          </div>
        </div>
      </div>

      <div class="bg-white p-6 rounded-lg border border-orange-300">
        <h3 class="text-lg font-bold text-gray-900 mb-4">Monte Carlo Results: Base Maintenance (CC 1200) - 2026</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div class="bg-gradient-to-br from-red-50 to-orange-50 p-6 rounded-lg border border-red-300">
            <p class="text-sm text-gray-600 font-medium mb-2">Pessimistic (p10)</p>
            <p class="text-3xl font-bold text-red-600">${{ monteCarloData.p10.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">10% chance of lower costs</p>
          </div>
          <div class="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-lg border border-blue-300">
            <p class="text-sm text-gray-600 font-medium mb-2">Expected (p50 Median)</p>
            <p class="text-3xl font-bold text-blue-600">${{ monteCarloData.p50.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">Most likely outcome</p>
          </div>
          <div class="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-300">
            <p class="text-sm text-gray-600 font-medium mb-2">Optimistic (p90)</p>
            <p class="text-3xl font-bold text-green-600">${{ monteCarloData.p90.toLocaleString() }}</p>
            <p class="text-xs text-gray-600 mt-2">10% chance of higher costs</p>
          </div>
        </div>

        <div class="bg-gradient-to-r from-orange-100 to-amber-100 p-4 rounded border border-orange-300">
          <p class="text-sm font-semibold text-gray-900 mb-3">Simulation Interpretation</p>
          <p class="text-sm text-gray-700">
            With {{ modelData.model_components.monte_carlo.samples.toLocaleString() }} Monte Carlo simulations, the forecasted 2026 cost for Base Maintenance has an 80% confidence interval 
            between <strong>${{ monteCarloData.p10.toLocaleString() }}</strong> and 
            <strong>${{ monteCarloData.p90.toLocaleString() }}</strong>, 
            with an expected value (p50) of <strong>${{ monteCarloData.p50.toLocaleString() }}</strong>.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import modelData from '../assets/data/forecasting_engine_model.json'

const tabs = ['Time Series', 'Seasonality', 'Cost Drivers', 'Scenarios', 'Monte Carlo']
const activeTab = ref('Time Series')

const exampleData = modelData.example_cost_center_forecast

const exampleForecast = computed(() => {
  const values = Object.values(exampleData.base_forecast_2026)
  return values.reduce((sum, val) => sum + val, 0)
})

const bestCaseTotal = computed(() => {
  const values = Object.values(exampleData.scenario_forecast.best_case)
  return values.reduce((sum, val) => sum + val, 0)
})

const likelyCaseTotal = computed(() => {
  const values = Object.values(exampleData.scenario_forecast.likely_case)
  return values.reduce((sum, val) => sum + val, 0)
})

const worstCaseTotal = computed(() => {
  const values = Object.values(exampleData.scenario_forecast.worst_case)
  return values.reduce((sum, val) => sum + val, 0)
})

const monteCarloData = computed(() => exampleData.monte_carlo_summary)

const formatDriverName = (driver) => {
  return driver
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

const getDriverValue = (idx) => {
  const drivers = Object.entries(exampleData.inputs.drivers).map(([k, v]) => v)
  return drivers[idx] || 'N/A'
}
</script>

<style scoped>
table {
  border-collapse: collapse;
}
</style>