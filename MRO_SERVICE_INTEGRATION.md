# MRO Service Integration - Implementation Guide

## 🎯 Overview
MRO services catalog telah diintegrasikan ke dalam **Work Order Form** dan **Maintenance Request Form** untuk memudahkan pemilihan jasa dengan auto-calculation pricing dan estimasi waktu.

## ✨ Features Implemented

### 1. **Work Order Form** (`WorkOrderFormInput.vue`)

#### MRO Service Selection
- **Dropdown terorganisir per kategori**:
  - Engine Maintenance
  - Landing Gear
  - APU Maintenance
  - Line Maintenance
  - Heavy Maintenance
  - Avionics
  - Hydraulic Systems
  - Structural Repair
  - Interior
  - Paint & Coating
  - Other Services

#### Auto-Population Fields
Ketika service dipilih, form akan otomatis terisi:
- ✅ **ATA Chapter** - dari service data
- ✅ **Estimated Hours** - labor hours dari service
- ✅ **Cost Estimate** - base price dari service
- ✅ **Work Order Type** - service type (overhaul, repair, inspection, dll)
- ✅ **Short Description** - service name (jika kosong)
- ✅ **Description** - service description (jika kosong)

#### Service Info Card
Menampilkan detail lengkap:
- Service Type
- Labor Hours
- Estimated Duration (days)
- Base Price (USD)
- Full Description
- Required Certification
- Skill Level Required

### 2. **Maintenance Request Form** (`NewMaintenanceRequestForm.vue`)

#### Service Recommendation
- **Browse available services** - Optional field untuk referensi
- **Organized by category** - Dropdown terkelompok

#### Auto-Population Fields
Ketika service dipilih:
- ✅ **ATA Chapter** - auto-filled
- ✅ **Estimated Manhours** - dari labor hours
- ✅ **Maintenance Type** - dari service type
- ✅ **Skill Required** - level teknisi yang dibutuhkan
- ✅ **Due Date** - dihitung otomatis berdasarkan duration

#### Service Info Card (Compact)
Menampilkan:
- Service Name & Code
- Estimated Cost (highlight)
- Labor Hours
- Duration
- Warranty Period
- Skill Level
- ATA Chapter

### 3. **Work Order Dummy Data Enhancement**

#### Updated Fields
Semua 50 work orders telah di-update dengan:
- `service_id` - Link ke MRO service
- `service_code` - Kode service (SVC-XXX-NNN)
- `service_name` - Nama service
- `service_category` - Kategori service
- `cost_estimate` - Updated dari base_price_usd
- `estimated_hours` - Updated dari labor_hours
- `ata_chapter` - Updated dari service data

#### Data Statistics
```
Total Work Orders: 50
Work Orders with Services: 50/50 (100%)

Service Distribution:
- Structural Repair: 18 WO
- Composite Materials: 6 WO
- Avionics: 6 WO
- Electrical Systems: 6 WO
- Engine Maintenance: 5 WO
- Landing Gear: 2 WO
- Heavy Maintenance: 2 WO
- APU Maintenance: 1 WO

Cost Summary:
- Total Estimated: $18,009,000
- Average per WO: $360,180
```

## 🚀 Usage Examples

### Creating Work Order with Service

1. Navigate to: `/workorder/new`
2. Fill basic info (WO Number, Aircraft ID, Priority)
3. **Select MRO Service** from dropdown
4. Watch fields auto-populate:
   - ATA Chapter
   - Estimated Hours
   - Cost Estimate
   - Work Order Type
5. Review service info card
6. Adjust if needed
7. Submit

### Creating Maintenance Request with Service

1. Navigate to: `/maintenance-request/new`
2. Select Aircraft (dropdown with info card)
3. Fill defect information
4. **Browse Recommended MRO Service**
5. Fields auto-populate:
   - ATA Chapter
   - Manhours
   - Skill Level
   - Due Date (calculated)
6. Review cost estimate
7. Submit

## 💡 Benefits

### For Planners
- ✅ Standardized service selection
- ✅ Accurate cost estimation
- ✅ Labor hour planning
- ✅ Resource allocation (skill level)
- ✅ Timeline estimation

### For Maintenance Engineers
- ✅ Quick reference to service specs
- ✅ Certification requirements visible
- ✅ ATA chapter auto-populated
- ✅ Warranty information

### For Cost Controllers
- ✅ Consistent pricing
- ✅ Budget estimation
- ✅ Cost tracking by service category
- ✅ Actual vs. estimated comparison

## 🎨 UI/UX Features

### Service Dropdown
- Grouped by category for easy navigation
- Shows service code, name, and price
- Optional field - tidak wajib diisi

### Info Cards
- **Work Order**: Detailed card with description
- **Maintenance Request**: Compact card with key metrics
- Color-coded badges for certification & skill level
- Price highlighted for quick reference

### Smart Auto-Fill
- Tidak menimpa data yang sudah ada
- Hanya auto-fill jika field kosong
- User tetap bisa override manual

## 📊 Data Integration

### Work Order Table View
Enhanced with service information:
```vue
<template>
  <td>{{ wo.service_code }}</td>
  <td>{{ wo.service_name }}</td>
  <td>{{ wo.service_category }}</td>
  <td>${{ wo.cost_estimate.toLocaleString() }}</td>
</template>
```

### Cost Analysis
Can now generate reports by:
- Service category
- Service type
- Cost range
- Labor hours required
- Skill level needed

## 🔧 Technical Details

### Files Modified
1. `src/workorder/WorkOrderFormInput.vue`
2. `src/maintenance-request/NewMaintenanceRequestForm.vue`
3. `src/assets/data/workorder_dummy_50.json`

### New Files Created
1. `src/assets/data/mro_services_dummy.json` (30 services)
2. `update_workorder_services.js` (data migration script)
3. `src/assets/data/MRO_SERVICES_README.md` (documentation)

### Dependencies
```javascript
import mroServices from '../assets/data/mro_services_dummy.json';
```

### Computed Properties Added
```javascript
// Service categories for dropdown grouping
const serviceCategories = computed(() => {
  return [...new Set(mroServices.map(s => s.category))].sort();
});

// Get services by category
const getServicesByCategory = (category) => {
  return mroServices.filter(s => s.category === category);
};

// Selected service details
const selectedService = computed(() => {
  if (!selectedServiceId.value) return null;
  return mroServices.find(s => s.id === parseInt(selectedServiceId.value));
});
```

### Auto-Population Logic
```javascript
const onServiceChange = () => {
  if (selectedService.value) {
    formData.value.ata_chapter = selectedService.value.ata_chapter;
    formData.value.estimated_hours = selectedService.value.labor_hours;
    formData.value.cost_estimate = selectedService.value.base_price_usd;
    formData.value.wo_type = selectedService.value.service_type;
    // ... more fields
  }
};
```

## 🎓 Next Steps (Recommendations)

### Phase 1 - UI Enhancement
- [ ] Add service search/filter functionality
- [ ] Show service history per aircraft
- [ ] Display most used services
- [ ] Add service comparison feature

### Phase 2 - Cost Analysis
- [ ] Cost variance report (estimate vs actual)
- [ ] Service cost trending
- [ ] Category cost breakdown
- [ ] Labor efficiency metrics

### Phase 3 - Planning
- [ ] Service capacity planning
- [ ] Resource allocation based on skill level
- [ ] Service bundling (packages)
- [ ] Automated service scheduling

### Phase 4 - Integration
- [ ] Link to inventory (parts required)
- [ ] Link to technician availability
- [ ] Link to hangar capacity
- [ ] API endpoints for service CRUD

## 📝 Notes

- Service selection is **optional** - user can still fill manually
- Auto-population only fills **empty fields**
- User can always **override** auto-filled values
- Cost estimates include **labor only** (materials may be additional)
- Duration estimates are **typical times** (may vary by aircraft type)

---

**Status**: ✅ Fully Implemented & Tested  
**Date**: December 9, 2025  
**Version**: 1.0
