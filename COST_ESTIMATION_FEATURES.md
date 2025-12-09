# Cost Estimation Features - Implementation Summary

## 🎯 Overview
Cost estimation calculator telah ditambahkan ke **Work Order Form** dan **Maintenance Request Form** untuk memberikan breakdown biaya yang detail dan akurat.

---

## ✨ Features Implemented

### 1. **Maintenance Request Form - Cost Estimation**

#### Input Fields
- **Estimated Labor Hours** - Jumlah jam kerja yang dibutuhkan
- **Labor Rate per Hour** - Tarif per jam (default: $125/hr, auto-filled dari service)
- **Estimated Parts Cost** - Biaya komponen dan material
- **Overhead Percentage** - Biaya overhead (default: 15%)

#### Auto-Calculation
```javascript
Labor Cost = Labor Hours × Labor Rate
Parts Cost = Estimated Parts Cost
Overhead = (Labor Cost + Parts Cost) × Overhead %
Total Cost = Labor Cost + Parts Cost + Overhead
```

#### Visual Breakdown
- 📊 **Labor Cost** - Dengan detail jam × tarif
- 🔧 **Parts & Materials** - Biaya komponen
- 🏢 **Overhead** - Biaya operational
- 💰 **Total Estimated Cost** - Grand total dengan highlight

#### Smart Auto-Fill
Ketika MRO Service dipilih:
- Labor Rate → dari `service.labor_rate_per_hour`
- Parts Cost → 30% dari `base_price_usd` (jika materials not included)
- Parts Cost → $0 (jika materials included in service)

---

### 2. **Work Order Form - Advanced Cost Estimation**

#### Input Fields (Estimation)
- **Estimated Hours** - Jam kerja planned (required)
- **Labor Rate (USD/hr)** - Tarif per jam (required, default: $125)
- **Parts Cost (USD)** - Biaya parts estimate
- **Overhead (%)** - Persentase overhead (default: 15%)

#### Input Fields (Actual Tracking)
- **Actual Labor Hours** - Jam kerja yang benar-benar digunakan
- **Actual Total Cost** - Override manual jika perlu

#### Real-Time Cost Breakdown
Estimated costs section menampilkan:
- 👥 **Labor Cost** - Hours × Rate dengan detail
- ⚙️ **Parts & Materials** - Component costs
- 🏭 **Overhead** - Calculated dari subtotal
- 💵 **Total Estimated Cost** - Dengan auto-update ke `formData.cost_estimate`

#### Actual vs Estimate Analysis
**Muncul otomatis** ketika actual labor hours diisi:

**Three Key Metrics:**
1. **Estimated Cost** - Budget planned
2. **Actual Cost** - Real cost incurred
3. **Cost Variance** - Difference dengan color coding:
   - 🟢 Green: Under budget (savings)
   - 🔴 Red: Over budget (overrun)

**Variance Display:**
```
+$1,250.00 (+12.5% over budget)
atau
-$800.00 (-8.0% under budget)
```

**Performance Indicator:**
- ⚠️ Red Alert: Over budget dengan explanation
- ✅ Green Success: Under budget dengan congratulations

---

## 📊 Calculation Logic

### Maintenance Request
```javascript
const calculatedCosts = computed(() => {
  const manhours = formData.value.estimated_manhours || 0;
  const laborRate = costEstimation.value.laborRate || 0;
  const partsCost = costEstimation.value.partsCost || 0;
  const overheadPercent = costEstimation.value.overheadPercent || 0;
  
  const laborCost = manhours * laborRate;
  const subtotal = laborCost + partsCost;
  const overheadCost = subtotal * (overheadPercent / 100);
  const totalCost = subtotal + overheadCost;
  
  return { laborCost, partsCost, overheadCost, totalCost };
});
```

### Work Order
```javascript
const estimatedCosts = computed(() => {
  const hours = formData.value.estimated_hours || 0;
  const rate = costBreakdown.value.laborRate || 0;
  const parts = costBreakdown.value.partsCost || 0;
  const overheadPct = costBreakdown.value.overheadPercent || 0;
  
  const laborCost = hours * rate;
  const subtotal = laborCost + parts;
  const overheadCost = subtotal * (overheadPct / 100);
  const totalCost = subtotal + overheadCost;
  
  // Auto-update formData.cost_estimate
  formData.value.cost_estimate = totalCost;
  
  return { laborCost, partsCost: parts, overheadCost, totalCost };
});

const actualCosts = computed(() => {
  if (!formData.value.labor_hours) return null;
  
  const actualHours = formData.value.labor_hours;
  // ... similar calculation
  
  return {
    laborCost, partsCost, overheadCost, totalCost,
    variance: totalCost - estimatedCosts.value.totalCost,
    variancePercent: ((totalCost - estimatedCosts.value.totalCost) / estimatedCosts.value.totalCost * 100)
  };
});
```

---

## 🎨 UI/UX Design

### Color Coding
- **Blue** 🔵 - Labor costs (people-related)
- **Purple** 🟣 - Parts & materials (components)
- **Orange** 🟠 - Overhead (administrative)
- **Green** 🟢 - Total estimated (positive)
- **Red** 🔴 - Over budget (warning)
- **Green** 🟢 - Under budget (success)

### Visual Hierarchy
1. **Input Fields** - Clean, organized in 2-column grid
2. **Breakdown Card** - Gradient background, prominent display
3. **Line Items** - Icon + label + amount, separated by borders
4. **Total** - Larger font, white background, shadowed
5. **Comparison** - 3-column grid for easy comparison

### Icons
- 👥 People icon - Labor costs
- ⚙️ Gear icon - Parts & materials
- 🏢 Building icon - Overhead
- 💰 Calculator icon - Total cost
- 📊 Chart icon - Analysis
- ✅ Checkmark - Success/under budget
- ⚠️ Warning - Over budget

---

## 💡 Smart Features

### 1. Service-Based Auto-Fill
Ketika user memilih MRO Service:
```javascript
// Auto-populate dari service data
costBreakdown.value.laborRate = service.labor_rate_per_hour;

// Smart parts cost estimation
if (!service.materials_included) {
  costBreakdown.value.partsCost = service.base_price_usd * 0.25; // 25%
} else {
  costBreakdown.value.partsCost = 0; // Materials included
}
```

### 2. Real-Time Calculation
Semua computed properties reactive - update otomatis saat user ubah nilai:
- Labor hours berubah → labor cost update
- Labor rate berubah → total update
- Parts cost diisi → overhead recalculated
- Overhead % diubah → total adjusted

### 3. Auto-Update Form Data
Cost estimates otomatis sync ke form data:
```javascript
formData.value.cost_estimate = totalCost; // Work Order
formData.value.cost_actual = actualTotalCost; // Actual tracking
```

### 4. Variance Analysis
Otomatis calculate dan display:
- Absolute variance ($)
- Percentage variance (%)
- Color-coded indicator
- Contextual message

---

## 📈 Use Cases

### Planning Phase (Maintenance Request)
```
1. User creates maintenance request
2. Selects aircraft dan defect
3. Chooses MRO service (optional)
   → Labor hours auto-filled
   → Labor rate auto-filled
   → Parts cost estimated
4. Reviews cost breakdown
5. Adjusts if needed
6. Submits with accurate cost estimate
```

### Execution Phase (Work Order)
```
1. Planner creates work order
2. Selects service type
3. Reviews estimated cost breakdown
   → Labor: $3,000 (24 hrs × $125/hr)
   → Parts: $5,000
   → Overhead: $1,200 (15%)
   → Total: $9,200
4. Assigns to technician
5. During execution, tracks actual hours
6. Enters actual labor hours: 26 hrs
7. System auto-calculates actual cost: $9,950
8. Shows variance: +$750 (+8.2% over budget)
9. Manager reviews performance indicator
```

### Analysis Phase
```
Cost Controller reviews:
- Estimated vs Actual comparison
- Variance analysis per work order
- Root cause of overruns
- Labor efficiency metrics
- Parts cost accuracy
```

---

## 🎯 Benefits

### For Planners
- ✅ Accurate cost estimation before approval
- ✅ Budget allocation planning
- ✅ Service cost comparison
- ✅ Resource planning

### For Managers
- ✅ Real-time cost visibility
- ✅ Budget vs actual tracking
- ✅ Performance metrics (variance %)
- ✅ Cost control insights

### For Finance
- ✅ Preliminary cost estimates
- ✅ Budget tracking per work order
- ✅ Cost variance analysis
- ✅ Overhead calculation consistency

### For Engineers
- ✅ Labor hour estimation guidance
- ✅ Service-based pricing reference
- ✅ Parts cost estimation
- ✅ Total project cost visibility

---

## 📋 Default Values

### Maintenance Request
```javascript
costEstimation = {
  laborRate: 125,      // USD per hour
  partsCost: 0,        // USD
  overheadPercent: 15  // 15%
}
```

### Work Order
```javascript
costBreakdown = {
  laborRate: 125,      // USD per hour
  partsCost: 0,        // USD
  overheadPercent: 15  // 15%
}
```

---

## 🔄 Integration with MRO Services

### Labor Rate Tiers (from services)
- **Level 1**: $75-95/hr (Line Mechanics)
- **Level 2**: $95-135/hr (Specialists)
- **Level 3**: $115-150/hr (Engineers)
- **AOG Emergency**: $250/hr

### Materials Inclusion
- **Materials Included** → Parts Cost = $0
- **Materials NOT Included** → Parts Cost = Auto-estimated (25-30% of base price)

### Service Examples
```
A-Check:
  Base Price: $25,000
  Labor: 80 hrs × $95/hr = $7,600
  Materials: Included
  Total: $25,000

Engine Overhaul:
  Base Price: $3,500,000
  Labor: 1,200 hrs × $125/hr = $150,000
  Materials: NOT included (estimate $875,000)
  Overhead: 15%
  Total: ~$4,178,125
```

---

## 🚀 Next Enhancements (Future)

### Phase 1 - Enhanced Calculator
- [ ] Tax calculation (VAT/GST)
- [ ] Currency converter
- [ ] Discount application
- [ ] Multiple labor rates (multi-technician)

### Phase 2 - Historical Data
- [ ] Show average cost for similar work orders
- [ ] Suggest labor hours based on history
- [ ] Parts cost trends
- [ ] Variance benchmarking

### Phase 3 - Reporting
- [ ] Cost estimation report export (PDF)
- [ ] Monthly variance summary
- [ ] Cost efficiency dashboard
- [ ] Budget utilization tracking

### Phase 4 - Approval Workflow
- [ ] Budget threshold alerts
- [ ] Manager approval for overbudget estimates
- [ ] Multi-level approval based on cost
- [ ] Rejection with reason tracking

---

## 📝 Technical Notes

### Reactive Computation
All cost calculations use Vue 3 `computed()` for:
- Automatic recalculation on data change
- Performance optimization (cached)
- Clean, maintainable code

### Number Formatting
```javascript
.toLocaleString('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})
```
Output: `$12,345.67`

### Conditional Rendering
```vue
<div v-if="actualCosts">
  <!-- Only shows when actual labor hours entered -->
</div>
```

---

**Status**: ✅ Fully Implemented  
**Files Modified**: 
- `src/maintenance-request/NewMaintenanceRequestForm.vue`
- `src/workorder/WorkOrderFormInput.vue`

**Date**: December 9, 2025
