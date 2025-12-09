# MRO Services Data - Documentation

## 📋 Overview
Data dummy untuk 30 jenis jasa MRO (Maintenance, Repair, Overhaul) yang umum dalam industri penerbangan komersial.

## 📊 Data Structure

```json
{
  "id": 1,
  "service_code": "SVC-ENG-001",
  "service_name": "Engine Overhaul - CFM56",
  "category": "Engine Maintenance",
  "service_type": "overhaul",
  "description": "...",
  "base_price_usd": 3500000,
  "labor_hours": 1200,
  "labor_rate_per_hour": 125,
  "estimated_duration_days": 45,
  "certification_required": "FAA Part 145, EASA Part-145",
  "ata_chapter": "71",
  "skill_level": "Level 3 - AME with Type Rating",
  "materials_included": false,
  "warranty_months": 24,
  "notes": "..."
}
```

## 🏷️ Service Categories (11 Categories)

### 1. **Engine Maintenance** (5 services)
- Engine Overhaul - CFM56: $3.5M
- Engine Hot Section Inspection: $850K
- Engine Borescope Inspection: $8.5K
- Engine R&I (Removal & Installation): $125K
- Engine Test Run: $12K

### 2. **Landing Gear** (2 services)
- Landing Gear Overhaul: $450K
- Wheel & Brake Overhaul: $15K per wheel

### 3. **APU Maintenance** (1 service)
- APU Overhaul - APS3200: $850K

### 4. **Line Maintenance** (1 service)
- A-Check: $25K (every 400-600 FH)

### 5. **Heavy Maintenance** (2 services)
- C-Check: $850K (every 18-24 months)
- D-Check: $3.5M (every 6-10 years)

### 6. **Avionics** (2 services)
- Software Update: $15K
- Component Repair: $45K

### 7. **Hydraulic Systems** (1 service)
- System Overhaul: $120K

### 8. **Structural Repair** (2 services)
- Minor Repair: $35K
- Major Repair: $250K

### 9. **Interior** (1 service)
- Cabin Refurbishment: $1.2M

### 10. **Paint & Coating** (1 service)
- Exterior Paint: $450K

### 11. **Other Services** (12 services)
- NDT Inspection: $8.5K
- Electrical Troubleshooting: $12K
- Flight Control Rigging: $18K
- Fuel System Maintenance: $65K
- AOG Emergency Service: $5K minimum + $250/hr
- Oxygen System Servicing: $4.5K
- Corrosion Prevention: $75K
- Service Bulletin Incorporation: $25K
- Emergency Equipment Inspection: $15K
- Aircraft Weighing: $8.5K
- Composite Repair: $45K
- Records Review: $15K

## 💰 Price Ranges by Service Type

| Service Type | Min Price | Max Price | Average |
|--------------|-----------|-----------|---------|
| **Scheduled Check** | $25K (A-Check) | $3.5M (D-Check) | $1.13M |
| **Overhaul** | $15K (Wheel) | $3.5M (Engine) | $895K |
| **Inspection** | $8.5K (Borescope) | $850K (HSI) | $228K |
| **Repair** | $12K (Electrical) | $250K (Major Structural) | $94K |
| **Modification** | $15K (Software) | $1.2M (Interior) | $420K |
| **Emergency** | $5K (AOG) | - | $5K |

## 🔧 Labor Rates by Skill Level

| Skill Level | Rate/Hour | Typical Roles |
|-------------|-----------|---------------|
| **Level 1** | $75 - $95 | Line Mechanic, Safety Equipment |
| **Level 2** | $95 - $135 | Specialists (Engine, Avionics, Structures) |
| **Level 3** | $115 - $150 | Engineers, Senior Specialists, Type Rated |
| **Emergency (AOG)** | $250 | 24/7 Emergency Response |

## 📅 Duration Estimates

| Duration | Service Examples | Count |
|----------|------------------|-------|
| **1 Day** | NDT, Borescope, Software Update, O2 Service, Weighing, Test Run | 6 |
| **2-3 Days** | A-Check, Wheel Overhaul, Electrical, Flight Control | 4 |
| **5-7 Days** | R&I Engine, SB Incorporation, Fuel System, Composite | 4 |
| **8-18 Days** | Landing Gear, Hydraulic, APU, Minor Structural | 4 |
| **21-45 Days** | Paint, Interior, Engine Overhaul, C-Check | 4 |
| **60+ Days** | D-Check, Major Structural | 2 |

## 📜 Certification Requirements

### FAA Part 145
- Required for: All maintenance services (28/30)
- Additional requirements vary by service

### Specialized Certifications
- **EASA Part-145**: C-Check, D-Check, Engine Overhaul, Landing Gear
- **ASNT Level II/III**: NDT Inspection
- **Avionics License**: Avionics services
- **DER Approval**: Major structural repairs
- **IA License**: Records review and audit
- **OEM Authorization**: APU Overhaul

## 🔖 ATA Chapter Classification

| ATA Chapter | System | Services |
|-------------|--------|----------|
| **00** | General | AOG, SB Incorporation, Records |
| **05** | Periodic Checks | A-Check, C-Check, D-Check |
| **08** | Weight & Balance | Weighing |
| **12** | Servicing | Paint |
| **24** | Electrical | Electrical Systems |
| **25** | Equipment/Furnishings | Interior, Emergency Equipment |
| **27** | Flight Controls | Rigging |
| **28** | Fuel | Fuel System |
| **29** | Hydraulics | Hydraulic Systems |
| **32** | Landing Gear | Landing Gear, Wheels & Brakes |
| **34** | Navigation | Avionics |
| **35** | Oxygen | O2 System |
| **49** | APU | APU Services |
| **51-57** | Structures | Structural Repair, NDT, Corrosion, Composite |
| **71** | Powerplant | Engine Services |

## 💡 Key Features

### Materials Included
- ✅ **Included**: A-Check, Landing Gear OH, Paint, Wheels, O2, Corrosion, Emergency Equipment, Composite
- ❌ **Not Included**: Engine OH, APU OH, C-Check, D-Check, Major repairs

### Warranty Periods
- **0 Months**: Inspections, Testing, Administrative
- **3-6 Months**: Line maintenance, minor repairs
- **12-24 Months**: Major overhauls, modifications
- **24-36 Months**: Structural repairs, paint

### Price Components
```
Total Service Cost = Base Price + (Labor Hours × Labor Rate) + Materials + Travel
```

For most services:
- **Base Price**: Fixed price for the service
- **Labor**: Already factored into base price
- **Materials**: May be additional (check materials_included field)
- **Travel**: Extra for on-site/AOG services

## 🎯 Use Cases

### For Cost Estimation
```javascript
import services from './mro_services_dummy.json';

// Get service by code
const engineOverhaul = services.find(s => s.service_code === 'SVC-ENG-001');

// Calculate total with materials (if not included)
const totalCost = engineOverhaul.base_price_usd + estimatedMaterialsCost;
```

### For Scheduling
```javascript
// Find services that can be done in less than 1 week
const quickServices = services.filter(s => s.estimated_duration_days <= 7);
```

### For Resource Planning
```javascript
// Calculate required manhours for multiple services
const totalManhours = selectedServices.reduce((sum, s) => sum + s.labor_hours, 0);
```

## 📈 Industry Standard Pricing

Prices are based on 2025 industry standards for:
- **Narrow Body Aircraft**: Boeing 737, Airbus A320 family
- **Wide Body Aircraft**: Boeing 777, Airbus A330 (higher prices)
- **Regional Aircraft**: Lower prices (60-70% of listed)

### Price Adjustments by Aircraft Type
- **Regional**: -30% to -40%
- **Narrow Body**: Base price
- **Wide Body**: +30% to +60%
- **Freighter**: +10% to +20%

## 🔄 Service Intervals

| Service | Interval | Notes |
|---------|----------|-------|
| A-Check | 400-600 FH | Can be extended with MSG-3 |
| C-Check | 18-24 months | or ~6000 FH |
| D-Check | 6-10 years | Most comprehensive |
| Engine OH | 20,000-30,000 FH | Depends on model |
| APU OH | 10,000 hours | or 15 years |
| Landing Gear OH | 8-12 years | or 20,000 cycles |

## 📞 Support

For integration into your MRO system:
- Import as JSON data source
- Use for quote generation
- Work order pricing
- Resource allocation
- Capacity planning

---

**File:** `mro_services_dummy.json`
**Records:** 30 services
**Last Updated:** December 9, 2025
**Industry:** Aviation MRO
**Currency:** USD
