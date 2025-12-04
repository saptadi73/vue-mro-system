<template>
  <div class="dashboard">

    <!-- KPI ROW -->
    <div class="kpi-grid">
      <div class="kpi-card">
        <h3>Fleet Readiness</h3>
        <p class="kpi-value">{{ readinessScore || 0 }}%</p>
      </div>
      <div class="kpi-card">
        <h3>Active WO</h3>
        <p class="kpi-value">{{ workOrdersActive || 0 }}</p>
      </div>
      <div class="kpi-card">
        <h3>AOG Aircraft</h3>
        <p class="kpi-value kpi-red">{{ aogCount || 0 }}</p>
      </div>
      <div class="kpi-card">
        <h3>Technician Availability</h3>
        <p class="kpi-value">{{ technicianAvailability || 0 }}%</p>
      </div>
    </div>

    <!-- TOP CHART ROW -->
    <div class="chart-grid">
      <section class="card">
        <h2>Fleet Health Status</h2>
        <apexchart type="donut" height="240" :options="fleetHealthOptions" :series="fleetHealthSeries" />
      </section>

      <section class="card">
        <h2>Engine Health (Overall)</h2>
        <div class="engine-row">
          <apexchart type="radialBar" height="260" :options="engineGaugeOptions" :series="engineGaugeSeries" />
          <div class="engine-list">
            <div v-if="engineList && engineList.length > 0" v-for="eng in engineList" :key="eng.id" class="engine-item">
              <div class="engine-name">{{ eng.name }}</div>
              <div class="engine-meta">
                <span>Health: <strong>{{ eng.health }}%</strong></span>
                <span>TSN: {{ eng.tsn }}h</span>
                <span>CSN: {{ eng.csn }}</span>
              </div>
              <div class="engine-bar">
                <div class="bar-bg"><div class="bar-fill" :style="{ width: eng.health + '%' }"></div></div>
              </div>
            </div>
            <div v-else class="text-gray-500 text-sm text-center py-4">
              No engine data available
            </div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Work Order Analytics</h2>
        <apexchart type="bar" height="240" :options="workOrderOptions" :series="workOrderSeries" />
      </section>

      <section class="card">
        <h2>Defect Trend (6 Months)</h2>
        <apexchart type="line" height="240" :options="defectTrendOptions" :series="defectTrendSeries" />
      </section>

      <section class="card">
        <h2>Component Remaining Life</h2>
        <apexchart type="bar" height="260" :options="componentLifeOptions" :series="componentLifeSeries" />
      </section>

      <section class="card">
        <h2>Flight Hours Utilization (Fleet)</h2>
        <apexchart type="area" height="260" :options="flightHoursOptions" :series="flightHoursSeries" />
      </section>
    </div>

    <!-- GANTT / SCHEDULE -->
    <section class="card mt-30">
      <h2>Maintenance Schedule (Gantt)</h2>
      <apexchart type="rangeBar" height="380" :options="ganttOptions" :series="ganttSeries" />
    </section>

  </div>
</template>

<script setup>
/* eslint-disable no-unused-vars */
import { computed } from 'vue';
import ApexChart from "vue3-apexcharts";
import { useAircraftStore } from '../stores/aircraft';
import workOrderData from '../assets/data/workorder_dummy_50.json';
import maintenanceScheduleData from '../assets/data/maintenance_schedule_dummy_50.json';
import componentData from '../assets/data/component_dummy_200.json';
import marepData from '../assets/data/marep_dummy_50.json';
import pirepData from '../assets/data/pirep_dummy_50.json';

const aircraftStore = useAircraftStore();

/* =========================
   KPI / Real Data Calculations
   ========================= */
// Fleet Readiness: Calculate based on aircraft status
const activeAircraft = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) return 0;
  return aircraftStore.aircraft.filter(a => a.status_aircraft === 'active').length;
});

const totalAircraft = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) return 0;
  return aircraftStore.aircraft.length;
});

const readinessScore = computed(() => 
  totalAircraft.value > 0 ? Math.round((activeAircraft.value / totalAircraft.value) * 100) : 0
);

// Active Work Orders
const workOrdersActive = computed(() => 
  workOrderData.filter(wo => wo.status === 'new' || wo.status === 'progress').length
);

// AOG Aircraft (Aircraft on Ground - based on aircraft status)
const aogCount = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) return 0;
  return aircraftStore.aircraft.filter(a => a.status_aircraft === 'aog').length;
});

// Technician Availability (based on work orders in progress vs total capacity)
const workOrdersInProgress = workOrderData.filter(wo => wo.status === 'progress').length;
const estimatedTechnicians = 50; // Assume 50 total technicians
const technicianAvailability = computed(() => 
  Math.round(((estimatedTechnicians - workOrdersInProgress) / estimatedTechnicians) * 100)
);

/* =========================
   Fleet Health (Donut) - Real Data
   ========================= */
const fleetStatusCounts = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) {
    return { active: 0, maintenance: 0, storage: 0, aog: 0 };
  }
  
  const active = aircraftStore.aircraft.filter(a => a.status_aircraft === 'active').length;
  const maintenance = aircraftStore.aircraft.filter(a => a.status_aircraft === 'heavy').length;
  const storage = aircraftStore.aircraft.filter(a => a.status_aircraft === 'storage').length;
  const aog = aircraftStore.aircraft.filter(a => a.status_aircraft === 'aog').length;
  return { active, maintenance, storage, aog };
});

const fleetHealthSeries = computed(() => [
  fleetStatusCounts.value.active,
  fleetStatusCounts.value.aog,
  fleetStatusCounts.value.maintenance,
  fleetStatusCounts.value.storage
]);

const fleetHealthOptions = {
  labels: ["Active", "AOG", "Maintenance", "Storage"],
  colors: ["#28a745", "#dc3545", "#ffc107", "#6c757d"],
  legend: { position: "bottom" },
  chart: { toolbar: { show: false } },
  tooltip: {
    y: {
      formatter: function(val) {
        return val + " aircraft"
      }
    }
  }
};

/* =========================
   Engine Health (Radial + list) - Based on Component Data
   ========================= */
const engineComponents = computed(() => {
  if (!componentData || !Array.isArray(componentData)) return [];
  
  return componentData
    .filter(c => c.component_type === 'engine' && c.current_status === 'installed')
    .slice(0, 6) // Top 6 engines
    .map(c => {
      const healthPercent = c.life_limit_fh > 0 
        ? Math.round(((c.life_limit_fh - c.tsn_fh) / c.life_limit_fh) * 100)
        : 50;
      return {
        id: c.id,
        name: `${c.part_number || 'Unknown'} / ${c.component_type}`,
        health: Math.max(0, Math.min(100, healthPercent)),
        tsn: c.tsn_fh || 0,
        csn: c.tsn_fc || 0
      };
    });
});

const engineList = computed(() => engineComponents.value);

const avgEngineHealth = computed(() => {
  const engines = engineList.value;
  if (engines.length === 0) return 75;
  return Math.round(engines.reduce((s, e) => s + e.health, 0) / engines.length);
});

const engineGaugeSeries = computed(() => [avgEngineHealth.value]);

const engineGaugeOptions = {
  chart: { toolbar: { show: false } },
  plotOptions: {
    radialBar: {
      startAngle: -135,
      endAngle: 135,
      hollow: { size: "60%" },
      track: { background: "#e7e7e7" },
      dataLabels: {
        name: { show: true, fontSize: "14px" },
        value: { show: true, fontSize: "28px", formatter: (val) => val + "%" }
      }
    }
  },
  colors: ["#20c997"],
  labels: ["Engine Health"]
};

/* =========================
   Work Order Analytics - Real Data by Type
   ========================= */
const workOrdersByType = computed(() => {
  const types = {
    'engine_task': 0,
    'repair': 0,
    'scheduled_maintenance': 0,
    'inspection': 0,
    'modification': 0
  };
  
  if (!workOrderData || !Array.isArray(workOrderData)) return types;
  
  workOrderData.forEach(wo => {
    if (wo && wo.wo_type && types.hasOwnProperty(wo.wo_type)) {
      types[wo.wo_type]++;
    }
  });
  
  return types;
});

const workOrderSeries = computed(() => [
  { 
    name: "Work Orders", 
    data: [
      workOrdersByType.value.engine_task,
      workOrdersByType.value.repair,
      workOrdersByType.value.scheduled_maintenance,
      workOrdersByType.value.inspection,
      workOrdersByType.value.modification
    ]
  }
]);

const workOrderOptions = {
  chart: { toolbar: { show: false } },
  xaxis: { categories: ["Engine Task", "Repair", "Scheduled Maint.", "Inspection", "Modification"] },
  colors: ["#007bff"],
  plotOptions: { bar: { borderRadius: 6, distributed: true } },
  legend: { show: false },
  dataLabels: { enabled: true }
};

/* =========================
   Defect Trend (Last 6 Months) - Based on MAREP & PIREP
   ========================= */
const defectTrendData = computed(() => {
  // Since data is mostly in Jan-Feb 2025, let's show last 6 months from current date
  const now = new Date();
  const months = [];
  
  // Generate last 6 months including future months if current is Dec 2024
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = d.toLocaleDateString('en-US', { month: 'short' });
    const year = d.getFullYear();
    months.push({
      key: `${year}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: `${monthName} '${String(year).slice(-2)}`
    });
  }
  
  // Count defects per month from MAREP and PIREP
  const defectCounts = months.map(m => {
    let marepCount = 0;
    let pirepCount = 0;
    
    // Count from MAREP
    if (marepData && Array.isArray(marepData)) {
      marepCount = marepData.filter(r => {
        if (!r || !r.date) return false;
        const reportMonth = r.date.substring(0, 7); // Get YYYY-MM
        return reportMonth === m.key;
      }).length;
    }
    
    // Count from PIREP (uses 'date' not 'reported_date')
    if (pirepData && Array.isArray(pirepData)) {
      pirepCount = pirepData.filter(r => {
        if (!r || !r.date) return false;
        const reportMonth = r.date.substring(0, 7); // Get YYYY-MM
        return reportMonth === m.key;
      }).length;
    }
    
    console.log(`${m.label}: MAREP=${marepCount}, PIREP=${pirepCount}, Total=${marepCount + pirepCount}`);
    return marepCount + pirepCount;
  });
  
  console.log('Defect Trend Months:', months.map(m => m.key));
  console.log('Defect Counts:', defectCounts);
  
  return { labels: months.map(m => m.label), data: defectCounts };
});

const defectTrendSeries = computed(() => {
  const series = [{ name: "Defects", data: defectTrendData.value.data }];
  console.log('Defect Trend Data:', defectTrendData.value);
  return series;
});

const defectTrendOptions = computed(() => ({
  chart: { toolbar: { show: false } },
  stroke: { curve: "smooth", width: 3 },
  xaxis: { categories: defectTrendData.value.labels },
  markers: { size: 4 },
  colors: ["#ff5733"],
  tooltip: {
    y: {
      formatter: function(val) {
        return val + " defects"
      }
    }
  }
}));

/* =========================
   Component Remaining Life - Top Critical Components
   ========================= */
const criticalComponents = computed(() => {
  if (!componentData || !Array.isArray(componentData)) return [];
  
  return componentData
    .filter(c => c && c.current_status === 'installed' && c.life_limit_fh && c.life_limit_fh > 0)
    .map(c => ({
      name: `${c.part_number || 'Unknown'} (AC-${c.installed_on_aircraft || 'N/A'})`,
      remaining: Math.max(0, (c.life_limit_fh || 0) - (c.tsn_fh || 0)),
      utilization: c.tsn_fh || 0
    }))
    .sort((a, b) => a.remaining - b.remaining)
    .slice(0, 8); // Top 8 critical
});

const componentLifeSeries = computed(() => {
  const components = criticalComponents.value;
  console.log('Critical Components:', components);
  const series = [{ name: "Remaining FH", data: components.map(c => c.remaining) }];
  return series;
});

const componentLifeOptions = computed(() => {
  const components = criticalComponents.value;
  return {
    chart: { 
      toolbar: { show: false },
      type: 'bar'
    },
    plotOptions: { 
      bar: { 
        horizontal: true,
        dataLabels: {
          position: 'top'
        },
        borderRadius: 4
      } 
    },
    xaxis: { 
      categories: components.map(c => c.name),
      labels: {
        formatter: function(val) {
          return Math.round(val) + ' FH';
        }
      }
    },
    yaxis: {
      labels: {
        style: {
          fontSize: '11px'
        }
      }
    },
    colors: ["#17a2b8"],
    dataLabels: {
      enabled: true,
      formatter: function(val) {
        return Math.round(val) + ' FH';
      },
      offsetX: 0,
      style: {
        fontSize: '10px',
        colors: ['#304758']
      }
    },
    tooltip: {
      y: {
        formatter: function(val) {
          return Math.round(val) + " FH remaining"
        }
      }
    }
  };
});

/* =========================
   Flight Hours Utilization (AREA)
   - Top 10 aircraft by flight hours
   ========================= */
const topAircraftByHours = computed(() => {
  if (!aircraftStore.aircraft || !Array.isArray(aircraftStore.aircraft)) return [];
  
  return aircraftStore.aircraft
    .filter(a => a && a.tail_number)
    .map(a => ({
      tailNumber: a.tail_number,
      usedFH: a.total_flight_hours || 0,
      capacityFH: 15000 // Assume 15000 FH capacity before major overhaul
    }))
    .sort((a, b) => b.usedFH - a.usedFH)
    .slice(0, 10);
});

const flightHoursSeries = computed(() => [
  { name: "Current FH", data: topAircraftByHours.value.map(a => a.usedFH) },
  { name: "Next Milestone", data: topAircraftByHours.value.map(a => Math.max(0, a.capacityFH - a.usedFH)) }
]);

const flightHoursOptions = computed(() => ({
  chart: { toolbar: { show: false }, stacked: true },
  dataLabels: { enabled: false },
  stroke: { curve: "smooth" },
  xaxis: {
    categories: topAircraftByHours.value.map(a => a.tailNumber)
  },
  colors: ["#ff6b6b", "#4caf50"],
  fill: { opacity: 0.6 },
  legend: { position: "top" },
  tooltip: {
    y: {
      formatter: function(val) {
        return val + " hours"
      }
    }
  }
}));

/* =========================
   Gantt (rangeBar) - Real Maintenance Schedule
   ========================= */
const ganttData = computed(() => {
  if (!maintenanceScheduleData || !Array.isArray(maintenanceScheduleData)) {
    return [{
      name: 'No Data',
      data: []
    }];
  }
  
  // Group schedules by check type
  const grouped = {};
  const now = new Date();
  
  maintenanceScheduleData
    .filter(s => {
      if (!s || !s.start_date) return false;
      // Include both future and recent schedules (within last month)
      const startDate = new Date(s.start_date);
      const oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
      return startDate >= oneMonthAgo;
    })
    .slice(0, 20) // Limit to 20 items for readability
    .forEach(schedule => {
      const aircraft = aircraftStore.getAircraftById ? aircraftStore.getAircraftById(schedule.aircraft_id) : null;
      const tailNumber = aircraft && aircraft.tail_number ? aircraft.tail_number : `AC-${schedule.aircraft_id}`;
      
      // Format check type for display
      const checkType = schedule.check_type 
        ? schedule.check_type.replace('_', '-').toUpperCase()
        : 'Maintenance';
      
      if (!grouped[checkType]) {
        grouped[checkType] = [];
      }
      
      const startDate = new Date(schedule.start_date);
      const endDate = schedule.end_date ? new Date(schedule.end_date) : new Date(startDate.getTime() + 2 * 24 * 60 * 60 * 1000); // Default 2 days
      
      grouped[checkType].push({
        x: tailNumber,
        y: [startDate.getTime(), endDate.getTime()],
        fillColor: schedule.status === 'completed' ? '#10b981' : 
                   schedule.status === 'in_progress' ? '#f59e0b' : '#3b82f6'
      });
    });
  
  const result = Object.keys(grouped).map(type => ({
    name: type,
    data: grouped[type]
  }));
  
  return result.length > 0 ? result : [{
    name: 'No Scheduled Maintenance',
    data: []
  }];
});

const ganttSeries = computed(() => {
  const series = ganttData.value;
  console.log('Gantt Series:', series);
  return series;
});

const ganttOptions = {
  chart: { 
    toolbar: { show: false },
    type: 'rangeBar'
  },
  plotOptions: {
    bar: { 
      horizontal: true, 
      barHeight: "60%",
      rangeBarGroupRows: false
    }
  },
  xaxis: { 
    type: "datetime",
    labels: {
      datetimeFormatter: {
        year: 'yyyy',
        month: "MMM 'yy",
        day: 'dd MMM',
        hour: 'HH:mm'
      }
    }
  },
  colors: ["#4caf50", "#ff9800", "#2196f3", "#9c27b0", "#f44336"],
  legend: { position: "top" },
  tooltip: {
    x: {
      format: 'dd MMM yyyy'
    }
  },
  dataLabels: {
    enabled: false
  }
};
</script>

<style scoped>
.dashboard { 
  padding: 0;
  background: transparent;
}

/* KPI */
.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}
.kpi-card {
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  padding: 20px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}
.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}
.kpi-card h3 { 
  font-size: 0.875rem;
  color: #64748b;
  margin-bottom: 8px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.kpi-value { 
  font-size: 2.25rem;
  font-weight: 700;
  color: #1e293b;
}
.kpi-red { color: #dc2626; }

/* chart grid */
.chart-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 24px;
}

/* card styles */
.card { 
  background: white;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}
.card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
.mt-30 { margin-top: 30px; }
h2 { 
  font-size: 1.125rem;
  margin-bottom: 16px;
  font-weight: 700;
  color: #1e293b;
}

/* engine row */
.engine-row { 
  display: flex;
  gap: 20px;
  align-items: flex-start;
}
.engine-list { 
  flex: 1;
  max-height: 280px;
  overflow-y: auto;
}
.engine-list::-webkit-scrollbar {
  width: 6px;
}
.engine-list::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 10px;
}
.engine-list::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}
.engine-item { 
  padding: 12px 0;
  border-bottom: 1px solid #e2e8f0;
}
.engine-item:last-child {
  border-bottom: none;
}
.engine-name { 
  font-weight: 600;
  margin-bottom: 8px;
  color: #1e293b;
  font-size: 0.875rem;
}
.engine-meta { 
  font-size: 0.75rem;
  color: #64748b;
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}
.engine-meta strong {
  color: #1e293b;
}
.engine-bar { width: 100%; }
.bar-bg { 
  background: #e2e8f0;
  height: 10px;
  border-radius: 8px;
  overflow: hidden;
}
.bar-fill { 
  height: 100%;
  background: linear-gradient(90deg, #10b981, #3b82f6);
  transition: width 0.5s ease;
  border-radius: 8px;
}

/* Responsive adjustments */
@media (max-width: 1200px) {
  .chart-grid {
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  }
}

@media (max-width: 900px) {
  .engine-row { 
    flex-direction: column;
  }
  .chart-grid {
    grid-template-columns: 1fr;
  }
  .kpi-grid {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
}

@media (max-width: 640px) {
  .dashboard {
    padding: 0;
  }
  .kpi-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  .kpi-card {
    padding: 16px;
  }
  .kpi-value {
    font-size: 1.75rem;
  }
  .card {
    padding: 16px;
  }
}
</style>
