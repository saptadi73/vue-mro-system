<template>
  <div class="w-[80vw] min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex justify-between items-center mb-6">
          <div>
            <h1 class="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Financial Reports
            </h1>
            <p class="text-gray-600 mt-2">{{ reportData.meta.company }} - {{ reportData.meta.period }}</p>
          </div>
          <button
            @click="handlePrint"
            class="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Report
          </button>
        </div>

        <!-- Report Navigation Tabs -->
        <div class="flex flex-wrap gap-2 mb-6">
          <button
            v-for="report in reportTypes"
            :key="report.id"
            @click="activeReport = report.id"
            :class="activeReport === report.id 
              ? 'bg-blue-600 text-white' 
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'"
            class="px-4 py-2 rounded-lg font-medium transition-colors"
          >
            {{ report.name }}
          </button>
        </div>
      </div>

      <!-- Reports Container -->
      <div class="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        <!-- Profit & Loss Report -->
        <div v-if="activeReport === 'pl'" class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Profit & Loss Statement</h2>
          
          <!-- Revenue Section -->
          <div class="border-b-2 border-gray-200 pb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 text-green-700">REVENUE</h3>
            <div class="space-y-2 ml-4 mb-4">
              <div v-for="(value, key) in getRevenueItems()" :key="key" class="flex justify-between">
                <span class="text-gray-700">{{ formatLabel(key) }}</span>
                <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
              </div>
            </div>
            <div class="flex justify-between bg-green-50 px-4 py-2 rounded-lg">
              <span class="font-bold text-gray-900">Total Revenue</span>
              <span class="font-bold text-green-700">${{ reportData.profit_and_loss.revenue.total_revenue.toLocaleString() }}</span>
            </div>
          </div>

          <!-- COGS Section -->
          <div class="border-b-2 border-gray-200 pb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 text-red-700">COST OF GOODS SOLD</h3>
            <div class="space-y-2 ml-4 mb-4">
              <div v-for="(value, key) in getCogsItems()" :key="key" class="flex justify-between">
                <span class="text-gray-700">{{ formatLabel(key) }}</span>
                <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
              </div>
            </div>
            <div class="flex justify-between bg-red-50 px-4 py-2 rounded-lg">
              <span class="font-bold text-gray-900">Total COGS</span>
              <span class="font-bold text-red-700">${{ reportData.profit_and_loss.cogs.total_cogs.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Gross Profit -->
          <div class="border-b-2 border-gray-200 pb-6">
            <div class="flex justify-between bg-blue-50 px-4 py-3 rounded-lg">
              <span class="font-bold text-lg text-gray-900">Gross Profit</span>
              <span class="font-bold text-lg text-blue-700">${{ reportData.profit_and_loss.gross_profit.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Operating Expenses -->
          <div class="border-b-2 border-gray-200 pb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4 text-orange-700">OPERATING EXPENSES</h3>
            <div class="space-y-2 ml-4 mb-4">
              <div v-for="(value, key) in getOpexItems()" :key="key" class="flex justify-between">
                <span class="text-gray-700">{{ formatLabel(key) }}</span>
                <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
              </div>
            </div>
            <div class="flex justify-between bg-orange-50 px-4 py-2 rounded-lg">
              <span class="font-bold text-gray-900">Total OpEx</span>
              <span class="font-bold text-orange-700">${{ reportData.profit_and_loss.operating_expenses.total_opex.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Operating Income -->
          <div class="border-b-2 border-gray-200 pb-6">
            <div class="flex justify-between bg-purple-50 px-4 py-3 rounded-lg">
              <span class="font-bold text-lg text-gray-900">Operating Income</span>
              <span class="font-bold text-lg text-purple-700">${{ reportData.profit_and_loss.operating_income.toLocaleString() }}</span>
            </div>
          </div>

          <!-- Other Income/Expense -->
          <div class="border-b-2 border-gray-200 pb-6 space-y-3">
            <div class="flex justify-between">
              <span class="text-gray-700">Other Income</span>
              <span class="font-semibold text-gray-900">${{ reportData.profit_and_loss.other_income.total.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-700">Finance Cost</span>
              <span class="font-semibold text-red-600">({{ reportData.profit_and_loss.finance_cost.total.toLocaleString() }})</span>
            </div>
          </div>

          <!-- Bottom Line -->
          <div class="space-y-3">
            <div class="flex justify-between">
              <span class="text-gray-700">Net Income Before Tax</span>
              <span class="font-semibold text-gray-900">${{ reportData.profit_and_loss.net_income_before_tax.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between">
              <span class="text-gray-700">Tax Expense</span>
              <span class="font-semibold text-gray-900">${{ reportData.profit_and_loss.tax_expense.toLocaleString() }}</span>
            </div>
            <div class="flex justify-between bg-gradient-to-r from-green-50 to-emerald-50 px-4 py-3 rounded-lg border-2 border-green-300">
              <span class="font-bold text-lg text-gray-900">Net Income (Bottom Line)</span>
              <span class="font-bold text-xl text-green-700">${{ reportData.profit_and_loss.net_income.toLocaleString() }}</span>
            </div>
          </div>
        </div>

        <!-- Balance Sheet Report -->
        <div v-if="activeReport === 'bs'" class="space-y-6">
          <h2 class="text-2xl font-bold text-gray-900 mb-6">Balance Sheet Report</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Assets -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4 text-blue-700 pb-2 border-b-2 border-blue-200">ASSETS</h3>
              
              <!-- Current Assets -->
              <div class="mb-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-2 ml-2">Current Assets</h4>
                <div class="space-y-1 ml-4 mb-2">
                  <div v-for="(value, key) in getAssetItems('current')" :key="key" class="flex justify-between text-sm">
                    <span class="text-gray-700">{{ formatLabel(key) }}</span>
                    <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
                  </div>
                </div>
                <div class="flex justify-between bg-blue-100 px-3 py-1 rounded ml-4 mb-3 text-sm">
                  <span class="font-semibold">Total Current Assets</span>
                  <span class="font-bold text-blue-700">${{ reportData.balance_sheet.assets.current_assets.total_current_assets.toLocaleString() }}</span>
                </div>
              </div>

              <!-- Fixed Assets -->
              <div class="mb-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-2 ml-2">Fixed Assets</h4>
                <div class="space-y-1 ml-4 mb-2">
                  <div v-for="(value, key) in getAssetItems('fixed')" :key="key" class="flex justify-between text-sm">
                    <span class="text-gray-700">{{ formatLabel(key) }}</span>
                    <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
                  </div>
                </div>
                <div class="flex justify-between bg-blue-100 px-3 py-1 rounded ml-4 text-sm">
                  <span class="font-semibold">Total Fixed Assets</span>
                  <span class="font-bold text-blue-700">${{ reportData.balance_sheet.assets.fixed_assets.net_fixed_assets.toLocaleString() }}</span>
                </div>
              </div>

              <div class="flex justify-between bg-blue-50 px-4 py-3 rounded-lg border-2 border-blue-200 font-bold">
                <span>Total Assets</span>
                <span class="text-blue-700">${{ reportData.balance_sheet.assets.total_assets.toLocaleString() }}</span>
              </div>
            </div>

            <!-- Liabilities & Equity -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4 text-red-700 pb-2 border-b-2 border-red-200">LIABILITIES & EQUITY</h3>
              
              <!-- Current Liabilities -->
              <div class="mb-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-2 ml-2">Current Liabilities</h4>
                <div class="space-y-1 ml-4 mb-2">
                  <div v-for="(value, key) in getLiabilityItems('current')" :key="key" class="flex justify-between text-sm">
                    <span class="text-gray-700">{{ formatLabel(key) }}</span>
                    <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
                  </div>
                </div>
                <div class="flex justify-between bg-red-100 px-3 py-1 rounded ml-4 mb-3 text-sm">
                  <span class="font-semibold">Total Current Liabilities</span>
                  <span class="font-bold text-red-700">${{ reportData.balance_sheet.liabilities.current_liabilities.total_current_liabilities.toLocaleString() }}</span>
                </div>
              </div>

              <!-- Long Term Liabilities -->
              <div class="mb-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-2 ml-2">Long Term Liabilities</h4>
                <div class="space-y-1 ml-4 mb-2">
                  <div v-for="(value, key) in getLiabilityItems('longterm')" :key="key" class="flex justify-between text-sm">
                    <span class="text-gray-700">{{ formatLabel(key) }}</span>
                    <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
                  </div>
                </div>
                <div class="flex justify-between bg-red-100 px-3 py-1 rounded ml-4 mb-3 text-sm">
                  <span class="font-semibold">Total Long Term Liabilities</span>
                  <span class="font-bold text-red-700">${{ reportData.balance_sheet.liabilities.long_term_liabilities.total_long_term_liabilities.toLocaleString() }}</span>
                </div>
              </div>

              <!-- Equity -->
              <div class="mb-4">
                <h4 class="text-sm font-semibold text-gray-800 mb-2 ml-2">Equity</h4>
                <div class="space-y-1 ml-4 mb-2">
                  <div v-for="(value, key) in getEquityItems()" :key="key" class="flex justify-between text-sm">
                    <span class="text-gray-700">{{ formatLabel(key) }}</span>
                    <span class="font-semibold text-gray-900">${{ value.toLocaleString() }}</span>
                  </div>
                </div>
              </div>

              <div class="flex justify-between bg-red-50 px-4 py-3 rounded-lg border-2 border-red-200 font-bold">
                <span>Total Liabilities & Equity</span>
                <span class="text-red-700">${{ getEquityTotal().toLocaleString() }}</span>
              </div>
            </div>
          </div>

          <!-- Balance Check -->
          <div class="mt-6 p-4 rounded-lg" :class="reportData.balance_sheet.assets.total_assets === getEquityTotal() ? 'bg-green-50 border-2 border-green-300' : 'bg-red-50 border-2 border-red-300'">
            <p class="text-center font-semibold" :class="reportData.balance_sheet.assets.total_assets === getEquityTotal() ? 'text-green-700' : 'text-red-700'">
              {{ reportData.balance_sheet.assets.total_assets === getEquityTotal() ? '✓ Balance Sheet is Balanced' : '✗ Balance Sheet is Out of Balance' }}
            </p>
          </div>
        </div>

        <!-- General Ledger Report -->
        <div v-if="activeReport === 'gl'" class="space-y-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">General Ledger Report</h2>
            <div class="flex gap-2">
              <input
                v-model="glSearch"
                type="text"
                placeholder="Search account..."
                class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">GL ID</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Account</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Description</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Debit</th>
                  <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Credit</th>
                  <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Date</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-200">
                <tr v-for="entry in filteredGLEntries" :key="entry.gl_id" class="hover:bg-blue-50">
                  <td class="px-4 py-3 text-sm font-semibold text-blue-600">{{ entry.gl_id }}</td>
                  <td class="px-4 py-3 text-sm font-medium text-gray-900">{{ entry.account }}</td>
                  <td class="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">{{ entry.description }}</td>
                  <td class="px-4 py-3 text-sm text-right" :class="entry.debit > 0 ? 'text-blue-600 font-semibold' : 'text-gray-500'">
                    {{ entry.debit > 0 ? '$' + entry.debit.toLocaleString() : '-' }}
                  </td>
                  <td class="px-4 py-3 text-sm text-right" :class="entry.credit > 0 ? 'text-red-600 font-semibold' : 'text-gray-500'">
                    {{ entry.credit > 0 ? '$' + entry.credit.toLocaleString() : '-' }}
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-600">{{ formatDate(entry.date) }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="grid grid-cols-3 gap-4 mt-6">
            <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p class="text-sm text-gray-600">Total Debits</p>
              <p class="text-2xl font-bold text-blue-600">${{ glTotals.totalDebits.toLocaleString() }}</p>
            </div>
            <div class="bg-red-50 p-4 rounded-lg border border-red-200">
              <p class="text-sm text-gray-600">Total Credits</p>
              <p class="text-2xl font-bold text-red-600">${{ glTotals.totalCredits.toLocaleString() }}</p>
            </div>
            <div class="bg-green-50 p-4 rounded-lg border border-green-200">
              <p class="text-sm text-gray-600">{{ glTotals.totalDebits === glTotals.totalCredits ? 'Balanced ✓' : 'Out of Balance ✗' }}</p>
              <p class="text-2xl font-bold" :class="glTotals.totalDebits === glTotals.totalCredits ? 'text-green-600' : 'text-red-600'">
                ${{ Math.abs(glTotals.totalDebits - glTotals.totalCredits).toLocaleString() }}
              </p>
            </div>
          </div>
        </div>

        <!-- Partner Aging Report -->
        <div v-if="activeReport === 'aging'" class="space-y-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-2xl font-bold text-gray-900">Partner Aging Report</h2>
          </div>

          <!-- Receivables vs Payables Tabs -->
          <div class="flex gap-2 mb-6 border-b border-gray-200">
            <button
              @click="agingTab = 'receivables'"
              :class="agingTab === 'receivables' 
                ? 'border-b-2 border-blue-600 text-blue-600' 
                : 'text-gray-600 hover:text-gray-800'"
              class="px-4 py-2 font-semibold transition-colors"
            >
              Accounts Receivable (Customers)
            </button>
            <button
              @click="agingTab = 'payables'"
              :class="agingTab === 'payables' 
                ? 'border-b-2 border-red-600 text-red-600' 
                : 'text-gray-600 hover:text-gray-800'"
              class="px-4 py-2 font-semibold transition-colors"
            >
              Accounts Payable (Vendors)
            </button>
          </div>

          <!-- Receivables Section -->
          <div v-if="agingTab === 'receivables'" class="space-y-6">
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Customer</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Aircraft Tail</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Aircraft Model</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Invoice No</th>
                    <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Amount</th>
                    <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Days Outstanding</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr v-for="entry in reportData.aging_receivables" :key="entry.invoice_no" class="hover:bg-blue-50">
                    <td class="px-4 py-3 text-sm font-semibold text-gray-900">{{ entry.customer }}</td>
                    <td class="px-4 py-3 text-sm text-blue-600 font-mono">{{ entry.aircraft_tail }}</td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ entry.aircraft_model }}</td>
                    <td class="px-4 py-3 text-sm text-blue-600">{{ entry.invoice_no }}</td>
                    <td class="px-4 py-3 text-sm text-right font-semibold text-gray-900">${{ entry.amount.toLocaleString() }}</td>
                    <td class="px-4 py-3 text-sm text-right text-gray-700">{{ entry.days_outstanding }} days</td>
                    <td class="px-4 py-3 text-sm">
                      <span :class="getAgingBucketClass(entry.bucket)" class="px-2 py-1 rounded text-xs font-semibold">
                        {{ entry.bucket }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Receivables Summary -->
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                <p class="text-sm text-gray-600">0-30 Days</p>
                <p class="text-xl font-bold text-green-600">${{ agingReceivablesSummary['0-30'].toLocaleString() }}</p>
              </div>
              <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <p class="text-sm text-gray-600">31-60 Days</p>
                <p class="text-xl font-bold text-yellow-600">${{ agingReceivablesSummary['31-60'].toLocaleString() }}</p>
              </div>
              <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p class="text-sm text-gray-600">61-90 Days</p>
                <p class="text-xl font-bold text-orange-600">${{ agingReceivablesSummary['61-90'].toLocaleString() }}</p>
              </div>
              <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                <p class="text-sm text-gray-600">90+ Days</p>
                <p class="text-xl font-bold text-red-600">${{ agingReceivablesSummary['90+'].toLocaleString() }}</p>
              </div>
              <div class="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p class="text-sm text-gray-600">Total Receivables</p>
                <p class="text-xl font-bold text-blue-600">${{ getTotalReceivables().toLocaleString() }}</p>
              </div>
            </div>
          </div>

          <!-- Payables Section -->
          <div v-if="agingTab === 'payables'" class="space-y-6">
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Vendor</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Vendor Name</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Invoice No</th>
                    <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Amount</th>
                    <th class="px-4 py-3 text-right text-xs font-semibold text-gray-700 uppercase">Days Outstanding</th>
                    <th class="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-200">
                  <tr v-for="entry in reportData.aging_payables" :key="entry.invoice_no" class="hover:bg-red-50">
                    <td class="px-4 py-3 text-sm font-semibold text-gray-900">{{ entry.vendor }}</td>
                    <td class="px-4 py-3 text-sm text-gray-700">{{ entry.vendor_name }}</td>
                    <td class="px-4 py-3 text-sm text-red-600">{{ entry.invoice_no }}</td>
                    <td class="px-4 py-3 text-sm text-right font-semibold text-gray-900">${{ entry.amount.toLocaleString() }}</td>
                    <td class="px-4 py-3 text-sm text-right text-gray-700">{{ entry.days_outstanding }} days</td>
                    <td class="px-4 py-3 text-sm">
                      <span :class="getAgingBucketClass(entry.bucket)" class="px-2 py-1 rounded text-xs font-semibold">
                        {{ entry.bucket }}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- Payables Summary -->
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div class="bg-green-50 p-4 rounded-lg border border-green-200">
                <p class="text-sm text-gray-600">0-30 Days</p>
                <p class="text-xl font-bold text-green-600">${{ agingPayablesSummary['0-30'].toLocaleString() }}</p>
              </div>
              <div class="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <p class="text-sm text-gray-600">31-60 Days</p>
                <p class="text-xl font-bold text-yellow-600">${{ agingPayablesSummary['31-60'].toLocaleString() }}</p>
              </div>
              <div class="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <p class="text-sm text-gray-600">61-90 Days</p>
                <p class="text-xl font-bold text-orange-600">${{ agingPayablesSummary['61-90'].toLocaleString() }}</p>
              </div>
              <div class="bg-red-50 p-4 rounded-lg border border-red-200">
                <p class="text-sm text-gray-600">90+ Days</p>
                <p class="text-xl font-bold text-red-600">${{ agingPayablesSummary['90+'].toLocaleString() }}</p>
              </div>
              <div class="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p class="text-sm text-gray-600">Total Payables</p>
                <p class="text-xl font-bold text-purple-600">${{ getTotalPayables().toLocaleString() }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import reportData from '../assets/data/mro_financial_report_detailed.json'

const activeReport = ref('pl')
const agingTab = ref('receivables')
const glSearch = ref('')

const reportTypes = [
  { id: 'pl', name: 'Profit & Loss' },
  { id: 'bs', name: 'Balance Sheet' },
  { id: 'gl', name: 'General Ledger' },
  { id: 'aging', name: 'Partner Aging' }
]

// P&L Helpers
const getRevenueItems = () => {
  const items = {}
  for (const [key, value] of Object.entries(reportData.profit_and_loss.revenue)) {
    if (typeof value === 'number' && key !== 'total_revenue') {
      items[key] = value
    }
  }
  return items
}

const getCogsItems = () => {
  const items = {}
  for (const [key, value] of Object.entries(reportData.profit_and_loss.cogs)) {
    if (typeof value === 'number' && key !== 'total_cogs') {
      items[key] = value
    }
  }
  return items
}

const getOpexItems = () => {
  const items = {}
  for (const [key, value] of Object.entries(reportData.profit_and_loss.operating_expenses)) {
    if (typeof value === 'number' && key !== 'total_opex') {
      items[key] = value
    }
  }
  return items
}

// GL Helpers
const filteredGLEntries = computed(() => {
  return reportData.general_ledger.filter(entry =>
    entry.account.toLowerCase().includes(glSearch.value.toLowerCase()) ||
    entry.description.toLowerCase().includes(glSearch.value.toLowerCase())
  )
})

const glTotals = computed(() => {
  const totals = { totalDebits: 0, totalCredits: 0 }
  filteredGLEntries.value.forEach(entry => {
    totals.totalDebits += entry.debit
    totals.totalCredits += entry.credit
  })
  return totals
})

// Balance Sheet Helpers
const getAssetItems = (type) => {
  const items = {}
  const assetSection = type === 'current' ? reportData.balance_sheet.assets.current_assets : reportData.balance_sheet.assets.fixed_assets
  for (const [key, value] of Object.entries(assetSection)) {
    if (typeof value === 'number' && !key.includes('total')) {
      items[key] = value
    }
  }
  return items
}

const getLiabilityItems = (type) => {
  const items = {}
  const liabilitySection = type === 'current' ? reportData.balance_sheet.liabilities.current_liabilities : reportData.balance_sheet.liabilities.long_term_liabilities
  for (const [key, value] of Object.entries(liabilitySection)) {
    if (typeof value === 'number' && !key.includes('total')) {
      items[key] = value
    }
  }
  return items
}

const getEquityItems = () => {
  const items = {}
  for (const [key, value] of Object.entries(reportData.balance_sheet.equity)) {
    if (typeof value === 'number' && !key.includes('total')) {
      items[key] = value
    }
  }
  return items
}

const getEquityTotal = () => {
  return (reportData.balance_sheet.liabilities.total_liabilities + reportData.balance_sheet.equity.total_equity)
}

// Aging Receivables Helpers
const agingReceivablesSummary = computed(() => {
  const summary = { '0-30': 0, '31-60': 0, '61-90': 0, '90+': 0 }
  reportData.aging_receivables.forEach(entry => {
    summary[entry.bucket] += entry.amount
  })
  return summary
})

const getTotalReceivables = () => {
  return reportData.aging_receivables.reduce((sum, entry) => sum + entry.amount, 0)
}

// Aging Payables Helpers
const agingPayablesSummary = computed(() => {
  const summary = { '0-30': 0, '31-60': 0, '61-90': 0, '90+': 0 }
  reportData.aging_payables.forEach(entry => {
    summary[entry.bucket] += entry.amount
  })
  return summary
})

const getTotalPayables = () => {
  return reportData.aging_payables.reduce((sum, entry) => sum + entry.amount, 0)
}

const getAgingBucketClass = (bucket) => {
  const classes = {
    '0-30': 'bg-green-100 text-green-800',
    '31-60': 'bg-yellow-100 text-yellow-800',
    '61-90': 'bg-orange-100 text-orange-800',
    '90+': 'bg-red-100 text-red-800'
  }
  return classes[bucket] || 'bg-gray-100 text-gray-800'
}

// Utility
const formatLabel = (key) => {
  return key.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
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
  input {
    display: none;
  }
  .w-\[80vw\] {
    width: 100%;
  }
}
</style>
